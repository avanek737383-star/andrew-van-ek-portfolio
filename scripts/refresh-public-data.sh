#!/bin/sh
# Hourly public-data refresh (changelog snapshot + release checks).
#
# Runs in a DEDICATED clean worktree, never the owner's main tree.
# The old version refused to run whenever the main tree was dirty or
# diverged, which silently froze data/changelog.json on Dec 3, 2026
# and stopped the daily SMS digest (it polls the deployed snapshot)
# for eleven days. This worktree exists only for this job, so it is
# safe to reset it to origin/master on every run: nothing human-edited
# ever lives here.
set -eu
REPO_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
WT="${PORTFOLIO_PUBLIC_DATA_WORKTREE:-$HOME/portfolio-public-data-wt}"

# Delegate: if invoked from any other checkout (e.g. the dirty main
# tree), bootstrap/update the dedicated worktree and re-exec there.
if [ "$REPO_DIR" != "$WT" ]; then
  git -C "$REPO_DIR" fetch --quiet origin master
  if [ ! -e "$WT/.git" ]; then
    git -C "$REPO_DIR" worktree add --detach "$WT" origin/master >/dev/null
  fi
  exec "$WT/scripts/refresh-public-data.sh" "$@"
fi

cd "$REPO_DIR"
GIT_DIR=$(git rev-parse --git-dir)
LOCK="$GIT_DIR/portfolio-public-data.lock"
mkdir "$LOCK" 2>/dev/null || exit 0
trap 'rmdir "$LOCK"' EXIT INT TERM

attempt=0
while [ "$attempt" -lt 2 ]; do
  attempt=$((attempt + 1))
  git fetch --quiet origin master
  # Dedicated worktree: always start from the published tip. This also
  # self-heals after a failed push or a leftover generated file.
  git reset --hard --quiet origin/master
  git clean -fdq -- data
  LAST_STATE="$GIT_DIR/portfolio-public-data-state"
  LAST_HEAD=""
  test ! -f "$LAST_STATE" || LAST_HEAD=$(cat "$LAST_STATE")
  CURRENT_HEAD=$(git rev-parse HEAD)
  RELEASE_DUE=$(python3 -c 'import json,datetime,pathlib; p=pathlib.Path("data/releases.json"); d=json.loads(p.read_text()) if p.exists() else {}; t=d.get("lastAttemptAt"); print(1 if not t or (datetime.datetime.now(datetime.timezone.utc)-datetime.datetime.fromisoformat(t)).total_seconds()>86400 else 0)')
  if [ "$LAST_HEAD" = "$CURRENT_HEAD" ] && [ "$RELEASE_DUE" = "0" ]; then exit 0; fi
  if [ "$RELEASE_DUE" = "1" ]; then python3 scripts/refresh-release-data.py; fi
  python3 scripts/build-changelog-data.py
  if git diff --quiet -- data/releases.json data/changelog.json; then
    git rev-parse HEAD > "$LAST_STATE"
    exit 0
  fi
  git add data/releases.json data/changelog.json
  # No [skip ci] here (Dec 21, 2026): the digest polls the DEPLOYED
  # data/changelog.json, and a skipped deploy left the snapshot
  # unpublished on a quiet Sunday until an evening commit triggered
  # one -- the 6 PM digest slipped to 6:19 PM counting 1 update.
  git commit --quiet -m "[data] Refresh primary-source release checks and Git snapshot"
  if git push --quiet origin HEAD:master; then
    git rev-parse HEAD > "$LAST_STATE"
    exit 0
  fi
  # Push raced a telemetry commit: loop once, reset to the new tip,
  # regenerate, and push again.
done
echo "refresh-public-data: push failed after retry" >&2
exit 1
