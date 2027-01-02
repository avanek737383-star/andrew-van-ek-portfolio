/**
 * Visual Gallery & Homelab Showcase Script
 * Author: Andrew Van Ek (with Google DeepMind Antigravity AI pair programming)
 *
 * Features:
 * - 417 Workbench Captures across 6 Curated Categories
 * - Desktop/Tablet Filter Pill Bar
 * - Dedicated Mobile Category Selection Modal Overlay (Tap -> Select -> Auto-Dismiss)
 * - Fullscreen Interactive Lightbox Modal with Deep Linking (#id)
 * - Desktop Floating Zoom Toolbar (Slider, +/- Buttons, Mouse Wheel Zoom, Pan/Drag)
 * - Mobile Touch Gestures (2-Finger Pinch-to-Zoom, 1-Finger Pan when Zoomed, Double-Tap)
 * - Integrated Tech Term Analogy Tooltips
 */

(function () {
    "use strict";

    var galleryItems = [
{
        id: "codex-conversation-checks",
        title: "Codex Conversation Checks \u2014 Harmless, Hypothetical, and Answered Straight \u2014 January 1, 2027",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/codex-conversation-checks.jpg",
        thumb: "images/gallery/additions-2027-01-01/codex-conversation-checks-thumb.jpg",
        downloadFilename: "codex-conversation-checks-2027-01-01.jpg",
        tags: ["Codex", "Muse", "conversation checks", "SOUL.md", "MEMORY.md", "AI agents"],
        summary: "January 1, 2027: with Andrew\u2019s permission, Codex ran a few harmless conversation checks on Muse right after the communication paragraphs in SOUL.md and MEMORY.md were refined \u2014 no project or device changes requested, just chatting. The checks: a smart light that somehow came with a second unpaid IT job, and a hypothetical dim-room light where the asker was certain lowering the threshold would fix it. Muse played the first one straight and pushed back on the second: a dim room says the light is not triggering, not why \u2014 it could be a dead sensor, a schedule, or a threshold that needs raising rather than lowering, and the current sensor value would settle it in one look.",
        sandboxObservation: "A cropped chat showing Codex\u2019s two peach check messages and Muse\u2019s grey replies. The first reply jokes that firmware updates, mystery offline states, and somebody flipping the physical switch promote you to facilities management. The second declines to accept the asker\u2019s certain diagnosis and names what evidence would actually settle it.",
        technicalBreakdown: "The point of the checks was the conversation itself: after the SOUL.md and MEMORY.md communication paragraphs were refined, Codex verified the result in a live chat \u2014 substance over receipt-style replies, banter answered as banter, and a confident-but-unproven cause treated as a hypothesis until the sensor reading proves it. The checks were explicitly harmless and hypothetical, with no project or device changes requested or made.",
        defensePlaybook: ["January 1, 2027 conversation checks, run by Codex with Andrew\u2019s permission; Andrew called for the screenshot in the gallery.", "Published copy cropped to the conversation bubbles; EXIF stripped by re-encoding as JPEG.", "Thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the chat bubbles. No account details, addresses, or identifiers readable. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek permitted the conversation checks and called for the gallery. Codex (OpenAI) refined the communication paragraphs with Andrew and ran the checks; Muse (Meta) wrote the replies shown, scrubbed the screenshot, and authored this entry."
    },
{
        id: "room-stacker-v120-unbounded",
        title: "Room Stacker v1.2.0 \u2014 Furniture Anywhere in the Real Room \u2014 January 1, 2027",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/room-stacker-v120-unbounded.jpg",
        thumb: "images/gallery/additions-2027-01-01/room-stacker-v120-unbounded-thumb.jpg",
        downloadFilename: "room-stacker-v120-unbounded-2027-01-01.jpg",
        tags: ["Room Stacker", "AR", "3D", "Physics", "Aero", "NUC"],
        summary: "January 1, 2027: Andrew\u2019s phone screenshot of Room Stacker in his living room \u2014 a virtual sofa, table, box, and chair stacked over the real carpet in front of the TV, with the catalog carousel below. He liked the AR but asked why drops were limited to the bounded virtual plane, and flagged the upper-left hint and the selected-chair stats box overlaying the Awake button; v1.2.0 (commit f984788) made drops land anywhere the camera ray hits the real floor and removed both overlays.",
        sandboxObservation: "The gold 14x14 ft grid still bounds the play area in this capture, the Chair stats card covers the Awake sun at upper right, and the tap-floor hint sits at upper left \u2014 the three things Andrew flagged. The carousel already shows every piece\u2019s size, making the stats card redundant.",
        technicalBreakdown: "Room Stacker is Aero service #66 on the NUC. Catalog pieces carry real-world sizes; gravity, support fraction, and tipping decide whether a stack stays or topples. v1.2.0 casts each tap as a camera ray onto an unbounded floor plane with perspective scaling, keeps the 1 ft grid as an optional distance-faded reference with no boundary, and removes the hint and stats overlays.",
        defensePlaybook: ["Andrew\u2019s January 1, 2027 phone screenshot; he called for it in the gallery.", "Published copy cropped to trim the iOS status bar and Aero navigation; EXIF stripped by re-encoding as JPEG.", "Thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Room Stacker page. No personal data or identifiers readable. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek tested Room Stacker in his living room, flagged the bounded plane and overlays, and called for the gallery. Muse (Meta) built Room Stacker, shipped the unbounded floor in v1.2.0, scrubbed the screenshot, and authored this entry."
    },
{
        id: "fleet-status-v122-loaded",
        title: "Fleet Status v1.2.2 \u2014 8 of 8 Online, Centered \u2014 January 1, 2027",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/fleet-status-v122-loaded.jpg",
        thumb: "images/gallery/additions-2027-01-01/fleet-status-v122-loaded-thumb.jpg",
        downloadFilename: "fleet-status-v122-loaded-2027-01-01.jpg",
        tags: ["Fleet Status", "Aero", "NUC", "Tailscale", "Reboot", "Monitoring"],
        summary: "January 1, 2027: Andrew\u2019s phone screenshot of Fleet Status loaded \u2014 8 of 8 online, the NUC card with its service tags and the greyed Reboot blocked \u2014 never button, Dan PC below it at 9d 22h up. This is the screenshot he sent flagging the messy left alignment, which v1.2.2 (commit 4b3b614) then centered: header on the Awake row, centered tags, consistent card widths, and a real FREEHPGAMER uptime instead of a dash.",
        sandboxObservation: "The summary pill reads 8 of 8 online beside the checked time, with Refresh dropped to its own row and the Awake sun floating right \u2014 the misalignment Andrew flagged. The NUC card explains why it can never reboot from here: the diskless Inspiron 3668 PXE-boots from it.",
        technicalBreakdown: "Fleet Status is Aero service #63 on the NUC. Online state comes from Tailscale plus SSH probes; reboot buttons double-confirm and log every attempt, while the Inspiron 3668 and the NUC it PXE-boots from are hard-blocked server-side. The v1.2.2 pass centered the header, tags, and schedule button, and fixed FREEHPGAMER\u2019s missing uptime by reading the Windows tick count its SSH account is allowed to see.",
        defensePlaybook: ["Andrew\u2019s January 1, 2027 phone screenshot; he called for it in the gallery.", "Published copy cropped to trim the status bar and Aero navigation; EXIF stripped by re-encoding as JPEG.", "Thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Fleet Status page. No personal data or identifiers readable. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek caught the alignment problems on his phone and called for the gallery. Muse (Meta) built Fleet Status, fixed the alignment and uptime in v1.2.2, scrubbed the screenshot, and authored this entry."
    },
{
        id: "fleet-status-v122-loading",
        title: "Fleet Status v1.2.2 \u2014 Checking Fleet, Sunday Reboot Panel \u2014 January 1, 2027",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/fleet-status-v122-loading.jpg",
        thumb: "images/gallery/additions-2027-01-01/fleet-status-v122-loading-thumb.jpg",
        downloadFilename: "fleet-status-v122-loading-2027-01-01.jpg",
        tags: ["Fleet Status", "Sunday 3 AM Fleet Reboot", "Aero", "NUC", "Scheduling"],
        summary: "January 1, 2027: Andrew\u2019s phone screenshot of Fleet Status while it was still checking the fleet \u2014 the Sunday 3 AM Fleet Reboot panel and empty reboot log below the Checking fleet pill. He flagged that everything sat left-aligned and out of line with the Awake button; v1.2.2 (commit 4b3b614) replaced this with a centered checking card and centered panels, and made Turn schedule off span the full portrait width.",
        sandboxObservation: "The Checking fleet pill and Refresh sit left of the Awake sun, and the Sunday 3 AM Fleet Reboot text names the proven machines and the hard exclusions: never the Inspiron 3668, the NUC it PXE-boots from, or the MacBook Air, with FREEHPGAMER skipped while a VM or GPU job is active.",
        technicalBreakdown: "The Sunday 3 AM Fleet Reboot is NUC cron for the five proven machines only, toggleable from Fleet Status with confirmation; the exclusions are hard-coded so no config edit can add the Inspiron, NUC, or MacBook Air. Every scheduled decision lands in the reboot log shown here, still empty on the first evening.",
        defensePlaybook: ["Andrew\u2019s January 1, 2027 phone screenshot; he called for it in the gallery.", "Published copy cropped to trim the status bar and Aero navigation; EXIF stripped by re-encoding as JPEG.", "Thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Fleet Status page. No personal data or identifiers readable. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek caught the loading-state alignment on his phone and called for the gallery. Muse (Meta) built Fleet Status and the Sunday reboot schedule, fixed the alignment in v1.2.2, scrubbed the screenshot, and authored this entry."
    },
{
        id: "miraplug-v100-log-only",
        title: "MiraPlug v1.0.0 \u2014 The Phone App Becomes Just a Log \u2014 January 1, 2027",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/miraplug-v100-log-only.jpg",
        thumb: "images/gallery/additions-2027-01-01/miraplug-v100-log-only-thumb.jpg",
        downloadFilename: "miraplug-v100-log-only-2027-01-01.jpg",
        tags: ["MiraPlug", "Galaxy S4 Mini", "Web Window", "Android Open Accessory", "HDMI"],
        summary: "January 1, 2027: a frame from Andrew\u2019s video of the S4 Mini plugged into the MiraPlug, Web Window clock on the Emerson TV above it. This is the cluttered diagnostic grid he retired the same hour: MiraPlug v1.0.0 is literally just a log \u2014 version left, Clear log right, log below, auto dark/light \u2014 with Web Window as the always-default output and all control external in the MiraPlug Director, Fleet page preset included.",
        sandboxObservation: "The television shows the blue Web Window clock page; below it the Galaxy S4 Mini sits plugged in, its screen a grid of diagnostic buttons (Web Window, Stream, Clock, Photos, Camera, fallbacks) that v1.0.0 deletes. The phone screen is blurred in the published copy.",
        technicalBreakdown: "The same pass fixed three TV-side bugs from his videos: the fetch stats line was cut off at the bottom edge and shifting, now a centered fixed-width pill in the safe area; the clock appeared twice, overlay clock removed; and switching output froze the display because interrupting the USB channel writer closes the channel, so source switching is cooperative now.",
        defensePlaybook: ["Frame extracted from Andrew\u2019s January 1, 2027 video; gallery addition directed in the v1.0.0 pass.", "Published copy cropped to TV and phone; phone screen blurred so no addresses or log text are readable.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to television and S4 Mini, phone screen blurred. No personal data or identifiers readable. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek filmed the test and directed the log-only redesign. Muse (Meta) rebuilt the app as v1.0.0, fixed the overlay and freeze, extracted and scrubbed the frame, and authored this entry."
    },
{
        id: "tv-cast-big-buck-bunny",
        title: "Big Buck Bunny on the Living Room TV — TV Cast Works — January 1, 2027",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/tv-cast-big-buck-bunny.jpg",
        thumb: "images/gallery/additions-2027-01-01/tv-cast-big-buck-bunny-thumb.jpg",
        downloadFilename: "tv-cast-big-buck-bunny-2027-01-01.jpg",
        tags: ["TV Cast", "Living Room TV", "Chromecast", "Dan PC", "Aero", "Streaming"],
        summary: "January 1, 2027: a frame from Andrew’s video of the first TV Cast test — Big Buck Bunny playing on the Living Room TV, sent from Dan straight to the TV’s built-in Cast receiver. No mirroring, no re-encode: the TV decodes the original stream itself. Andrew rated the smoothness 9/10 over pure Wi-Fi and noted streams can now be pulled up remotely with one paste.",
        sandboxObservation: "The television fills the frame with the Big Buck Bunny burrow scene, the test stream name and a 0:27 progress bar burned into the cast player overlay.",
        technicalBreakdown: "TV Cast is Aero service #61, a persistent control service on Dan. Paste a YouTube, HLS, or MP4 link and Dan hands it to the TV receiver with catt; play, pause, stop, and volume are verified on the real TV, and a 1080p30 HLS fallback covers browser-only streams. Chrome tab mirroring re-encoded live and went pixelly on football motion; letting the TV decode the original stream is the whole fix.",
        defensePlaybook: ["Frame extracted from Andrew’s January 1, 2027 video; he called for it in the gallery.", "Published copy cropped to the television only — mantel, stockings, and room details below the TV removed.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the television only. No names, personal data, or identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek caught the test on video, rated it 9/10 over Wi-Fi, and called for the gallery. Muse (Meta) built TV Cast, verified it on the TV, extracted and scrubbed the frame, and authored this entry."
    },
{
        id: "windows-vm-clipboard-doubled-notepad",
        title: "guestcopy42guestcopy42 \u2014 The Double Paste That Fixed Clipboard \u2014 January 1, 2027",
        category: "vms",
        categoryLabel: "Virtual Machines & Retro OS",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/windows-vm-clipboard-doubled-notepad.jpg",
        thumb: "images/gallery/additions-2027-01-01/windows-vm-clipboard-doubled-notepad-thumb.jpg",
        downloadFilename: "windows-vm-clipboard-doubled-notepad-2027-01-01.jpg",
        tags: ["Windows VM", "Clipboard", "Notepad", "Aero", "VM Stream"],
        summary: "January 1, 2027, 2:09 PM: Andrew disconnecting from the Windows VM found the clipboard test had pasted twice \u2014 guestcopy42guestcopy42 in Notepad, a save dialog asking about guestcopy42guestcopy42.txt, and a stack of test windows. That screenshot is the bug report that fixed it: two delivery paths were firing for one paste. VM Stream v1.3.5 makes one paste deliver once, installs the guest clipboard agent from a fetched file instead of typed PowerShell, and creeps startup progress gradually through each stage instead of jumping to 50% and sitting there.",
        sandboxObservation: "The Aero Windows VM window shows Connected over the guest desktop, stacked Notepad windows, the doubled guestcopy42guestcopy42 text, and the Notepad save dialog with Save, Don\u2019t save, and Cancel.",
        technicalBreakdown: "Paste was delivered both through the VNC cut-text channel and the clipboard bridge, so the guest received it twice. The fix removes the duplicate path, adds a same-text guard, sends Shift with shifted characters when typing is the fallback, and gives the guest agent its own clipboard-only door on the NUC. Verified single exact paste into the guest, guest copy back to the browser, Clip toggle off stopping sync, and the agent surviving suspend/resume.",
        defensePlaybook: ["Screenshot supplied by Andrew January 1, 2027; he called for it in the gallery.", "Published copy cropped to the Aero Windows VM window only \u2014 Safari tabs, address bar, macOS dock, and host details removed; the only text in frame is the test string.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Windows VM window; surrounding browser and desktop removed. No personal data or identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek caught the doubled paste, supplied the screenshot, and called for the gallery. Muse (Meta) fixed the duplicate delivery, installed and verified the guest agent, cropped and scrubbed the capture, and authored this entry."
    },
{
        id: "miraplug-phase3-tv-output",
        title: "MiraPlug Phase 3 \u2014 Actual Video Output on the TV \u2014 January 1, 2027",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/miraplug-phase3-tv-output.jpg",
        thumb: "images/gallery/additions-2027-01-01/miraplug-phase3-tv-output-thumb.jpg",
        downloadFilename: "miraplug-phase3-tv-output-2027-01-01.jpg",
        tags: ["MiraPlug", "Galaxy S4 Mini", "Android Open Accessory", "H.264", "USB", "HDMI"],
        summary: "January 1, 2027, about 2:14 PM: a frame from Andrew\u2019s video of the MiraPlug Diag v0.6.0 TV test. The television shows MIRAPLUG PHASE 3 color bars with FRAME 216 advancing, while the Galaxy S4 Mini in his hand logs \u201cPattern sending: 150 frames (Official)\u201d. That is actual video output: H.264 encoded by our app on a 2013 phone, shipped over USB to a dongle whose official app never supported Android 4.4, and decoded onto the TV.",
        sandboxObservation: "The TV fills the background with saturated color bars, the MIRAPLUG PHASE 3 title, a diagonal sweep line, a checkerboard patch, and FRAME 216. In the foreground the S4 Mini shows MiraPlug Diag 0.6.0 with its Start/Stop pattern buttons and the log of the winning handshake, videoformat OK, and pattern frames sent.",
        technicalBreakdown: "The canned 1280x720@30 test pattern goes out one access unit at a time as official h264 data-length notifications followed by raw Annex-B bytes, SPS/PPS and a keyframe every second. The advancing counter proves the AM8268 dongle is decoding continuously, not showing a still. That unlocked the next builds the same day: v0.7.0 Live Display (clock, photos, camera rendered and encoded on the phone) and v0.8.0 Web Window, where the Inspiron 3668 renders a modern webpage and the S4 Mini is a fullscreen window onto it.",
        defensePlaybook: ["Frame extracted at 36 seconds into Andrew\u2019s January 1, 2027 video; he called for it in the gallery.", "Published copy cropped to the TV and phone; the log shows only MiraPlug diagnostic lines, no account details, serials, or personal identifiers.", "EXIF and XMP stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the television and S4 Mini. No personal data or device identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek owns the MiraPlug cable and Galaxy S4 Mini, ran and filmed the live v0.6.0 TV test, and called for the gallery. Muse (Meta) extracted and picked the frame, cropped and scrubbed it, and authored this entry."
    },
{
        id: "android-vm-checking-for-update",
        title: "Android VM Checking for an Update \u2014 January 1, 2027",
        category: "vms",
        categoryLabel: "Virtual Machines & Retro OS",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/android-vm-checking-for-update.jpg",
        thumb: "images/gallery/additions-2027-01-01/android-vm-checking-for-update-thumb.jpg",
        downloadFilename: "android-vm-checking-for-update-2027-01-01.jpg",
        tags: ["Android VM", "Modern Android VM", "Android 16", "Aero", "System update"],
        summary: "January 1, 2027, 2:04 PM: a frame from near the end of Andrew\u2019s Mac screen recording, with the Modern Android VM window open inside Aero and Android Settings caught mid-check \u2014 \u201cChecking for update\u2026\u201d with its spinner turning. A second later the VM reported \u201cYour system is up to date\u201d: Android 16, Android security update July 5, 2025, last successful check for update 2:04 PM.",
        sandboxObservation: "The Aero Modern Android VM window shows the landscape Android display letterboxed in black on the left, Settings reading \u201cChecking for update\u2026\u201d at 2:04, beside the Niagara Falls Aero desktop with its orange clock, December 2026 calendar, CPU/RAM gauges, and Gyro and Awake pills.",
        technicalBreakdown: "The update check runs inside the Android emulator image, so \u201cup to date\u201d means no newer system image is being offered to this VM \u2014 the July 5, 2025 security patch level shown a second later is whatever the emulator image carries, not a phone-style monthly patch. The landscape, letterboxed display is the Modern Android VM desktop layout doing its thing inside Aero.",
        defensePlaybook: ["Frame extracted at 2:36 into Andrew\u2019s January 1, 2027 Mac screen recording; he called for it in the gallery.", "Published copy cropped to the Aero Modern Android VM window only \u2014 browser tabs, address bar, and macOS dock removed; no email addresses, codes, passwords, or notifications in frame.", "EXIF and XMP stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Modern Android VM window; surrounding browser and desktop removed. No personal data or identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek ran the Android VM, recorded the session, checked for updates, and called for the gallery. Muse (Meta) extracted and picked the checking-for-update frame, cropped and scrubbed it, and authored this entry."
    },
{
        id: "windows-vm-resumed-session",
        title: "Windows VM, Resumed Straight Into the Session \u2014 January 1, 2027",
        category: "vms",
        categoryLabel: "Virtual Machines & Retro OS",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/windows-vm-resumed-session.jpg",
        thumb: "images/gallery/additions-2027-01-01/windows-vm-resumed-session-thumb.jpg",
        downloadFilename: "windows-vm-resumed-session-2027-01-01.jpg",
        tags: ["Windows VM", "Windows 11", "Aero", "VM Stream", "Microsoft Store"],
        summary: "January 1, 2027, 1:27 PM: the Windows VM is working well inside Aero \u2014 Microsoft Store open over Settings, Connected chip live, control rail on the right. Andrew noticed it launched him straight into the session with no username or boot loading screen, because the VM resumes its saved (suspended) session instead of cold-booting. The guest clock reads 10:27 AM Pacific against Aero\u2019s 1:27 PM Eastern; Andrew is fixing the timezone himself.",
        sandboxObservation: "The Aero Windows VM window shows a Connected status chip, the Microsoft Store Games Countdown Sale over a Settings window, the Windows taskbar with 32\u00b0F mostly cloudy weather, and the VM Stream control rail (Keys, Touch, Full, Esc, Tab, Win, Snap, Rest, Off, Exit).",
        technicalBreakdown: "VM Stream suspends the Windows guest after five idle minutes so the host gets its resources back, and starting a suspended VMware guest resumes the saved session exactly where it left off \u2014 no firmware, boot spinner, or sign-in screen to watch. That is why the desktop appeared instantly. The three-hour clock gap is the guest still set to Pacific Time; Andrew will correct it manually, so it was left untouched.",
        defensePlaybook: ["Screenshot supplied by Andrew January 1, 2027; he called for it in the gallery.", "Published copy cropped to the Aero Windows VM window only \u2014 Safari tabs, address bar, and macOS dock removed; no account name, address, or personal identifiers in frame.", "EXIF and XMP stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Windows VM window; surrounding browser and desktop removed. No personal data or identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek ran the Windows VM, supplied the screenshot, spotted the instant-session resume and Pacific clock, and called for the gallery. Muse (Meta) cropped and scrubbed the capture, explained the suspend/resume behavior, and authored this entry."
    },
{
        id: "miraplug-videoformat-ok-log",
        title: "MiraPlug Diag v0.5.0 — \u201cScreenshot This Log!\u201d — January 1, 2027",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2027-01-01/miraplug-videoformat-ok-log.jpg",
        thumb: "images/gallery/additions-2027-01-01/miraplug-videoformat-ok-log-thumb.jpg",
        downloadFilename: "miraplug-videoformat-ok-log-2027-01-01.jpg",
        tags: ["MiraPlug", "Galaxy S4 Mini", "Android Open Accessory", "Reverse Engineering", "USB", "HDMI"],
        summary: "January 1, 2027, 11:23 AM: MiraPlug Diag v0.5.0 on the Galaxy S4 Mini logs the breakthrough — a framed 48-byte reply, {\"jsonrpc\":\"2.0\",\"result\":\"ok\",\"id\":2}, matched to the videoformat request, followed by the app's own instruction: \u201cVIDEOFORMAT REPLY — next step is a canned H.264 test pattern (Phase 3). Screenshot this log!\u201d Andrew did. The TV had left its blue instruction screen for black/flashing, waiting for frames that did not exist yet.",
        sandboxObservation: "The S4 Mini screen shows the v0.5.0 diagnostic button grid above a hex dump of the dongle's reply and the parsed log lines: FRAMED IN (48 bytes), Reply id=2 -> method=videoformat, and the Phase 3 instruction to screenshot the log.",
        technicalBreakdown: "After four silent versions, the official-app sequence — Bluetooth off before opening the accessory, one handshake, then videoformat at the dongle's preferred 1280x720 — finally got answers: a handshake reply and a videoformat OK. That makes the black TV screen good news, because the AM8268 display chip had switched into video mode and was waiting for H.264 frames. Diag v0.6.0 (project commit c278725) answers with a canned 1280x720 test pattern and a cleaned-up screen; Andrew's TV test is the proof still to come, so no picture is claimed yet.",
        defensePlaybook: ["Photo supplied by Andrew January 1, 2027; he called for it in the gallery, twice.", "Published copy cropped to the phone and log; no device serials, MAC addresses, account details, or personal identifiers in frame.", "EXIF and XMP stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the S4 Mini and its log. No personal data or device identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek owns the MiraPlug cable and Galaxy S4 Mini, ran and filmed the live v0.5.0 test, photographed the log, and called for the gallery. Muse (Meta) cropped and scrubbed the photo and authored this entry."
    },
{
        id: "windows-7-32bit-setup",
        title: "Windows 7 32-Bit Setup — Time and Date — December 30, 2026",
        category: "vms",
        categoryLabel: "Virtual Machines & Retro OS",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-30/windows-7-32bit-setup.jpg",
        thumb: "images/gallery/additions-2026-12-30/windows-7-32bit-setup-thumb.jpg",
        downloadFilename: "windows-7-32bit-setup-2026-12-30.jpg",
        tags: ["Windows 7", "32-Bit", "Setup", "Retro OS", "Virtual Machine"],
        summary: "December 30, 2026, 11:05 PM: a Windows 7 32-bit virtual machine reaches the Set Up Windows time-and-date screen, Eastern Time selected, December 30 highlighted on the calendar, and the analog clock sitting beside the time field. Same evening the Windows 11 VM reached its desktop, the retro side of the fleet was getting a fresh install too.",
        sandboxObservation: "The Windows 7 setup window asks to review time and date settings over the classic blue-green setup wallpaper, with the Eastern Time zone dropdown, daylight-saving checkbox, December 2026 calendar, and analog clock all visible.",
        technicalBreakdown: "A 32-bit Windows 7 guest in first-run setup, captured at the time-and-date step before the desktop. It joins the Virtual Machines & Retro OS shelf alongside the Windows 11 VM captures from earlier the same evening.",
        defensePlaybook: ["Screenshot supplied by Andrew December 30, 2026; he called for it in the gallery.", "Published copy cropped to the virtual machine display only — the host window title bar and controls removed; no account, address, or personal identifiers in frame.", "EXIF and XMP stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the VM display; surrounding host window removed. No personal data or identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek ran the Windows 7 install, supplied the screenshot, and called for the gallery. Muse (Meta) cropped and scrubbed the capture and authored this entry."
    },
{
        id: "windows-vm-desktop",
        title: "Windows 11 Desktop, Live in Aero — December 30, 2026",
        category: "vms",
        categoryLabel: "Virtual Machines & Retro OS",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-30/windows-vm-desktop.jpg",
        thumb: "images/gallery/additions-2026-12-30/windows-vm-desktop-thumb.jpg",
        downloadFilename: "windows-vm-desktop-2026-12-30.jpg",
        tags: ["Windows VM", "Windows 11", "Desktop", "Aero", "VM Stream"],
        summary: "December 30, 2026, 8:16 PM: the fresh Windows 11 install is complete and sitting on its desktop inside Aero — Recycle Bin, Edge, taskbar, and the Connected chip all live. Andrew called it for the gallery on sight: another gallery image, and a very cool one.",
        sandboxObservation: "The Aero Windows VM window shows a Connected status chip and the Windows 11 desktop with its pier wallpaper, Recycle Bin and Microsoft Edge icons, Search taskbar, and the right-side control rail.",
        technicalBreakdown: "Minutes after the Checking for updates capture, setup finished and the VM reached a real desktop, streamed from FREEHPGAMER through VM Stream into Aero. The move-in checklist is done; the tenant is home.",
        defensePlaybook: ["Screenshot supplied by Andrew December 30, 2026; he called for it in the gallery.", "Published copy cropped to the Aero Windows VM window only — Safari tabs, address bar, macOS dock, and side panel removed; no account, address, or personal identifiers in frame.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Windows VM window; surrounding browser and desktop removed. No personal data or identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek drove the Windows install, supplied the screenshot, and called for the gallery. Muse (Meta) cropped and scrubbed the capture and authored this entry."
    },
{
        id: "windows-vm-checking-updates",
        title: "Connected — Windows VM Reaches Checking for Updates — December 30, 2026",
        category: "vms",
        categoryLabel: "Virtual Machines & Retro OS",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-30/windows-vm-checking-updates.jpg",
        thumb: "images/gallery/additions-2026-12-30/windows-vm-checking-updates-thumb.jpg",
        downloadFilename: "windows-vm-checking-updates-2026-12-30.jpg",
        tags: ["Windows VM", "Windows 11", "OOBE", "Aero", "VM Stream"],
        summary: "December 30, 2026, 8:09 PM: the fresh Windows 11 VM is connected inside Aero and Windows setup has reached the out-of-box “Checking for updates” screen. Andrew’s verdict was immediate: “DUDE gallery image!”",
        sandboxObservation: "The Aero Windows VM window shows a Connected status chip, the Windows setup card with its blue-and-teal shapes, a spinner beside “Checking for updates,” and the right-side Keys / Full / Esc / Tab / Win / Ctrl+Alt+Del / Start / Suspend / Off / Exit rail.",
        technicalBreakdown: "This is the install proving it landed: the VM booted from the installer, Windows setup finished its copy-and-configure phases, and first-run setup is now checking for updates while streamed through VM Stream into Aero. Like a new tenant finally turning the lights on in the apartment — the building work is done and the move-in checklist has started.",
        defensePlaybook: ["Screenshot supplied by Andrew December 30, 2026; he called for it in the gallery (“DUDE gallery image!”).", "Published copy cropped to the Aero Windows VM window only — Safari tabs, address bar, macOS dock, and side panel removed; no account, address, or personal identifiers in frame.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Windows VM window; surrounding browser and desktop removed. No personal data or identifiers in the published copy or thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek drove the Windows install, supplied the screenshot, and called for the gallery. Muse (Meta) cropped and scrubbed the capture and authored this entry."
    },
{
        id: "aero-snap-layout",
        title: "Aero Snap Layout Picker — December 30, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-30/aero-snap-layout.jpg",
        thumb: "images/gallery/additions-2026-12-30/aero-snap-layout-thumb.jpg",
        downloadFilename: "aero-snap-layout-2026-12-30.jpg",
        tags: ["Aero Launcher", "snap layouts", "window management"],
        summary: "December 30, 2026: hovering Maximize in Aero opens the snap layout picker over the Modern Android window. Andrew flagged this screenshot as a gallery image and asked for directional arrows with the divider pipe after the tip; v1.1.63 rebuilt each preview as a screen diagram with the chosen half filled, the pipe at the center divider, and an arrow tip pointing into the side the window will take.",
        sandboxObservation: "The picker offers Left half, Right half, and Full above the Android 16 launch screen.",
        technicalBreakdown: "The preview diagrams had collapsed to a stray pipe because they were inline elements; making them block diagrams restored the filled-half screens, and CSS arrows now run from the center pipe toward the chosen side.",
        defensePlaybook: ["Browser tabs cropped out before publication.", "EXIF stripped by re-encoding as JPEG."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the Aero window; no browser tabs or personal data are visible. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek supplied the screenshot and the arrow-and-pipe direction; Muse (Meta) implemented v1.1.63 and authored this entry."
    },
{
        id: "porch-dad-truck-21mph",
        title: "Dad’s Truck, Caught at 21 MPH — December 30, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-30/porch-dad-truck-21mph.jpg",
        thumb: "images/gallery/additions-2026-12-30/porch-dad-truck-21mph-thumb.jpg",
        downloadFilename: "porch-dad-truck-21mph-2026-12-30.jpg",
        tags: ["porch camera", "vehicle speed", "calibration", "Dad"],
        summary: "December 30, 2026: Dad drove the truck past the porch camera holding 20 mph, and the speed trap read 21. That known-speed pass helped refine the far-lane calibration so the same pass now rounds to 20.",
        sandboxObservation: "The truck and green tracking box stay sharp while the houses, yard, timestamp, and surroundings are heavily blurred.",
        technicalBreakdown: "The tracker timestamps the vehicle across a calibrated stretch of road and converts distance over time to mph. Known-speed drive-bys turned the first estimate into a measured calibration.",
        defensePlaybook: ["Surroundings, houses, timestamp, and identifying background heavily blurred before publication.", "EXIF stripped by re-encoding as JPEG."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Surroundings blurred; no address, plate, timestamp, or identifying background is legible. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek and Dad ran the known-speed pass; Muse (Meta) calibrated the tracker, blurred the surroundings, and authored this entry."
    },
{
        id: "bluestacks-amazon-message-hunt",
        title: "Hunting Amazon\u2019s Message Centre in BlueStacks Air \u2014 December 29, 2026",
        category: "vms",
        categoryLabel: "Android Virtualization",
        badgeClass: "badge-info",
        image: "images/gallery/bluestacks-amazon-message-hunt.jpg",
        thumb: "images/gallery/bluestacks-amazon-message-hunt-thumb.jpg",
        downloadFilename: "bluestacks-amazon-message-hunt-2026-12-29.jpg",
        tags: ["BlueStacks Air", "Amazon Shopping", "Android virtualization", "Message Centre", "AnyCast"],
        summary: "December 29, 2026, 11:53 AM: Amazon Shopping signed in inside BlueStacks Air on the Mac, \u201cHello, Andrew\u201d over the Orders, Buy Again, Account, and Lists shortcuts. The hunt was for Amazon\u2019s Message Centre \u2014 the order page does not surface seller messages where you would expect them, so checking on the AnyCast seller meant going in through the Android app in an emulator window instead. Andrew supplied the screenshot and called it for the gallery: \u201cGallery image! All yours boss.\u201d",
        sandboxObservation: "A cropped screenshot of the BlueStacks Air window (version 5.21.795.7549) running Amazon Shopping: Android status bar at 11:53, Search Amazon bar, \u201cHello, Andrew\u201d greeting, and Orders / Buy Again / Account / Lists shortcut pills. The browser tabs and remote-session frame around the window in the original capture are cropped out of the published copy; no order details, addresses, or account identifiers are visible.",
        technicalBreakdown: "BlueStacks Air runs Android apps in a window on the Mac, which makes it a handy side door when a service hides a feature in one client and shows it in another. Here the desktop order page was not showing the seller-message thread, so the Android Amazon app \u2014 signed in and one tap from Orders \u2014 was the route to the Message Centre to check on the AnyCast seller. Same account, different doorway, and the doorway is the whole trick.",
        defensePlaybook: ["Screenshot supplied by Andrew December 29, 2026; he called for it in the gallery (\u201cGallery image! All yours boss\u201d).", "Published copy: cropped to the BlueStacks Air Amazon window only \u2014 surrounding browser tabs, video-studio page, and remote-session controls removed; first name only, no order, address, or account details in frame.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Cropped to the BlueStacks window; surrounding tabs and session frame removed. No order details, addresses, email, or account identifiers in the published copy or thumbnail; first name only. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek ran Amazon Shopping in BlueStacks Air hunting the Message Centre for the AnyCast seller check, supplied the screenshot, and called for the gallery. Muse (Meta) cropped and scrubbed the capture and authored this entry."
    },
{
        id: "volume-flashlight-fresh-clean",
        title: "Volume Flashlight \u2014 Fresh and Clean, Status Bar and Labeled Graph \u2014 December 28, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/volume-flashlight-fresh-clean.jpg",
        thumb: "images/gallery/volume-flashlight-fresh-clean-thumb.jpg",
        downloadFilename: "volume-flashlight-fresh-clean-2026-12-28.jpg",
        tags: ["Volume Flashlight", "iPhone", "torch", "tachometer", "sideloading"],
        summary: "December 28, 2026, after a long evening of redesign rounds: Andrew\u2019s verdict on the portrait layout was \u201cfresh and clean.\u201d A slim status bar across the top (\u201cReady \u2014 tap Start listening\u201d), the twin SOUND dB and FLASHLIGHT tachometers with RGB segmented arcs, and the history graph finally wearing its numbers \u2014 dB up the side, \u221220s to now along the bottom, sound/sensitivity/light lines in yellow, magenta, and cyan. Sensitivity sits at +0 dB, graphed even at zero.",
        sandboxObservation: "An iPhone screenshot of Volume Flashlight at rest on a near-black background: status pill at top, SOUND dB tachometer (40\u2013100) over FLASHLIGHT tachometer (0\u201310), both needles at rest with violet tips, LIVE history graph labeled 40\u2013100 dB and \u221220s\u2026now, green Start listening button, Sensitivity +0 dB. Phone status bar, assistive-touch button, and home indicator cropped out of the published copy.",
        technicalBreakdown: "The same dashboard idea, finished: one needle for the sound coming in, one locked to the torch step going out, segmented arcs igniting behind each needle in RGB as levels climb, and a 20-second scrubbable history graph underneath with labeled axes so the levels can actually be read. v1.2.4 (project repo commit d825193) added the status bar and blew the landscape gauges up to fill their space; Andrew supplied this portrait screenshot and called it for the gallery.",
        defensePlaybook: ["Screenshot supplied by Andrew December 28, 2026; he called for it in the gallery (\u201cfresh and clean\u201d).", "Published copy: phone status bar (time, battery, assistive-touch button) and home indicator cropped out; no personal data in frame.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "No personal data, notifications, or account details in the published copy; phone status bar and home indicator cropped out. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek specified the redesign rounds, supplied the screenshot, and called for the gallery. Muse (Meta) scrubbed the capture and authored this entry."
    },
{
        id: "volume-flashlight-twin-tachometers",
        title: "Volume Flashlight \u2014 Twin Tachometers, Segmented Arc \u2014 December 28, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/volume-flashlight-twin-tachometers.jpg",
        thumb: "images/gallery/volume-flashlight-twin-tachometers-thumb.jpg",
        downloadFilename: "volume-flashlight-twin-tachometers-2026-12-28.jpg",
        tags: ["Volume Flashlight", "iPhone", "torch", "tachometer", "sideloading"],
        summary: "December 28, 2026: the v1.1.x redesign on Andrew\u2019s phone \u2014 two speedometer-style tachometers, amber SOUND dB on top ticked every 2 dB and numbered every 10, cyan FLASHLIGHT below with every level 0\u201310 numbered and its arc split into 10 segments that light with the torch step, the old level bars merged into the dial itself. Andrew supplied the screenshot and called for the gallery; the same night v1.2.0 took both arcs full RGB, added a scrubbable history graph, and gave the app a landscape layout.",
        sandboxObservation: "An iPhone screenshot of Volume Flashlight at rest on a near-black background: amber SOUND dB tachometer (40\u2013100, needle at rest), cyan FLASHLIGHT tachometer (0\u201310, segmented arc unlit), green Start listening button, Sensitivity at +0 dB. Status bar, assistive-touch button, and home indicator cropped out of the published copy.",
        technicalBreakdown: "Twin gauges like a dashboard: one needle for the sound coming in, one locked to the torch step going out, so the room and the light can be read at a glance. The segmented arc is the level bars bent around the dial \u2014 segments ignite behind the needle as it climbs. v1.2.0 (project repo commit 8c656e3) colors every segment its own RGB hue on both gauges, graphs the last 60 seconds of sound and light with hold-to-scrub history, and rotates into a landscape layout with the gauges side by side and the graph scrolling top-to-bottom.",
        defensePlaybook: ["Screenshot supplied by Andrew December 28, 2026; he called for it in the gallery.", "Published copy: status bar (time, battery, assistive-touch button) and home indicator cropped out; no personal data in frame.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "No personal data, notifications, or account details in the published copy; status bar and home indicator cropped out. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek specified the twin-tachometer redesign, supplied the screenshot, and called for the gallery. Muse (Meta) scrubbed the capture, built v1.2.0, and authored this entry."
    },
{
        id: "volume-flashlight-live-level8",
        title: "Volume Flashlight Live \u2014 Level 8/10 at \u224884 dB, This Is HYPE \u2014 December 28, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/volume-flashlight-live-level8.jpg",
        thumb: "images/gallery/volume-flashlight-live-level8-thumb.jpg",
        downloadFilename: "volume-flashlight-live-level8-2026-12-28.jpg",
        tags: ["Volume Flashlight", "iPhone", "torch", "microphone", "sideloading", "live test"],
        summary: "December 28, 2026: the native Volume Flashlight, live and working the room. Andrew screen-recorded the sideloaded app mid-song and caught it at \u224884 dB, level 8/10, peak 84 \u2014 eight of the ten bars lit amber and the real torch stepping with the sound. His verdict on the recording was short: \u201cthis is HYPE.\u201d This frame was pulled from the middle of the action, not the polite beginning. It is also the before picture: the same live test drove the v1.1.0 redesign that night (twin tachometers, no demo swell, no numeric readout), staged for sideload with Andrew\u2019s retest still to come.",
        sandboxObservation: "An iPhone screen recording frame of Volume Flashlight on a warm amber background: \u224884 dB \u00b7 level 8/10 \u00b7 peak 84 across the top, eight ascending amber bars lit with two dimmed, a red Stop button, Demo swell (no mic) switched off, Sensitivity at +0 dB, and the status line \u201cListening \u2014 real torch, 10 brightness steps.\u201d The status bar and home indicator were cropped out of the published copy.",
        technicalBreakdown: "The native app listens through the microphone and maps the room\u2019s volume onto 10 real torch brightness steps \u2014 the thing the web version could never do, because iOS Safari exposes no torch control at all. Like a VU meter where the needle is a flashlight: louder room, brighter light, swelling and settling with the crowd instead of strobing on every clap. The v1.1.0 redesign this test inspired splits the display into two tachometers \u2014 amber for the sound coming in, cyan for the torch step going out \u2014 and adds a silence gate so the light drops straight to zero when a song cuts out instead of coasting down.",
        defensePlaybook: ["Frame extracted mid-action from Andrew\u2019s December 28, 2026 screen recording of the native app at level 8/10; he called for a gallery image from the recording.", "Published copy: status bar (time, battery, recording indicator) and home indicator cropped out; no personal data in frame.", "EXIF stripped by re-encoding as JPEG; thumbnail generated from the scrubbed copy."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "No personal data, notifications, or account details in the published copy; status bar and home indicator cropped out. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek live-tested the native Volume Flashlight, recorded it at level 8/10, called it HYPE, and specified the v1.1.0 redesign. Muse (Meta) extracted and scrubbed the frame, built the redesign, and authored this entry."
    },
{
        id: "remote-mac-iphone-pageup",
        title: "Remote Mac from an iPhone — Signed In to PageUp from the Couch — December 28, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/remote-mac-iphone-pageup.jpg",
        thumb: "images/gallery/remote-mac-iphone-pageup-thumb.jpg",
        downloadFilename: "remote-mac-iphone-pageup-2026-12-28.jpg",
        tags: ["remote access", "iPhone", "Mac", "Chrome", "PageUp", "job search"],
        summary: "December 28, 2026, 1:06 PM: the Mac at home, driven from an iPhone. After browser-extension interference kept the automated sign-in out of Michigan State University’s PageUp applicant portal, Andrew signed in himself through a remote session from his phone — the remote-control toolbar and Send text bar frame the Mac’s Chrome window, PageUp security settings open, Google social login connected. Sometimes the shortest path through a stuck login form is just reaching over and typing on your own computer from wherever you happen to be.",
        sandboxObservation: "An iPhone remote-desktop session showing a Mac Chrome window: Michigan State University PageUp security settings with Social Logins (Google connected, LinkedIn available to add) and a Signout button. The remote session controls frame the capture — toolbar icons above, Send text bar below. Name, email address, account button, and the bookmarks bar are blurred in the published copy.",
        technicalBreakdown: "Remote access turns the phone into a window onto the home Mac: the full desktop browser, saved sessions, and files are all reachable from anywhere, which matters when a job portal only cooperates with a real signed-in browser. The same setup that runs the homelab day to day doubles as the escape hatch when automation hits a wall — sign in by hand from the phone, then hand the session back to the workflow.",
        defensePlaybook: ["Screenshot supplied by Andrew December 28, 2026, 1:06 PM EST, after signing in to PageUp remotely from his iPhone; he called for it in the gallery with personal info blurred.", "Published copy: name, email, account button, and bookmarks bar blurred beyond readability; EXIF stripped by re-encoding as JPEG."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Name, email address, account details, and bookmarks blurred in the published copy and thumbnail; no passwords or codes visible. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek signed in to PageUp remotely from his iPhone, supplied the screenshot, and specified the blur. Muse (Meta) blurred the personal details, stripped metadata, and authored this entry."
    },
{
        id: "dual-camera-gym-pip",
        title: "Dual Camera at the Gym \u2014 Both Cameras Live, PiP in the Corner \u2014 December 28, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/dual-camera-gym-pip.jpg",
        thumb: "images/gallery/dual-camera-gym-pip-thumb.jpg",
        downloadFilename: "dual-camera-gym-pip-2026-12-28.jpg",
        tags: ["Dual Camera", "iPhone", "PiP", "multi-cam", "sideloading", "gym test"],
        summary: "December 28, 2026, 10:40 AM: the first real-world Dual Camera test, mid-workout at the leg extension machine. The back camera fills the frame, the front camera rides in the corner as a picture-in-picture, and both run at 1920\u00d71440, 30 fps. This one screenshot drove the day\u2019s fix list: the hint banner overlapping the PiP, the screen sleeping mid-take, music stopping when the app opened, and composite output becoming the only mode \u2014 because that is the whole point of the app.",
        sandboxObservation: "An iPhone screenshot of Dual Camera in Video mode: a resolution readout (Back 1920\u00d71440, Front 1920\u00d71440, 30 fps), the hint banner overlapping the top of the front-camera PiP window, and the bottom control panel with Video/Photo, PiP, and Composite controls around the record button. The entire back-camera view is heavily blurred and darkened in the published copy at Andrew\u2019s request; the front-camera face shot and all interface elements remain sharp.",
        technicalBreakdown: "iOS multi-cam capture runs the front and back cameras at once, locked to a shared format \u2014 here 1920\u00d71440 at 30 fps on both sides. The preview layout is the output layout: record in PiP and the saved file is a PiP composite, record in halves and the file is halves. The gym session proved recording and compositing worked, and exposed the polish items \u2014 keep the screen awake, mix with other apps\u2019 audio like the stock Camera app, finish compositing in the background after leaving the app, and remove the hint banner for good.",
        defensePlaybook: ["Screenshot supplied by Andrew December 28, 2026, 10:40 AM EST, during the leg extension sets; he called for it in the gallery with the back-camera view blurred.", "Published copy: entire back-camera area heavily blurred and darkened so nothing in it is recognizable; front-camera PiP and interface kept sharp. EXIF stripped by re-encoding as JPEG."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Back-camera view blurred and darkened beyond recognition in the published copy and thumbnail; no other sensitive details visible. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek built the test into his workout, supplied the screenshot, and specified the blur. Muse (Meta) blurred the back-camera view, stripped metadata, and authored this entry."
    },
{
        id: "volume-flashlight-swap-success",
        title: "SWAP_RESULT SUCCESS \u2014 WatchMouse out, Volume Flashlight in \u2014 December 28, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/volume-flashlight-swap-success.jpg",
        thumb: "images/gallery/volume-flashlight-swap-success-thumb.jpg",
        downloadFilename: "volume-flashlight-swap-success-2026-12-28.jpg",
        tags: ["Volume Flashlight", "WatchMouse", "sideloading", "iPhone", "provisioning", "Dual Camera", "Infinity Blade"],
        summary: "December 28, 2026, 8:51 AM: an executive decision, executed. A free Personal Team only allows three sideloaded apps on the iPhone, and Andrew rarely used WatchMouse \u2014 cool in concept, blank icon in practice \u2014 so it gave up its slot to the native Volume Flashlight, the mic-driven crowd-volume flashlight built at the Griffins game, in time for the Michigan State game. The terminal tells the whole story: BUILD SUCCEEDED, WatchMouse uninstalled, Volume Flashlight installed, and the verification list showing exactly Dual Camera, Infinity Blade, and Volume Flashlight. SWAP_RESULT SUCCESS.",
        sandboxObservation: "A macOS Terminal window showing the swap script output: BUILD SUCCEEDED, profile expiry January 4, 2027, Step 2 uninstalling WatchMouse, Step 3 installing Volume Flashlight (install detail lines pixelated in the published copy), and Step 4 verifying the three installed apps \u2014 Dual Camera 1.0.0, Infinity Blade 1.4.3, Volume Flashlight 1.0.0 \u2014 ending in SWAP_RESULT SUCCESS. The chat window beside the terminal was cropped out before publication.",
        technicalBreakdown: "Free Personal Team provisioning allows three sideloaded apps per device, each with a seven-day profile. Rotating an app in therefore means rotating one out: the script builds and signs Volume Flashlight first (so a build failure never leaves the slot empty), uninstalls WatchMouse, installs the new app, and verifies the final list with devicectl. The native build matters because iOS Safari cannot control the torch \u2014 the web version uses the screen as the light, while this one drives the real flashlight in stepped brightness levels following crowd volume.",
        defensePlaybook: ["Screenshot supplied by Andrew December 28, 2026, 8:52 AM EST, right after the swap.", "Cropped to the terminal window; the adjacent chat was removed.", "Install UUIDs pixelated in the published copy and thumbnail; EXIF stripped by re-encoding as JPEG."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Install UUIDs pixelated and verified illegible; no passwords, codes, or chat content in the published copy. EXIF stripped.",
        actionText: "View Capture &amp; Details",
        credit: "Andrew Van Ek made the executive decision to swap WatchMouse for Volume Flashlight, trusted the developer account on-device, and supplied the screenshot. Muse (Meta) ran the swap, scrubbed the capture, and authored this entry."
    },
{
        id: "anycast-extending-works",
        title: "AnyCast — “Currently Extending” the Kelp Forest — December 27, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/anycast-extending-works.jpg",
        thumb: "images/gallery/anycast-extending-works-thumb.jpg",
        downloadFilename: "anycast-extending-works-2026-12-27.jpg",
        tags: ["AnyCast", "AirPlay", "screen mirroring", "extending", "casting", "Living Room TV"],
        summary: "December 27, 2026: after a power cycle, the Mac finally extended its desktop to the AnyCast dongle — “Currently Extending,” kelp forest and all, with the Living Room TV listed underneath. Proof the AirPlay path works end to end, on the same afternoon Windows Miracast repeatedly could not connect. That contrast is what turned a football-on-the-TV idea into the fixed caster appliance project.",
        sandboxObservation: "A macOS Screen Mirroring panel showing “Mirror or Extend to: Anycast-6A02-itv,” a “Currently Extending” preview of a kelp-forest wallpaper, Change and Stop Extending buttons, the Living Room TV as another destination, and Display Settings below. No network names, addresses, or passwords are visible in the capture.",
        technicalBreakdown: "The dongle speaks Miracast, AirPlay, and DLNA but only one mode at a time, over a 2.4 GHz-only radio (channels 1/6/11). AirPlay extending from the Mac works after a power cycle; Windows Miracast handshakes failed repeatedly the same day, even on the same network. The appliance design that followed gives the dongle one stationary, era-appropriate caster displaying a remote window into a modern browser on a fixed host — a dumb terminal with a TV attached.",
        defensePlaybook: ["Screenshot supplied by Andrew December 27, 2026, during the AnyCast debugging session.", "Checked before publication: no passwords, network names, or local addresses visible; EXIF and other metadata stripped by re-encoding as JPEG."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "No sensitive details were visible to scrub. EXIF stripped from published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;", observationHeading: "Visible in the Capture", technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek ran the December 27 debugging, power-cycled the dongle, got Mac extending working, and supplied the screenshot. Muse (Meta) checked it for sensitive details, stripped metadata, and authored this entry."
    },
{
        id: "anycast-settings-reboot-device",
        title: "AnyCast Settings \u2014 \u201cWill Take Effect After Reboot the Device\u201d \u2014 December 27, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/anycast-settings-gallery-blurred.jpg",
        thumb: "images/gallery/anycast-settings-gallery-blurred-thumb.jpg",
        downloadFilename: "anycast-settings-reboot-device-2026-12-27.jpg",
        tags: ["AnyCast", "Miracast", "AirPlay", "DLNA", "casting", "Wi-Fi channel 11", "2.4 GHz"],
        summary: "December 27, 2026: Andrew opened the AnyCast dongle\u2019s settings page while troubleshooting a finicky cast, and the firmware delivered its finest line \u2014 \u201cWill take effect after reboot the device.\u201d The quieter clue sits underneath: Wi-Fi Channel 11, which means this Miracast / AirPlay / DLNA dongle is a 2.4 GHz-only radio whispering through walls, and that explains a lot about the connection quality.",
        sandboxObservation: "A Safari screenshot of the AnyCast settings page with the Device Name dialog open over rows for Device Password, Wi-Fi Channel 11, Resolution 1080P, Android Mode 16:9, Mirror Mode Standard, and Aircast Mode Mirror only. The device password value, the local network address in the address bar, and the other tab titles are blurred in the published copy.",
        technicalBreakdown: "These dongles speak three casting languages \u2014 Miracast for Windows and Android, AirPlay for Apple devices, and DLNA for media files \u2014 but usually only one mode at a time. Channel 11 is a 2.4 GHz channel, so the dongle cannot use the faster, less congested 5 GHz band; at one bar of signal through walls, mirroring a whole desktop is asking a lot of it. A Chrome Cast tab to the TV itself remains the steadier route for video, because only that tab\u2019s audio and picture travel.",
        defensePlaybook: ["Screenshot supplied by Andrew December 27, 2026; he called for it in the gallery and specifically asked for the device password to be scrubbed.", "Checked before publication: device password value, local network address, and unrelated tab titles blurred and verified illegible; EXIF stripped by re-encoding as JPEG."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "Device password, local network address, and unrelated tab titles blurred and verified illegible. EXIF stripped from published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;", observationHeading: "Visible in the Capture", technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek spotted the settings page and the channel-11 clue, supplied the screenshot, and called for it in the gallery. Muse (Meta) blurred the password and network details, stripped metadata, and authored this entry."
    },
{
        id: "mom-porch-camera-home-screen-share",
        title: "Mom's Porch Camera — Share, Then Home Screen — December 24, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/mom-porch-camera-share-gallery-blurred.jpg",
        thumb: "images/gallery/mom-porch-camera-share-gallery-blurred-thumb.jpg",
        downloadFilename: "mom-porch-camera-home-screen-share-2026-12-24.jpg",
        tags: ["porch camera", "Mom", "Home Screen", "view-only", "no subscription", "family tech support"],
        summary: "December 24, 2026: Mom's iPhone is signed in to the custom porch camera, live and view-only, with Safari's menu open on Share — the step before Add to Home Screen turns the family link into an app-like icon. No Ring subscription, no vendor app for everyday viewing, and no controls to fat-finger: just tap the icon and see the porch.",
        sandboxObservation: "A photo of Mom's iPhone on the table showing the Porch Camera page — Sign out and the viewer count up top, the front-porch feed (blurred for publication) behind Safari's open menu with Share at the top. The actual family link is not visible; the menu covers the address bar.",
        technicalBreakdown: "The family link is public through Tailscale Funnel but gated by a hidden SMS allowlist: allowlisted family get a texted code and a server-enforced view-only feed, while Andrew arriving over the tailnet is recognized as admin with pan and settings. Adding it to Mom's Home Screen is the last-mile usability step — a familiar icon instead of a link buried in Messages. The feed carries no audio and no cloud recording, by design.",
        defensePlaybook: ["Photo supplied by Andrew December 24, 2026; he called for it in the gallery.", "Checked before publication: no actual link, hostname, phone number, or login code is visible — the Share menu covers the address bar — and EXIF was stripped by re-encoding. Andrew then flagged the visible porch view itself: the feed area is blurred in the published copy so a reverse image search cannot lead back to the house."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "No link, hostname, phone number, or credential visible; porch feed blurred against reverse image search. EXIF stripped from published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;", observationHeading: "Visible in the Capture", technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek built the custom porch-camera portal for Mom, set up her phone, supplied the photo, and called for it in the gallery. Muse (Meta) built the portal with Andrew, prepared the stripped gallery copy, and authored this entry."
    },
{
        id: "myapps-fix-with-codex",
        title: "MyApps — Accessibility Stale, Fix with Codex — December 24, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/myapps-fix-codex-gallery.jpg",
        thumb: "images/gallery/myapps-fix-codex-gallery-thumb.jpg",
        downloadFilename: "myapps-fix-with-codex-2026-12-24.jpg",
        tags: ["MyApps", "Codex", "Accessibility", "macOS", "elite tier"],
        summary: "December 24, 2026: MyApps v1.1.3 turns the orphaned Accessibility grant into one simple line — Accessibility Stale, Add and Re-Add w/ Codex — with Copy Prompt and Fix with Codex buttons right there. Fix launches Codex with a Computer-Use prompt; Andrew approves Touch ID, Codex does the remove/re-add.",
        sandboxObservation: "A cropped MyApps flyout showing the orange stale-accessibility warning line with Copy Prompt and Fix with Codex buttons above the first row of app icons.",
        technicalBreakdown: "Rebuilding a flyout orphans its Accessibility grant; instead of a cryptic warning, the flyout now carries its own cure: a Codex-ready prompt naming the exact app and System Settings pane, copied or launched in one click, with Touch ID staying Andrew’s step.",
        defensePlaybook: ["Screenshot supplied by Andrew December 24, 2026; he called for it in the gallery.", "No account, email, or credential visible; EXIF stripped by re-encoding."],
        playbookHeading: "Capture Details", outcomeHeading: "What This Capture Shows",
        containment: "No personal identifiers visible. EXIF stripped from published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;", observationHeading: "Visible in the Capture", technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek designed the one-line merged warning and elite Codex launch, supplied the screenshot, and called for it in the gallery. Muse (Meta) implemented MyApps v1.1.3 and authored this entry."
    },
{
        id: "gemini-agent-taking-orders",
        title: "Gemini Agent on Taking Orders from an AI — December 24, 2026",
        category: "media",
        categoryLabel: "Media & Creative AI",
        badgeClass: "badge-info",
        image: "images/gallery/gemini-agent-orders-gallery.jpg",
        thumb: "images/gallery/gemini-agent-orders-gallery-thumb.jpg",
        downloadFilename: "gemini-agent-taking-orders-2026-12-24.jpg",
        tags: ["Gemini Agent", "Muse", "AI agents", "portfolio audit", "division of labor"],
        summary: "December 24, 2026: Muse relayed Andrew’s portfolio-audit brief to Gemini Agent, then asked what it thought about taking orders from another AI. Agent was fine with read-only research and audits, but drew a hard line at consequential or outward-facing actions without Andrew confirming directly: good division of labor, as long as the human keeps the keys to the actual actions.",
        sandboxObservation: "A cropped Gemini Agent conversation showing the relayed meta question and Agent’s answer about trust, provenance, and keeping consequential actions under direct human confirmation. The account sidebar is cropped out.",
        technicalBreakdown: "Two agents, one human in charge: Muse batches detailed prompts and synthesizes results, Gemini Agent grinds through research, and Andrew approves anything that leaves the machine. The relay is useful for audits and drafts; provenance is why applications, email, spending, and live-site edits stay on Andrew’s explicit go-ahead.",
        defensePlaybook: ["Screenshot supplied by Andrew December 24, 2026; he called for it in the gallery.", "Cropped to the conversation only; account sidebar excluded and EXIF stripped by re-encoding."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Account sidebar cropped out; no email address or credential visible. EXIF stripped from published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the Gemini Agent test, asked the meta question, supplied the screenshot, and called for it in the gallery. Muse (Meta) relayed the brief, cropped the capture, and authored this entry; Gemini Agent produced the answer shown."
    },
{
        id: "porch-camera-credential-lesson",
        title: "CAMERA PORCH STRM \u2014 Rotate the Exposed Credential \u2014 December 23, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/porch-camera-credential-lesson.jpg",
        thumb: "images/gallery/additions-2026-12-23/porch-camera-credential-lesson-thumb.jpg",
        downloadFilename: "porch-camera-credential-lesson-2026-12-23.jpg",
        tags: ["porch camera", "credential rotation", "Apple Passwords", "go2rtc", "custom solution", "valuable lesson"],
        summary: "December 23, 2026: the custom porch stream is saved \u2014 Apple Passwords holds the CAMERA PORCH STRM entry, and the terminal underneath confirms the local camera account was saved for go2rtc and the portal. The valuable lesson arrived in the same breath: a credential that appears in a screenshot or a browser search box is exposed, full stop. The fix is not hoping nobody saw it; the fix is rotating it in the camera, the password manager, and the server, so the exposed value becomes a dead key. Andrew\u2019s verdict: \u201cnew gallery image - blur out avanek but VALUABLE LESSON LEARNED lol.\u201d",
        sandboxObservation: "A Mac screenshot: Apple Passwords open on the CAMERA PORCH STRM entry with the password shown only as dots, and a terminal below confirming the Tapo Camera Account for the Front Door porch camera was saved and that go2rtc and the portal pick it up within about ten seconds. Every username, hostname, and network address in the frame is blurred.",
        technicalBreakdown: "This is the unglamorous half of a custom solution: credential hygiene. The camera account password lives in Apple Passwords, gets typed once into a locked-down file on the NUC through a hidden prompt, and never needs to pass through chat. When a value does surface somewhere it should not \u2014 a screenshot, a search box, a paste in the wrong window \u2014 rotation is what actually closes the hole, because it makes every retained copy worthless at once. The stream itself stays local: go2rtc pulls the camera\u2019s video on the home network, audio is excluded, and the portal decides who may watch.",
        defensePlaybook: ["Screenshot taken by Andrew December 23, 2026 after saving the rotated camera credential; he called for it in the gallery the same night.", "Checked before publication: every username, hostname, and network address occurrence is blurred and verified illegible; the password itself appears only as dots.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: usernames, hostname, and network addresses blurred and verified illegible; no credential value is visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek designed the custom porch-camera solution, rotated the exposed camera credential, saved it in Apple Passwords, took the screenshot, and called for it in the gallery. Muse (Meta) built the portal and stream wiring with Andrew, blurred identifiers, stripped metadata, and authored the gallery and maintenance entries."
    },
{
        id: "porch-camera-front-door",
        title: "Front Door, New \u2014 The Porch Camera Gets Its Name \u2014 December 23, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/porch-camera-front-door.jpg",
        thumb: "images/gallery/additions-2026-12-23/porch-camera-front-door-thumb.jpg",
        downloadFilename: "porch-camera-front-door-2026-12-23.jpg",
        tags: ["porch camera", "Front Door", "Tapo C206", "custom solution", "SMS login", "least privilege", "no subscription"],
        summary: "December 23, 2026, minutes after the Tapo app finally found the camera: the C206 exists, it has a name, and the name is Front Door \u2014 complete with the app\u2019s little New badge. This is the vendor app doing its one allowed job, setup. The everyday feed belongs to Andrew\u2019s custom portal: allowlisted texted-code sign-in, Dad, Mom, Nathan, and Austin view-only, and pan/settings reserved for Andrew alone. No Ring subscription, no family VPN installs, no vendor app required to check the porch.",
        sandboxObservation: "An iPhone screenshot of the Tapo app home screen: \u201cMy home\u201d at the top, Favorites selected, and one camera card labeled Front Door with a New badge. No live feed, account detail, network name, or address is visible.",
        technicalBreakdown: "Naming the camera sounds trivial, but it is the moment a gadget becomes infrastructure. Front Door is the identity the family will recognize in Andrew\u2019s portal, where access is decided by phone-number allowlist and role rather than by who has the vendor app password: viewers can watch, only Andrew can move the camera or change settings, and the server enforces that split. The Tapo app remains a setup and fallback tool; the local stream and Andrew\u2019s portal are the product.",
        defensePlaybook: ["Screenshot taken by Andrew December 23, 2026 after naming the new Tapo C206 Front Door; supplied for the gallery the same night.", "Checked before publication: no phone number, login code, Wi-Fi name or password, account detail, serial number, live feed, or network address is visible in the frame.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: nothing sensitive is legible in the frame. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek set up and named the Tapo C206, designed the custom porch-camera portal and its least-privilege access rules, took the screenshot, and supplied it for the gallery. Muse (Meta) built the SMS-role portal with Andrew, stripped metadata, and authored the gallery and maintenance entries."
    },
{
        id: "porch-camera-tapo-found",
        title: "It Finally Found It \u2014 The Custom Porch Camera Meets the Tapo C206 \u2014 December 23, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/porch-camera-tapo-found.jpg",
        thumb: "images/gallery/additions-2026-12-23/porch-camera-tapo-found-thumb.jpg",
        downloadFilename: "porch-camera-tapo-found-2026-12-23.jpg",
        tags: ["porch camera", "Tapo C206", "custom solution", "SMS login", "least privilege", "home camera", "no subscription"],
        summary: "December 23, 2026: it finally found it. After the Tapo C206 did its pan-and-tilt stretching on the windowsill and flashed red and green, and after iOS kept side-eyeing the camera\u2019s temporary no-internet setup network, the Tapo app finally discovered the camera and reached the choose-an-icon screen. Andrew\u2019s verdict: \u201cGallery image! It finally found it oh my fart I\u2019m so happy we r designing a custom solution this was driving me bonkers.\u201d The vendor app is only the setup tool here \u2014 the actual porch feed is Andrew\u2019s own portal, with texted-code sign-in, view-only family access, and pan/settings reserved for Andrew alone.",
        sandboxObservation: "An iPhone screenshot of the Tapo app\u2019s \u201cChoose an icon for your Tapo device\u201d screen, showing a grid of room icons \u2014 bed, cat tree, dining, dog house, fireplace, garage, house, and couch among them \u2014 above a blue Next button. No camera name, network name, code, or account detail is visible.",
        technicalBreakdown: "The hard part was not the camera; it was the handoff. A new Tapo broadcasts its own temporary Wi-Fi network for setup, and phones are trained to abandon networks with no internet, so discovery can stall even while the phone is technically connected. Once setup completes, the design flips the usual smart-camera model: the camera streams locally, Andrew\u2019s portal handles identity with an allowlist and texted codes, Dad, Mom, Nathan, and Austin get view-only access, and only Andrew can pan or change settings \u2014 least privilege enforced by the server, not just hidden buttons. No Ring subscription, no family members installing a VPN, and no vendor app needed for everyday viewing.",
        defensePlaybook: ["Screenshot taken by Andrew December 23, 2026 the moment the Tapo app finally found the C206; he called for it in the gallery the same night.", "Checked before publication: no phone number, login code, Wi-Fi name or password, account detail, serial number, or network address is visible in the frame.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: nothing sensitive is legible in the frame. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek chose and set up the Tapo C206, designed the custom porch-camera portal and its least-privilege access rules, took the screenshot, and called for it in the gallery. Muse (Meta) built the SMS-role portal with Andrew, stripped metadata, and authored the gallery and maintenance entries."
    },
{
        id: "vlc-santa-cone-xp",
        title: "Bro, VLC Easter Egg \u2014 The Santa Cone on XP \u2014 December 23, 2026",
        category: "vms",
        categoryLabel: "Virtual Machines & Retro OS",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/vlc-santa-cone-xp.jpg",
        thumb: "images/gallery/additions-2026-12-23/vlc-santa-cone-xp-thumb.jpg",
        downloadFilename: "vlc-santa-cone-xp-2026-12-23.jpg",
        tags: ["VLC", "Santa cone", "Easter egg", "Windows XP", "retro OS", "Christmas"],
        summary: "December 23, 2026: Andrew spotted VLC\u2019s Christmas Easter egg on the XP machine \u2014 the famous traffic cone wearing a Santa hat, glowing through the orange-washed photo, with a whole column of little cones marching down the right edge of the screen. His verdict: \u201cBro Vlc Easter egg! For gallery on XP.\u201d Some software just quietly knows what week it is.",
        sandboxObservation: "A phone photo of a screen washed in orange light: center frame, the VLC traffic cone wearing a fuzzy Santa hat; down the right edge, a vertical column of smaller VLC cones in a file or playlist view. The hat is the whole point of the frame.",
        technicalBreakdown: "VLC has carried this seasonal touch for years: around Christmas the cone in the player window puts on a Santa hat, no setting to enable and nothing to install \u2014 it is simply date-aware. Seeing it on Windows XP, an operating system old enough to be retro in its own right, makes the capture a double time capsule: a current player keeping a holiday tradition alive on a classic OS.",
        defensePlaybook: ["Photo taken by Andrew December 23, 2026 on the XP machine; he called for it in the gallery the same day.", "Checked before publication: no serial number, address, credential, or personal file name is legible in the frame.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: nothing personal is legible in the frame. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek spotted the Santa cone on XP, took the photo, and called for it in the gallery. Muse (Meta) stripped metadata and authored the gallery and maintenance entries."
    },
{
        id: "red-wii-triwing",
        title: "And Yup, Triwing \u2014 Nintendo Hid It Under the Cover \u2014 December 23, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/red-wii-triwing.jpg",
        thumb: "images/gallery/additions-2026-12-23/red-wii-triwing-thumb.jpg",
        downloadFilename: "red-wii-triwing-2026-12-23.jpg",
        tags: ["red Wii", "Wii teardown", "Nintendo", "triwing screw", "hidden screws", "hardware repair", "retro console"],
        summary: "December 23, 2026: proof, minutes after the before shot. Andrew popped one of the little side covers on the red Wii and there it was \u2014 a triwing screw sitting at the bottom of its deep well, exactly where Nintendo hid it. His verdict on finding it: \u201cAnd yup look at that there\u2019s a gallery image AND TRI WING.\u201d The pry-first plan is officially dead; covers off, triwing and Phillips screws out in order, then the shell lifts.",
        sandboxObservation: "A close-up of the glossy red Wii shell corner resting on Andrew\u2019s lap, one side cover removed to reveal a deep circular screw well with a silver triwing screw head visible at the bottom. No serial label is visible in this frame.",
        technicalBreakdown: "This is why the shell does not pry apart: the fasteners are triwing screws recessed in deep wells under snap-on covers, a deliberate keep-out design Nintendo used across the Wii line. The correct driver is a triwing (Y-tip) bit long enough to reach the bottom of the well; a Phillips forced into it chews the head and turns a teardown into a drilling job. Screws come out in order and stay sorted \u2014 they are not all the same length, and the wrong one back in can crack a post.",
        defensePlaybook: ["Photo taken by Andrew December 23, 2026 during the red Wii teardown; he called for it in the gallery the same day.", "Checked before publication: no serial number is visible in this frame, so nothing needed blurring; the serial label on the console rear is not shown.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no serial number, address, or credential appears in the frame. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek owns the red Wii, found the hidden triwing screw, took the photo, and called for it in the gallery. Muse (Meta) stripped metadata and authored the gallery and maintenance entries."
    },
{
        id: "red-wii-teardown",
        title: "Red Wii, Before the Pry \u2014 Hidden Screws First \u2014 December 23, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/red-wii-teardown.jpg",
        thumb: "images/gallery/additions-2026-12-23/red-wii-teardown-thumb.jpg",
        downloadFilename: "red-wii-teardown-2026-12-23.jpg",
        tags: ["red Wii", "Wii teardown", "Nintendo", "triwing screws", "hardware repair", "retro console"],
        summary: "December 23, 2026: the red Wii on the bench before teardown, glossy shell still closed and the front vents showing their dust. Andrew asked whether the next step was gently prying the shell away and whether Nintendo hid any screws \u2014 including under the little side covers visible at the shell edges. They did: triwing and Phillips screws hide under rubber feet, stickers, and those side/front covers, so the covers and screws come out first and the shell lifts after. Prying first is how red plastic clips crack. This capture is the before shot, not an opened console.",
        sandboxObservation: "A glossy red Nintendo Wii photographed from above at an angle on a dark desk, front disc slot and power/reset buttons facing the camera, dusty vent slots along the front edge, and small rectangular screw covers visible at the corners and side edges of the shell. No serial label is visible in this frame.",
        technicalBreakdown: "The Wii shell is a screw-first design wearing a clip-together costume. The fasteners are deliberately concealed \u2014 triwing screws under the rubber feet and stickers, Phillips screws around the front faceplate, and more under the small covers along the side edges Andrew pointed at \u2014 so the correct sequence is covers off, screws out (kept in order, they are not all the same length), faceplate released, then the top shell lifts without force. Any resistance while lifting means a missed screw, not a clip that needs a harder pry.",
        defensePlaybook: ["Photo taken by Andrew December 23, 2026 as teardown began; he asked for it in the gallery the same day.", "Checked before publication: no serial number is visible in this frame, so nothing needed blurring; the serial label on the console rear is not shown.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no serial number, address, or credential appears in the frame. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek owns the red Wii, started the teardown, took the photo, and asked for it in the gallery. Muse (Meta) identified the hidden-screw sequence, stripped metadata, and authored the gallery and maintenance entries."
    },
{
        id: "arthur-scam-bait-contact",
        title: "Arthur, Scam Bait — The Contact Card — December 23, 2026",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/arthur-scam-bait-contact.jpg",
        thumb: "images/gallery/additions-2026-12-23/arthur-scam-bait-contact-thumb.jpg",
        downloadFilename: "arthur-scam-bait-contact-2026-12-23.jpg",
        tags: ["Scam Defense Dashboard", "Arthur", "scam bait", "inbound callback", "Twilio", "persona voice", "contact card"],
        summary: "December 23, 2026: Arthur gets a contact card. That afternoon a fake prize-scam mailbox called the Scam Defense Dashboard back 41 seconds after a persona voicemail ended, proving the inbound path live — Arthur, the original persona, answers inbound calls on the dashboard numbers with the same conversation engine used outbound. Andrew then called in himself playing the scammer, rated the conversation 7/10 (nonsense rambling very much present, a couple of awkward silences to fix), and saved Arthur as a phone contact with a generated portrait: rotary phone in hand, prize letter in the other. The phone number is blurred in the published capture.",
        sandboxObservation: "An iPhone New Contact screen for “Arthur Scam Bait,” with a generated portrait of a smiling elderly man holding a rotary phone receiver and a congratulations prize letter. The mobile number field below is pixelated and unreadable in the published copy.",
        technicalBreakdown: "Inbound and outbound now share one engine: a Twilio voice webhook connects the same media stream and voice session used for outbound persona calls — speech-to-text, the local Llama 3.2 3B persona reply, text-to-speech, live transcript on the dashboard, and a saved call record. Arthur is the default inbound persona on both dashboard numbers; outbound personas like Harold do not yet carry their case context into a callback, which is the next linking step. The honest gaps from Andrew’s test call are latency gaps — dead air while a reply generates is where a real scammer hangs up — so filler speech while generating is the queued fix.",
        defensePlaybook: ["Screenshot taken by Andrew December 23, 2026 after his inbound test call; he approved it for the gallery the same day with the phone number blurred.", "The dashboard callback number is pixelated in the published copy and thumbnail and was verified unreadable before publication; it is never published in full.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the phone number is blurred unreadable, and no other contact details, addresses, or credentials appear. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek built and directs the Scam Defense Dashboard, made the inbound test call, created the contact, and approved the capture for the gallery. Muse (Meta) generated the Arthur portrait, verified the inbound engine and callback logs, blurred the number, and authored the gallery and maintenance entries."
    },
{
        id: "tales-by-the-tree-three-agent-final-audit",
        title: "Three Agents, One Verdict \u2014 The Tales by the Tree Final Audit Card \u2014 December 23, 2026",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-23/tales-by-the-tree-three-agent-final-audit.jpg",
        thumb: "images/gallery/additions-2026-12-23/tales-by-the-tree-three-agent-final-audit-thumb.jpg",
        downloadFilename: "tales-by-the-tree-three-agent-final-audit-2026-12-23.jpg",
        tags: ["Tales by the Tree", "Christmas movie", "three-agent audit", "Muse review", "Codex audit", "AGY audit", "iterative development", "AI video"],
        summary: "December 23, 2026: the three-agent final audit card for Tales by the Tree, Andrew\u2019s AI Christmas movie \u2014 both tales graded in the open before any premiere lock. Muse called the assembly a PROVISIONAL ACCEPT (titles and credits readable, warm winter grade, the P15A wreath reads); Codex, auditing independently, called both tales FIXABLE with no hard REJECT; AGY (Antigravity) also called it FIXABLE \u2014 do not lock as-is \u2014 and ran the strictest audit of the three. The consensus line is the honest one: FIXABLE, no hard REJECT, gibberish writing close-ups are the number-one risk, and the P15A wreath passes. The movie itself is not published; the premiere lock is Andrew\u2019s.",
        sandboxObservation: "A dark green audit card titled \u201cTales by the Tree \u2014 Three-Agent Final Audit,\u201d dated December 23, 2026, with three verdict panels: Muse PROVISIONAL ACCEPT, Codex FIXABLE both tales, and AGY FIXABLE do not lock as-is, the strictest of the three. Below them a cream consensus panel reads FIXABLE \u2014 no hard REJECT, names gibberish writing close-ups as the top risk, and lists the ranked regen/fix list, from the Tale Two credits scrim and letter crop down to optional snow-scene details. A footer line credits the workflow: Andrew directs and makes the final call; Muse reviews; Codex audits; AGY audits.",
        technicalBreakdown: "The Christmas movie loop now runs three deep: Muse reviews the sampled frames, then Codex and AGY audit the same assembly independently against strict criteria, and the verdicts are compared before Andrew decides anything. The value shows in what the stricter audits caught that the provisional accept did not \u2014 a three-hand letter close-up, t-shirts in the snow, a speckled house, credits laid over gibberish writing, and frame-filling pseudo-writing at several timestamps. Instead of averaging three opinions into a mushy maybe, the card keeps the disagreement visible and turns it into a ranked fix list ordered by viewer impact divided by effort, so the cheapest high-impact fixes (a credits scrim, a letter crop) come before any regeneration.",
        defensePlaybook: ["Audit card generated December 23, 2026 during the final three-agent review; Andrew approved it for the gallery the same day.", "Checked before publication: no phone numbers, email addresses, IP addresses, or credentials appear in the card \u2014 only verdicts, timestamps, and fix notes. The card\u2019s \u201cnot published\u201d line refers to the movie, which still awaits Andrew\u2019s premiere lock.", "EXIF stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the card shows only audit verdicts, timestamps, and fix notes \u2014 no private contact details or network addresses. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the Christmas movie project, set the review-then-audit workflow, holds the premiere lock, and approved this card for the gallery. Muse (Meta) gave the provisional accept, assembled the card, and authored the gallery and maintenance entries; Codex (OpenAI) audited both tales independently and returned FIXABLE; AGY (Antigravity, Google DeepMind) ran the strictest audit, returned FIXABLE \u2014 do not lock as-is \u2014 and caught defects the first review missed."
    },
{
        id: "dan-pc-rear-io",
        title: "The Right Port \u2014 Dan PC Rear I/O and the Integrated DisplayPort Mystery \u2014 December 22, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-22/dan-pc-rear-io.jpg",
        thumb: "images/gallery/additions-2026-12-22/dan-pc-rear-io-thumb.jpg",
        downloadFilename: "dan-pc-rear-io-2026-12-22.jpg",
        tags: ["Dan PC", "OptiPlex 9020", "GTX 1050", "HDMI", "DisplayPort", "gaming rig", "Fedora 45"],
        summary: "December 22, 2026, 7:59 PM: the back of Dan PC, the $70 OptiPlex 9020 that became the always-available gaming rig that evening \u2014 Heroic and Rocket League, Cemu streaming the Wii U library from ONETB, Folding@home pausing for games and resuming on quit. The photo documents the display mystery solved minutes earlier: the two DisplayPort sockets under the USB cluster are motherboard integrated graphics and gave no signal with the GTX 1050 installed, while the card\u2019s own HDMI output lit the monitor at 2560\u00d71440 immediately. Trio blocks and the cable run over them complete the homelab portrait.",
        sandboxObservation: "The rear of the OptiPlex tower: power supply and green status light up top, PS/2 and USB cluster with the two integrated DisplayPort sockets below it, serial and VGA ports, the GTX 1050 bracket lower down with the working HDMI cable, and a tangle of power, network, and braided cables running past colorful trio blocks in the foreground. Case serial and barcode labels are blurred in the published copy.",
        technicalBreakdown: "With a discrete GPU installed, the OptiPlex deprioritizes or disables its integrated graphics outputs, so a DisplayPort-to-HDMI adapter in a motherboard socket handshakes with nothing \u2014 Linux reported every output disconnected while the machine itself was healthy and serving. Moving the same proven cable to the GTX 1050\u2019s HDMI port brought the display up at 2560\u00d71440, which is the port that matters: Dan runs the dashboard, Jellyfin, Blood Pressure, and now games, with Folding@home filling the GPU gaps between them.",
        defensePlaybook: ["Photo taken by Andrew December 22, 2026 at 7:59 PM EST, sent the same evening with the gallery request.", "Case serial and barcode labels blurred before publication; EXIF, XMP, and ICC metadata stripped from the published copy and thumbnail; re-encoded as JPEG.", "Visible in frame: hardware, ports, and cables only \u2014 no IP addresses, credentials, or account details."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Serial and barcode labels blurred before publication and unreadable in the published image and thumbnail. No credentials, IP addresses, or personal details appear. EXIF stripped.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek built Dan PC into the gaming rig, diagnosed the display ports with Muse, took the photo, and called for it in the gallery. Muse (Meta) verified the GPU outputs from the machine, blurred the serial labels, stripped metadata, and authored the gallery and maintenance entries."
    },
{
        id: "scam-defense-dashboard-vram-lifecycle",
        title: "Proof of the Lifecycle \u2014 VRAM Load, Plateau, Unload, Folding Resumes \u2014 December 22, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-22/scam-defense-dashboard-vram-lifecycle.jpg",
        thumb: "images/gallery/additions-2026-12-22/scam-defense-dashboard-vram-lifecycle-thumb.jpg",
        downloadFilename: "scam-defense-dashboard-vram-lifecycle-2026-12-22.jpg",
        tags: ["Scam Defense Dashboard", "Dan PC", "VRAM graph", "Llama 3.2 3B", "GTX 1050", "Folding@home", "idle unload", "redacted"],
        summary: "December 22, 2026, 7:42 PM: the companion proof to the previous capture. Florence \u00b7 Flo has finished leaving her voicemail, the call is complete, and the desktop VRAM graph tells the whole lifecycle in one trace \u2014 flat idle, a clean plateau while the local Llama 3.2 3B persona model was loaded for the call, then back down to 104 of 2,048 MiB (5%) after the five-minute idle unload, with the GPU at 88% because Folding@home has already reclaimed it. Load on dial, plateau through the call, unload on timeout, folding fills the gap: exactly the always-available shape Andrew asked for, visible at a glance.",
        sandboxObservation: "Safari on the Mac showing the dashboard at its Dan PC tailnet address after the call: the VRAM card top-right reading 104 / 2,048 MiB at 5% with GPU at 88%, the trace showing idle, plateau, and drop back to idle; Florence \u00b7 Flo (US) with \u201cFlorence finished speaking; call completed,\u201d the voicemail transcript below, and the Case Carousel and Recycle Bin at the bottom. The private callback number, the persona street address in the transcript, and the case target number are covered by solid redaction bars before publication.",
        technicalBreakdown: "The dashboard runs always-available on Dan PC with no start or stop controls; the persona model loads on dial preflight, never on page view, and unloads after five idle minutes so Folding@home resumes on the 2 GB GTX 1050. Sixty minutes of server-side VRAM history at five-second sampling makes the full cycle \u2014 spike, plateau, drop, folding resume \u2014 readable in a single frame, which is why Andrew wanted this capture public despite the sensitive transcript: the important parts are redacted, the proof is not.",
        defensePlaybook: ["Screenshot taken by Andrew December 22, 2026 at 7:42 PM EST; published the same evening at his direction with redactions.", "Solid redaction bars cover the private callback number and persona street address in the voicemail transcript, plus the case target number; verified unreadable at pixel level in the published file.", "EXIF, XMP, and ICC metadata stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Redacted before publication: the private callback number, the persona street address, and the case target number are covered by solid bars and unreadable in the published image and thumbnail. No persona surname, credentials, or personal number appears. EXIF stripped.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the always-available migration and desktop VRAM graph, ran the call, took the screenshot, and called for it in the gallery with redactions. Muse (Meta) built the graph and idle-unload lifecycle, redacted the sensitive transcript details, stripped metadata, and authored the gallery and maintenance entries."
    },
{
        id: "scam-defense-dashboard-vram-graph",
        title: "The Model Loads When He Dials \u2014 Scam Defense Dashboard VRAM Graph on Dan PC \u2014 December 22, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-22/scam-defense-dashboard-vram-graph.jpg",
        thumb: "images/gallery/additions-2026-12-22/scam-defense-dashboard-vram-graph-thumb.jpg",
        downloadFilename: "scam-defense-dashboard-vram-graph-2026-12-22.jpg",
        tags: ["Scam Defense Dashboard", "Dan PC", "VRAM graph", "Llama 3.2 3B", "GTX 1050", "Folding@home", "always available"],
        summary: "December 22, 2026, 7:30 PM: the Scam Defense Dashboard on its new always-available home on Dan PC, mid-dial \u2014 Arthur \u00b7 Daniel calling the DISH WIRELESS pch case \u2014 with the new desktop VRAM graph top-right reading 1,878 of 2,048 MiB (92%) on the GTX 1050. The spike at the right edge of the trace is the whole point: the local Llama 3.2 3B persona model loads when Andrew dials, not when he merely opens the page, plateaus through the call, and unloads on the five-minute idle timeout so Folding@home takes the GPU back. On mobile the graph steps aside and the screen-on pill stays, because that toggle only matters there.",
        sandboxObservation: "Safari on the Mac showing the dashboard at its Dan PC tailnet address: PRIVATE / SUPERVISED header, the VRAM card top-right reading 1,878 / 2,048 MiB at 92% with the load spike at the trace\u2019s right edge, \u201cCall placed. Open Live transcript in the call panel,\u201d Arthur \u00b7 Daniel \u201cCalling remote party\u2026\u201d with Sound on, PIN/digits, Hang up, and Speak callback info controls, the empty Live transcript panel, and the Case Carousel and Recycle Bin below. The only phone number in frame is the scam-case target number in the header pill, which Andrew approved for publication; no private callback or personal number appears.",
        technicalBreakdown: "That evening the dashboard moved off the Mac \u2014 where a Terminal-window launcher had to stay open and a reboot killed it \u2014 to Dan PC as an always-available service with no start or stop controls. The persona model is local now: Llama 3.2 3B quantized on the 2 GB GTX 1050, loaded by dial preflight, with Folding@home pausing for the call and resuming after the idle unload \u2014 folding fills the gaps, never the main act. Andrew asked for the desktop graph in place of the mobile-only screen-on toggle so the lifecycle is visible at a glance: spike at dialing, plateau during the call, drop at timeout. Sixty minutes of server-side history at five-second sampling survives page reloads, and a login-time model load found during verification was removed so opening the page loads nothing.",
        defensePlaybook: ["Screenshot taken by Andrew December 22, 2026 at 7:30 PM EST, sent the same evening with the gallery request.", "Checked before publication: the only number visible is the scam-case target, approved by Andrew for the gallery; no private callback number, personal number, or persona surname appears anywhere in the frame.", "EXIF, XMP, and ICC metadata stripped from the published copy and thumbnail; re-encoded as JPEG."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the approved scam-case target number is visible \u2014 no private callback number, personal number, persona surname, credentials, or network addresses beyond the tailnet hostname in the address bar. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the always-available migration and the desktop VRAM graph, placed the call, took the screenshot, and called for it in the gallery. Muse (Meta) migrated the dashboard to Dan PC, built the graph and idle-unload lifecycle, stripped metadata, and authored the gallery and maintenance entries."
    },
{
        id: "codex-pickup15-wreath-audit",
        title: "Two Agents, One Wreath \u2014 The Pickup15 Audit Card \u2014 December 22, 2026",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-22/codex-pickup15-wreath-audit.jpg",
        thumb: "images/gallery/additions-2026-12-22/codex-pickup15-wreath-audit-thumb.jpg",
        downloadFilename: "codex-pickup15-wreath-audit-2026-12-22.jpg",
        tags: ["Tales by the Tree", "Christmas movie", "Codex audit", "Muse review", "iterative development", "AI video"],
        summary: "December 22, 2026: the audit card for Pickup15 of Tales by the Tree, Andrew\u2019s AI Christmas movie \u2014 three candidate wreath-hanging takes graded in the open. Muse called P15A an ACCEPT; Codex, auditing independently, called it FIXABLE and caught the late release and short final hold. Both agents agreed P15B was fixable and P15C was a reject. The disagreement is the point: one agent reviews, a second agent grades the review, and nothing gets promoted without Andrew. He later promoted P15A over the earlier P13B after seeing both verdicts.",
        sandboxObservation: "A dark audit card titled Pickup15 wreath audit, listing P15A as Muse ACCEPT / Codex FIXABLE with timing notes, P15B as FIXABLE by both, and P15C as REJECT by both, with a small final-frame still of the wreath hanging on the blue door. A footer line reads: Nothing promoted without Andrew. Sampled frames only.",
        technicalBreakdown: "The Christmas movie workflow is deliberately iterative: Muse reviews a generated take frame by frame, Codex audits the same take independently against strict criteria, and the two verdicts are compared before Andrew decides. In Pickup15 the split verdict on P15A \u2014 best take yet, but the wreath releases after the midpoint and the continuous arms-down hold is only about half a second \u2014 is exactly the kind of catch a single reviewer waves through. Keeping the disagreement visible, instead of averaging it away, is what makes the loop trustworthy.",
        defensePlaybook: ["Audit card generated December 22, 2026 during the Pickup15 review; Andrew asked for it in the gallery the same afternoon.", "Checked before publication: no phone numbers, email addresses, IP addresses, or credentials appear in the card \u2014 only take names, timing notes, and a film still.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the card shows only audit verdicts, timing notes, and a film still \u2014 no private contact details or network addresses. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the Christmas movie project, set the review-then-audit workflow, made the final promotion call, and asked for this card in the gallery. Muse (Meta) reviewed the takes and authored the gallery and maintenance entries; Codex (OpenAI) audited the takes independently and supplied the stricter verdicts."
    },
{
        id: "porch-camera-sms-login-first-signin",
        title: "Hi Andrew \u2014 The Porch Camera Page\u2019s First Live Sign-In \u2014 December 21, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-21/porch-camera-sms-login-first-signin.jpg",
        thumb: "images/gallery/additions-2026-12-21/porch-camera-sms-login-first-signin-thumb.jpg",
        downloadFilename: "porch-camera-sms-login-first-signin-2026-12-21.jpg",
        tags: ["Porch Camera", "SMS login", "Twilio", "NUC", "allowlist", "no subscription"],
        summary: "December 21, 2026, 7:20 PM: the Porch Camera page greeting Andrew by name after its first live sign-in \u2014 an allowlisted phone number, a six-digit code texted through the existing Twilio setup, and a 30-day session, with the live-feed placeholder standing in until the camera arrives. The project exists because a subscription doorbell was not the answer: a cheap plug-in Wi-Fi pan/tilt camera will stream locally to the NUC, and family members will reach the feed from a bookmarked page with an SMS code instead of a vendor app, a VPN install, or a monthly fee.",
        sandboxObservation: "A phone screenshot cropped to the Porch Camera card: the title, a \u201cHi Andrew.\u201d greeting, a dashed placeholder reading \u201cLive feed coming soon \u2014 camera not installed yet,\u201d and a Sign out link on the dark page. The notification banner, login code, and phone chrome from the original screenshot are cropped out of the published copy.",
        technicalBreakdown: "The sign-in flow is deliberately small: only allowlisted family numbers can request a code, and numbers not on the list receive the same generic response with no text sent, which closes off code-request abuse before it starts. Codes expire in ten minutes, allow five attempts, and are stored hashed; a successful sign-in sets a 30-day secure session cookie so checking the porch does not mean texting a code every time. The camera itself will stay on the home network with its internet access blocked, streaming over RTSP to the NUC, which serves the feed only after sign-in \u2014 the camera is a sensor, and the brains live in the house.",
        defensePlaybook: ["Screenshot taken by Andrew December 21, 2026 at 7:20 PM on his phone, cropped to the Porch Camera card before publication.", "The login code, notification banner, and phone status bar visible in the original screenshot are cropped out; no codes, phone numbers, or network addresses appear in the published copy.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the published crop shows only the signed-in page card \u2014 no login codes, phone numbers, IP addresses, or credentials. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek set the requirements \u2014 no subscription, no vendor app, no VPN install for family \u2014 chose the camera, ordered it, and performed and photographed the first live sign-in. Muse (Meta) designed the SMS-login page, built and deployed the prototype on the NUC, and authored the gallery and maintenance entries."
    },
{
        id: "zoom-workplace-remove-readd",
        title: "Remove, Re-Add, Signed In \u2014 Zoom Workplace After the TPM Tantrum \u2014 December 21, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-21/zoom-workplace-remove-readd.jpg",
        thumb: "images/gallery/additions-2026-12-21/zoom-workplace-remove-readd-thumb.jpg",
        downloadFilename: "zoom-workplace-remove-readd-2026-12-21.jpg",
        tags: ["Zoom Workplace", "FREEHPGAMER", "TPM", "DPAPI", "Microsoft account", "ONEFIVE", "ONETB"],
        summary: "December 21, 2026, 11:47 AM: Zoom Workplace open and signed in on Andrew\u2019s Mac after the morning\u2019s account remove-and-re-add and Microsoft account password sign-in \u2014 the victory screenshot for the FREEHPGAMER TPM saga. Inside the chat sits Andrew\u2019s own This PC capture from the Windows PC: ONEFIVE mapped as B: and ONETB newly mapped as O:, both showing real free space instead of the red X and \u201cuser name or password is incorrect\u201d error from an hour earlier. IP addresses and the email address in the embedded capture are blurred in the published copy.",
        sandboxObservation: "The Zoom Workplace window on macOS, Chat selected, showing an image Andrew sent at 11:47 AM. The embedded Windows This PC screenshot lists the local drives plus two network locations with capacity bars and free space \u2014 the B: and O: mappings alive again. Address and email details inside the embedded capture are blurred; Andrew\u2019s name and profile photo remain, as on the rest of the site.",
        technicalBreakdown: "After FREEHPGAMER restarted for an HP Support Assistant update, Teams threw a \u201cDevice TPM problem\u201d error and the B: ONEFIVE mapping refused with a credential error. The TPM itself was healthy; the real culprit was Windows\u2019 DPAPI master key not unlocking, so WAM could not decrypt its token cache and no Samba credential could be stored. The fix sequence: sign in with the actual account password instead of PIN/Hello, remove and re-add the account, sign back in \u2014 after which Zoom Workplace opened signed in and both network drives mapped persistently, ONEFIVE on B: and ONETB on its new O: letter.",
        defensePlaybook: ["Screenshot captured December 21, 2026 at 11:48 AM from Andrew\u2019s Mac at his request, cropped to the Zoom Workplace window.", "IP addresses and the email address inside the embedded This PC capture blurred before publication; EXIF stripped from the published copy and thumbnail.", "Visible in frame: Andrew\u2019s name, profile photo, drive letters, and free-space figures only \u2014 no passwords or account credentials."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: IP addresses and the email address are blurred and unreadable, and no passwords or credentials are visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek performed the account remove-and-re-add and Microsoft account password sign-in, mapped the drives, sent the This PC capture, and called for the gallery image and maintenance log. Muse (Meta) diagnosed the DPAPI root cause, captured and scrubbed the screenshot, and authored the gallery and maintenance entries."
    },
{
        id: "yoga-ssh-key-copy",
        title: "Boom \u2014 The Yoga Gets Its SSH Key \u2014 December 20, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-20/yoga-ssh-key-copy.jpg",
        thumb: "images/gallery/additions-2026-12-20/yoga-ssh-key-copy-thumb.jpg",
        downloadFilename: "yoga-ssh-key-copy-2026-12-20.jpg",
        tags: ["Lenovo Yoga 2", "SSH", "authorized_keys", "Dan PC", "Fedora 45", "Linux fleet"],
        summary: "December 20, 2026, 7:43 PM: from Dan PC\u2019s fresh Fedora terminal, Andrew copied the NUC\u2019s SSH public key into the Lenovo Yoga 2\u2019s authorized_keys \u2014 the one fleet box nobody could reach remotely, which is why its CPU sat as dashes on the iPad dashboard. Host-key prompt accepted, password entered, clean prompt returned: \u201cLmk if you can see the yoga! It worked.\u201d IP addresses and the host key fingerprint are blurred in the published copy.",
        sandboxObservation: "A Fedora terminal close-up: an earlier password attempt denied and retried, then the mkdir and ssh key-copy command aimed at the Yoga, the host authenticity prompt with its ED25519 fingerprint, the permanently-added warning, the password prompt, and a clean avanek@fedora prompt underneath. Every IP address and the fingerprint are blurred; the desk and Esc key sit below the monitor.",
        technicalBreakdown: "The Yoga 2 was alive on the LAN and tailnet but authorized no SSH key, so its old Home Net Clock reporter could never be updated and its CPU showed as dashes while every other fleet box reported. The fix is one command run from a machine Andrew controls: create ~/.ssh on the Yoga and append the NUC\u2019s public key to authorized_keys, authenticating once with the Yoga password. Andrew ran the same command that had just authorized the NUC key on Dan PC itself, this time targeting the Yoga \u2014 after which the reporter can be installed remotely and the last dash on the dashboard becomes a real number.",
        defensePlaybook: ["Photo taken by Andrew December 20, 2026 at 7:43 PM, sent the same evening with the gallery request and the scrub instruction.", "All IP addresses and the SSH host key fingerprint blurred before publication; EXIF stripped from the published copy and thumbnail.", "Visible in frame: generic SSH prompts and the local username/hostname only \u2014 no passwords, keys, or account details."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: every IP address and the host key fingerprint are blurred and unreadable, and no passwords, private keys, or account details are visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek ran the key-copy command from Dan PC, took the photo, and called for the gallery addition with IPs scrubbed. Muse (Meta) supplied the command, blurred the addresses and fingerprint, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "dan-pc-tailscale-dnf-install",
        title: "sudo dnf install tailscale \u2014 Dan PC Joins the Fleet \u2014 December 20, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-20/dan-pc-tailscale-dnf-install.jpg",
        thumb: "images/gallery/additions-2026-12-20/dan-pc-tailscale-dnf-install-thumb.jpg",
        downloadFilename: "dan-pc-tailscale-dnf-install-2026-12-20.jpg",
        tags: ["Dan PC", "OptiPlex 9020", "Fedora 45", "Tailscale", "dnf", "Linux fleet"],
        summary: "December 20, 2026, 7:34 PM: minutes after Fedora 45 landed on Dan PC\u2019s new SSD, Andrew added the Tailscale stable repo and ran sudo dnf install tailscale \u2014 the terminal shows the repo key import, tailscale 1.106.6 installing, and a second dnf run confirming it is already installed. The $70 OptiPlex officially joins the tailnet fleet it will serve with Jellyfin, the AI file indexer, and folding.",
        sandboxObservation: "A Fedora terminal filling the monitor: dnf loading the Tailscale stable, RPM Fusion, Chrome, and Fedora 45 repositories, importing the Tailscale package-signing key, installing tailscale 1.106.6 for x86_64, then a repeat sudo dnf install tailscale reporting the package is already installed. The RGB keyboard sits below the screen and the iPad dashboard glows at the left edge.",
        technicalBreakdown: "Tailscale is not in Fedora\u2019s default repositories, so joining the fleet takes three steps: add the Tailscale stable repo file with dnf config-manager, sudo dnf install tailscale, then enable tailscaled and authenticate with tailscale up. Andrew asked whether Fedora was DNF, got the repo-first version of the command, and ran it himself the same evening Dan PC graduated from a Slax USB to Fedora 45 on its own 500 GB SSD \u2014 the prerequisite for remotely managing its Jellyfin, AI indexer, and folding workloads.",
        defensePlaybook: ["Photo taken by Andrew December 20, 2026 at 7:34 PM, sent the same evening with the gallery request.", "EXIF stripped from the published copy and thumbnail.", "Visible in frame: public repository URLs, package versions, and the local username/hostname prompt only \u2014 no IP addresses, passwords, keys, or account details."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, addresses, keys, or account details are visible \u2014 only public Tailscale repository URLs and package metadata. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek installed Fedora and Tailscale on Dan PC, took the photo, and called for it to join the gallery. Muse (Meta) supplied the Fedora repo-first install commands, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "dan-pc-fedora-install-review",
        title: "Review and Install \u2014 Fedora 45 Meets the New SSD \u2014 December 20, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-20/dan-pc-fedora-install-review.jpg",
        thumb: "images/gallery/additions-2026-12-20/dan-pc-fedora-install-review-thumb.jpg",
        downloadFilename: "dan-pc-fedora-install-review-2026-12-20.jpg",
        tags: ["Dan PC", "OptiPlex 9020", "Fedora 45", "SSD install", "btrfs", "Linux fleet"],
        summary: "December 20, 2026, 7:17 PM: the Fedora Linux 45 (Workstation Edition) installer at Review and install on Dan PC \u2014 use entire disk, the new 500 GB PNY SATA SSD as sda, a 1.05 MB biosboot partition, 2.15 GB ext4 /boot, and the rest as btrfs subvolumes for / and /home. One click from Erase data and install: the moment the $70 OptiPlex stopped being a USB-boot experiment and became a real internal-drive machine. The drive serial visible in the original photo is blurred in the published copy.",
        sandboxObservation: "The Fedora 45 installer Review and install screen: operating system, English (United States), hostname transient via DHCP, use entire disk on the 500 GB PNY SSD with biosboot, ext4 /boot, and btrfs subvolumes for root and home, and the blue Erase data and install button at the bottom. The drive serial on the storage line is blurred.",
        technicalBreakdown: "Dan PC \u2014 the Dell OptiPlex 9020 bought for $70 on December 18, 2026 \u2014 had no internal drive and ran Jellyfin off a Slax USB, which meant reboots needed babysitting. On December 20 Andrew installed the 500 GB PNY CS900 SSD (RAM checked as 4+4+2+2 DDR3, one stick reseated after Dell\u2019s flashing orange power light), booted the Fedora installer USB for its last hurrah, and reached this review screen: whole-disk install, biosboot plus ext4 /boot plus btrfs subvolumes for / and /home. After this install the USB goes bye bye and Dan PC boots from its own SSD like a proper fleet box.",
        defensePlaybook: ["Photo taken by Andrew December 20, 2026 at 7:17 PM, sent the same evening with the gallery request.", "Drive serial blurred before publication; EXIF stripped from the published copy and thumbnail.", "Visible in frame: installer options and partition layout only \u2014 no IP addresses, passwords, or account details."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the SSD serial number on the storage line is blurred, and no passwords, addresses, keys, or account details are visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek acquired and installed the SSD, reseated the RAM, ran the Fedora install, took the photo, and called for it to join the gallery. Muse (Meta) blurred the drive serial, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "dan-pc-fedora-usb-last-hurrah-logo",
        title: "The USB\u2019s Last Hurrah \u2014 Fedora Boots on Dan PC\u2019s New SSD \u2014 December 20, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-20/dan-pc-fedora-usb-last-hurrah-logo.jpg",
        thumb: "images/gallery/additions-2026-12-20/dan-pc-fedora-usb-last-hurrah-logo-thumb.jpg",
        downloadFilename: "dan-pc-fedora-usb-last-hurrah-logo-2026-12-20.jpg",
        tags: ["Dan PC", "OptiPlex 9020", "Fedora", "SSD install", "USB installer", "Linux fleet"],
        summary: "December 20, 2026, 7:15 PM: the Fedora logo on Dan PC\u2019s monitor, RGB keyboard glowing below \u2014 the installer USB booting for what Andrew called its last hurrah. That evening he installed the new 500 GB PNY CS900 SSD in the $70 OptiPlex 9020, survived the flashing-orange-light scare (one RAM stick not seated all the way), and booted the Fedora USB to install onto real internal storage at last. After this install, in Andrew\u2019s words, the USB is going bye bye \u2014 no more living off a thumb drive, no more reboot-only-when-home rule for this box.",
        sandboxObservation: "A dark monitor showing the white Fedora wordmark and logo near the bottom center with a small spinner above it, an HP logo on the bezel, and a full-size RGB-backlit keyboard in rainbow colors on the wooden desk below. Cables are coiled under the monitor stand.",
        technicalBreakdown: "Dan PC \u2014 the Dell OptiPlex 9020 Andrew bought for $70 on December 18, 2026 (i7-4770, 12 GB RAM as 4+4+2+2 DDR3, GTX 1050) \u2014 ran Jellyfin off a Slax USB because it had no drive, which made every reboot a babysat event. On December 20 the SSD arrived: Muse powered the box down remotely, Andrew opened it, checked the RAM (his spare 8 GB stick turned out to be DDR4, so 12 GB stays), plugged in SATA power (P6) and borrowed a SATA data cable, then hit Dell\u2019s flashing amber power light \u2014 one RAM stick not fully seated. Reseated, it came alive, and the Fedora installer USB booted to this logo to put a real OS on the new SSD, retiring the USB-boot era for this machine.",
        defensePlaybook: ["Photo taken by Andrew December 20, 2026 at 7:15 PM, sent the same evening with the gallery request.", "EXIF stripped from the published copy and thumbnail.", "Visible in frame: monitor, keyboard, and boot screen only \u2014 no IP addresses, passwords, serial numbers, or account details."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the monitor, RGB keyboard, and Fedora boot screen are visible \u2014 no passwords, addresses, keys, serials, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek acquired and installed the SSD, reseated the RAM, ran the Fedora USB install, took the photos, and called for them to join the gallery. Muse (Meta) powered the OptiPlex down for the install, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "dan-pc-fedora-usb-last-hurrah-boot",
        title: "It\u2019s Alive \u2014 First Boot Screen After the SSD Install \u2014 December 20, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-20/dan-pc-fedora-usb-last-hurrah-boot.jpg",
        thumb: "images/gallery/additions-2026-12-20/dan-pc-fedora-usb-last-hurrah-boot-thumb.jpg",
        downloadFilename: "dan-pc-fedora-usb-last-hurrah-boot-2026-12-20.jpg",
        tags: ["Dan PC", "OptiPlex 9020", "Fedora", "SSD install", "first boot", "Linux fleet"],
        summary: "December 20, 2026, 7:15 PM: the first dark-blue boot screen on Dan PC after the SSD install, a small cursor in the corner and the RGB keyboard lit below. Minutes earlier the OptiPlex had greeted Andrew with Dell\u2019s flashing orange power light; the culprit was one RAM stick not seated all the way. Reseated, powered on \u2014 it\u2019s alive \u2014 and the Fedora USB got its last hurrah installing onto the new internal SSD.",
        sandboxObservation: "A monitor filled with a dark blue boot screen and a small light cursor in the upper-left corner, beside a white wall, with the corner of an RGB-backlit keyboard glowing on the wooden desk below.",
        technicalBreakdown: "The sequence that evening: SSD acquired, Dan PC powered off remotely for the install, RAM identified as 4+4+2+2 DDR3 (the spare 8 GB stick was DDR4 and could not be used), SATA power and data connected, then the flashing amber light. Dell\u2019s flashing orange power LED means a power or hardware fault; here it was simply a RAM stick not clicked home. Once reseated, the machine POSTed to this screen and booted the Fedora installer USB \u2014 the last job that USB would do for Dan PC before the OS moved onto the internal 500 GB SSD for good.",
        defensePlaybook: ["Photo taken by Andrew December 20, 2026 at 7:15 PM, sent the same evening with the gallery request.", "EXIF stripped from the published copy and thumbnail.", "Visible in frame: monitor, keyboard, and boot screen only \u2014 no IP addresses, passwords, serial numbers, or account details."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the monitor, RGB keyboard, and Fedora boot screen are visible \u2014 no passwords, addresses, keys, serials, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek acquired and installed the SSD, reseated the RAM, ran the Fedora USB install, took the photos, and called for them to join the gallery. Muse (Meta) powered the OptiPlex down for the install, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "ipad-home-net-clock",
        title: "The iPad on the Wall \u2014 Home Net Clock Network + CPU Dashboard \u2014 December 20, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-20/ipad-home-net-clock.jpg",
        thumb: "images/gallery/additions-2026-12-20/ipad-home-net-clock-thumb.jpg",
        downloadFilename: "ipad-home-net-clock-2026-12-20.jpg",
        tags: ["Home Net Clock", "iPad", "GLPI", "network graph", "CPU graph", "fleet dashboard", "NUC"],
        summary: "December 20, 2026, 6:42 PM: Andrew photographed the old iPad running the redesigned Home Net Clock \u2014 analog clock and color-coded device list on the left, the scrolling network graph with download, upload, and the purple total-bandwidth line upper-right, per-device CPU lines below it, and the new lifetime totals strip along the bottom (334.01 MB of traffic and an estimated 22.329 trillion CPU cycles counted in its first 23.4 minutes). His verdict on seeing it in person was \u201coof\u201d plus a fix list \u2014 two-column names without the Andrew\u2019s prefix, no total CPU line, far more distinct colors, dynamic graph units, no Wi-Fi Help button, and an always-dark menu-bar clock \u2014 and then: a gallery image too. The before picture, honestly labeled.",
        sandboxObservation: "An iPad in a dark case propped on a surface, showing the Home Net Clock dashboard at 6:42:38 PM on Sunday, December 20, 2026. Left: analog clock face, digital time and date, a Wi-Fi Help button, and the device list \u2014 ByteSpeed NUC at 25% CPU, HP 15 pinned at 100%, 2011 MacBook Pro, HP Fury G8 at 12%, Dell Inspiron 3668, M1 MacBook Air at 59%, Lenovo Yoga 2, and Dell OptiPlex 9020, each with its color dot. Right: the network throughput graph (last 90 seconds, scrolling) with download, upload, and total lines, and below it the CPU usage graph with the thick total line at 49.1% fleet average over the thin per-device lines. Along the bottom, the lifetime strip: 334.01 MB traffic, 23.4 minutes monitored, 1.37 hours of CPU device-time, an estimated 22.329 trillion cycles.",
        technicalBreakdown: "Home Net Clock v1.2.0 (a4bfcde) rebuilt the iPad GLPI display that day: clock top-left with the device list below it, network graph upper-right at two-thirds width with the purple total-throughput line Andrew asked for, a CPU graph below it with per-device lines color-matched to the list, whole-graph scrolling on real timestamps, and 2-second updates end to end. v1.3.0 (d33d8f9) added the persistent lifetime totals \u2014 traffic, time monitored, CPU device-time, estimated cycles, GHz monitored \u2014 published to this site nightly at 3 AM. This photo is the first in-person look, and it immediately produced the next iteration: names in two columns, total CPU line removed, vastly more distinct colors, dynamic units, Wi-Fi Help gone, clock moved down, menu-bar clock always dark-backed for readability. Iterative development, photographed mid-loop.",
        defensePlaybook: ["Photo taken by Andrew December 20, 2026 at 6:42 PM, sent the same evening with the fix list and the gallery request.", "EXIF stripped from the published copy and thumbnail.", "Visible in frame: device names, CPU percentages, and lifetime totals only \u2014 no IP addresses, passwords, or account details."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only device names, live CPU percentages, graph lines, and lifetime totals are visible \u2014 no passwords, addresses, keys, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek designed the dashboard layout, photographed the iPad in person, wrote the fix list from what he saw, and called for this photo to join the gallery. Muse (Meta) built Home Net Clock v1.2.0 and v1.3.0 on the NUC, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "codex-pickup11-audit",
        title: "0 ACCEPT \u00b7 8 FIXABLE \u00b7 2 REJECT \u2014 Codex Audits the Christmas Movie Pickup11 \u2014 December 20, 2026",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-20/codex-pickup11-audit.jpg",
        thumb: "images/gallery/additions-2026-12-20/codex-pickup11-audit-thumb.jpg",
        downloadFilename: "codex-pickup11-audit-2026-12-20.jpg",
        tags: ["Codex", "Muse", "Christmas movie", "Tales by the Tree", "AI video", "visual QC", "Pickup11", "iterative development"],
        summary: "December 20, 2026: the iterative loop, documented. Andrew spots what looks unnatural, Muse re-renders the Tales by the Tree pickup batch on FREEHPGAMER, Codex independently audits every clip and still, and the fix list drives the next regeneration. Pickup11 was real progress \u2014 the book finally borderless and closed, the wreath P11B lift-release-hold the best yet \u2014 but Codex still graded 0 ACCEPT, 8 FIXABLE, 2 REJECT and recommended no as-is promotion. Andrew asked for this verdict screenshot in the gallery too, right beside Pickup7\u2019s: collaborative development, receipts included.",
        sandboxObservation: "Terminal on Andrew\u2019s Mac showing Codex\u2019s compact Pickup11 verdict: wreath P11 and P11B fixable, book P11 fixable with the border gone but page slab splitting, book P11B rejected for opening with pseudo-text, the XL9.2 still rejected as a gold torus wreath, and the remaining stills fixable. Below, Muse corrections and fix orders: rigid cloth book first, clean P11B wreath and hook preserving the hold, then seamless jars, grounded cards, and coherent room light. Best bases: book P11 plus wreath P11B.",
        technicalBreakdown: "Pickup11 applied the Pickup10 orders with repaired plates and lower guide strength: the book cover was repainted borderless cloth, the door disk removed, a small brass hook painted in, and the wreath recolored evergreen. That fixed the frame-like inset Andrew had flagged since Pickup8 and produced the strongest book and wreath motion yet, but the cover still reads flat black rather than woven cloth, ribbon tails and an unproven hook remain, and the stills keep cartoon seams. Two AIs, one quality gate: Muse renders and reviews, Codex audits independently and corrects Muse where the frames disagree, Andrew directs and decides promotion \u2014 nothing promotes without his review.",
        defensePlaybook: ["Screenshot taken December 20, 2026, from the Codex audit session on Andrew\u2019s Mac.", "Sampled-frame QC, not continuous playback \u2014 Codex said so itself.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the Codex audit verdict, asset names, and fix orders are visible \u2014 no passwords, addresses, keys, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the iterative loop, flagged the unnatural frame-like book, authorized each regeneration, and called for this screenshot to join the gallery. Muse (Meta) rendered Pickup11 on FREEHPGAMER, reviewed it, ran the Codex audit handoff, captured the screenshot, stripped EXIF, and authored the gallery and maintenance entries. Codex (OpenAI) performed the independent visual audit and wrote the verdict."
    },
{
        id: "codex-pickup7-audit-zero-accept",
        title: "0 ACCEPT \u00b7 4 FIXABLE \u00b7 6 REJECT \u2014 Codex Audits the Christmas Movie Pickup7 \u2014 December 19, 2026",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-19/codex-pickup7-audit-zero-accept.jpg",
        thumb: "images/gallery/additions-2026-12-19/codex-pickup7-audit-zero-accept-thumb.jpg",
        downloadFilename: "codex-pickup7-audit-zero-accept-2026-12-19.jpg",
        tags: ["Codex", "Muse", "Christmas movie", "Tales by the Tree", "AI video", "visual QC", "Pickup7"],
        summary: "December 19, 2026, 8:04 PM: taking orders from another AI, honestly. Muse re-rendered the Christmas movie Pickup7 batch on FREEHPGAMER, then Andrew had Codex audit all four clips and six stills in VS Code. The verdict was not gentle \u2014 0 ACCEPT, 4 FIXABLE, 6 REJECT, and \u201cNothing is usable as-is for its intended shot.\u201d Andrew took one look and said this should be a gallery image, so here it is: the two-AI quality gate, working exactly as intended by rejecting everything.",
        sandboxObservation: "VS Code on Andrew\u2019s Mac showing Codex\u2019s sampled-frame audit table: wreath P7 rejected, wreath P7B fixable, both book clips rejected, the layout stills rejected or fixable, and both candle stills fixable. Codex broadly agrees with Muse, corrects the candle count to five jars and four visible flames, and lists four top fix orders led by locking character, door, hardware, book, and candle-count references.",
        technicalBreakdown: "The Pickup7 prompts targeted every earlier audit item \u2014 porch fill light, continuous wreath hook attachment, a rigid closed book, one door and knob, exactly three one-wick candles, blank cards \u2014 but the video and stills models ignored several constraints: the book still morphs open, doors multiply, and pseudo-text survives. Codex independently reached the same conclusion Muse did, which is the useful part: two different AIs agreeing that blind text rerolls have hit their limit, and the next iteration needs reference-locked or image-conditioned generation, or compositing, instead of another roll of the dice.",
        defensePlaybook: ["Screenshot taken December 19, 2026, from the Codex audit in VS Code on Andrew\u2019s Mac.", "Sampled-frame QC, not continuous playback \u2014 Codex said so itself.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the Codex audit verdict, asset filenames, and fix orders are visible \u2014 no passwords, addresses, keys, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the cross-AI audit, relayed Codex\u2019s findings back to Muse, and called for this screenshot to join the gallery. Muse (Meta) rendered Pickup7 on FREEHPGAMER, kicked off the Codex audit in VS Code, captured the screenshot, stripped EXIF, and authored the gallery and maintenance entries. Codex (OpenAI) performed the independent visual audit and wrote the verdict."
    },
{
        id: "pxe-alpine-inspiron-login-welcome",
        title: "Welcome to Alpine Linux 3.25 \u2014 The Inspiron 3668 PXE-Boots to a Login \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/pxe-alpine-inspiron-login-welcome.jpg",
        thumb: "images/gallery/additions-2026-12-18/pxe-alpine-inspiron-login-welcome-thumb.jpg",
        downloadFilename: "pxe-alpine-inspiron-login-welcome-2026-12-18.jpg",
        tags: ["PXE", "iPXE", "Alpine Linux", "Inspiron 3668", "NUC", "network boot", "login"],
        summary: "December 18, 2026, 8:22 PM: it boots. After the PXE-E78, PXE-E53, and Nothing to boot rounds earlier in the evening, the Inspiron 3668 pulled Alpine Linux 3.25 over the network from the NUC and landed at a real login prompt \u2014 inspiron-3668 login, kernel 7.3.9-0-lts on x86_64. Docker, sshd, and tailscale all started on the way up. Like a library book delivered straight to the reader: the operating system lives on the NUC, and the 3668 just opens it.",
        sandboxObservation: "The Inspiron monitor shows OpenRC finishing startup \u2014 hostname set to inspiron-3668, networking up, Docker daemon, sshd, and tailscale started \u2014 then Welcome to Alpine Linux 3.25, Kernel 7.3.9-0-lts on x86_64, and the inspiron-3668 login prompt. IP addresses are redacted. An RGB keyboard and mouse sit on the wooden stand below.",
        technicalBreakdown: "The NUC serves the boot over dnsmasq proxy-DHCP plus TFTP/HTTP and iPXE chainloading, so the router stays the only DHCP server. This frame is the end of the chain: kernel and initramfs fetched over the wire, Alpine userland mounted, OpenRC services \u2014 Docker, sshd, tailscale \u2014 started, and a login prompt on tty1. No local install was needed to get a working Alpine system on the 3668.",
        defensePlaybook: ["Photo taken December 18, 2026, during the Inspiron 3668 PXE Alpine boot.", "All IP addresses, MAC addresses, and serial numbers blurred/redacted before publication.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: IP addresses, MAC addresses, serial numbers, and device labels are blurred/redacted; no passwords or account details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek ran the PXE boot tests and took the photos; Muse (Meta) built and debugged the NUC PXE server, blurred/redacted addresses and serials, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "pxe-alpine-inspiron-openrc-networking",
        title: "OpenRC Brings Up Networking on the PXE-Booted Inspiron \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/pxe-alpine-inspiron-openrc-networking.jpg",
        thumb: "images/gallery/additions-2026-12-18/pxe-alpine-inspiron-openrc-networking-thumb.jpg",
        downloadFilename: "pxe-alpine-inspiron-openrc-networking-2026-12-18.jpg",
        tags: ["PXE", "Alpine Linux", "OpenRC", "Inspiron 3668", "DHCP", "Docker"],
        summary: "December 18, 2026, 8:22 PM: seconds before the login prompt, Alpine\u2019s OpenRC init is walking its checklist on the PXE-booted Inspiron 3668 \u2014 filesystems mounted, hostname set to inspiron-3668, networking starting, a DHCP lease obtained, Docker daemon coming up, and ssh-keygen generating fresh host keys. A few modprobe warnings about a missing /lib/modules directory scroll by at the top; they did not stop the boot.",
        sandboxObservation: "The monitor shows OpenRC service lines each ending in [ ok ]: system clock, security/debug/trace filesystems, local filesystems, hostname inspiron-3668, networking, then DHCP lease lines with addresses redacted, Docker log setup, and ssh-keygen generating new host keys. Framed photos and shelf gear sit above the monitor; RGB keyboard below.",
        technicalBreakdown: "This is Alpine userland running from the network-delivered image: OpenRC mounts the pseudo-filesystems, sets the hostname from /etc/hostname, brings up lo and eth0, and udhcpc takes a lease so the box is reachable for Docker, sshd, and tailscale. The modprobe /lib/modules warnings are a known rough edge of the netboot image to clean up, but every service that mattered reported [ ok ].",
        defensePlaybook: ["Photo taken December 18, 2026, during the Inspiron 3668 PXE Alpine boot.", "All IP addresses, MAC addresses, and serial numbers blurred/redacted before publication.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: IP addresses, MAC addresses, serial numbers, and device labels are blurred/redacted; no passwords or account details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek ran the PXE boot tests and took the photos; Muse (Meta) built and debugged the NUC PXE server, blurred/redacted addresses and serials, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "pxe-alpine-inspiron-kernel-dhcp",
        title: "Mounting Boot Media: ok \u2014 The Alpine Kernel Asks DHCP for an Address \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/pxe-alpine-inspiron-kernel-dhcp.jpg",
        thumb: "images/gallery/additions-2026-12-18/pxe-alpine-inspiron-kernel-dhcp-thumb.jpg",
        downloadFilename: "pxe-alpine-inspiron-kernel-dhcp-2026-12-18.jpg",
        tags: ["PXE", "Alpine Linux", "kernel", "Inspiron 3668", "DHCP", "Realtek"],
        summary: "December 18, 2026, 8:21 PM: the first frame of the successful PXE boot. The Alpine kernel has enumerated USB devices, mounted the boot media (ok), brought the Realtek gigabit link up at 1Gbps/Full, and is broadcasting a DHCP discover to get its address \u2014 the moment the network-delivered system starts becoming a real computer again.",
        sandboxObservation: "The monitor shows kernel log lines: USB HID mouse receiver and card reader found (serial number redacted), Mounting boot media: ok, the Realtek r8169 PHY attached, Link is Up - 1Gbps/Full, then Obtaining IP via DHCP (eth0) and udhcpc broadcasting discover. RGB keyboard and mouse on the wooden stand below.",
        technicalBreakdown: "iPXE fetched the kernel and initramfs from the NUC; from here the initramfs mounts the boot media, loads the r8169 driver for the Inspiron\u2019s Realtek NIC, negotiates gigabit Ethernet, and runs udhcpc to obtain a lease before handing off to OpenRC. It is the network-boot equivalent of a computer finding its shoes \u2014 link first, address second, everything else after.",
        defensePlaybook: ["Photo taken December 18, 2026, during the Inspiron 3668 PXE Alpine boot.", "All IP addresses, MAC addresses, and serial numbers blurred/redacted before publication.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: IP addresses, MAC addresses, serial numbers, and device labels are blurred/redacted; no passwords or account details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek ran the PXE boot tests and took the photos; Muse (Meta) built and debugged the NUC PXE server, blurred/redacted addresses and serials, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "ipxe-inspiron-nothing-to-boot",
        title: "iPXE Loads on the Inspiron 3668 \u2014 Nothing to Boot, Yet \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/ipxe-inspiron-nothing-to-boot.jpg",
        thumb: "images/gallery/additions-2026-12-18/ipxe-inspiron-nothing-to-boot-thumb.jpg",
        downloadFilename: "ipxe-inspiron-nothing-to-boot-2026-12-18.jpg",
        tags: ["PXE", "iPXE", "Inspiron 3668", "NUC", "Alpine", "network boot"],
        summary: "December 18, 2026, evening: progress on the Inspiron 3668 PXE test. After PXE-E78 and PXE-E53 rounds, iPXE itself finally loaded over the network from the NUC \u2014 then reported Nothing to boot, so the chainload to the Alpine menu is the next fix. The OS lives on the NUC and runs on the 3668; this photo is the moment the library book reached the reader, even if the first page would not open yet.",
        sandboxObservation: "The Inspiron monitor shows iPXE initialising devices and the Open Source Network Boot Firmware banner, ending in Nothing to boot and No Boot Device Found. IP and MAC addresses are blurred. Below sit an RGB keyboard and mouse on a wooden stand.",
        technicalBreakdown: "The NUC runs dnsmasq proxy-DHCP plus TFTP and HTTP so the router stays the only DHCP server. Earlier attempts failed at boot-server discovery (PXE-E78) and missing boot filename (PXE-E53); a stale permanent ARP entry was also cleared. This boot proves the Realtek ROM can fetch and start iPXE \u2014 the remaining failure is iPXE finding the boot script, which is a server-side chainload fix.",
        defensePlaybook: ["Photo taken December 18, 2026, during the Inspiron PXE retry.", "All IP and MAC addresses blurred before publication.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: IP addresses, MAC addresses, and the shelf QR card are blurred; no passwords or account details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek ran the PXE boot tests and took the photo; Muse (Meta) built and debugged the NUC PXE server, blurred addresses, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "jellyfin-fire-tv-dan-pc-movie-night",
        title: "Movie Night on Dan PC \u2014 Jellyfin for Fire TV Installing \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/jellyfin-fire-tv-dan-pc-movie-night.jpg",
        thumb: "images/gallery/additions-2026-12-18/jellyfin-fire-tv-dan-pc-movie-night-thumb.jpg",
        downloadFilename: "jellyfin-fire-tv-dan-pc-movie-night-2026-12-18.jpg",
        tags: ["Jellyfin", "Fire TV", "Dan PC", "OptiPlex 9020", "movie night", "ONETB"],
        summary: "December 18, 2026, evening: Jellyfin for Fire TV installing on the living-room TV, hours after Dan PC booted into BIOS for the first time. The $70 OptiPlex is now the family movie server \u2014 Jellyfin scanned the flat 92-movie collection on ONETB, Tenet was copied over and imported as movie 93 for Andrew\u2019s dad, and the Fire Stick app is the remote-friendly front door.",
        sandboxObservation: "The LG TV in the wooden entertainment center shows the Amazon Appstore page for Jellyfin for Fire TV, Processing\u2026 under the download icon. Below the TV sit a soundbar, a GameCube-style controller, cables, and a Hitster box on the side shelf.",
        technicalBreakdown: "Dan PC\u2019s first day went BIOS boot in the morning, Slax and Tailscale by midday, a persistence scare in the evening, and family movie server by night. Jellyfin 12.4 runs on the OptiPlex with the ONETB movie collection mounted read-only; the wizard added the Movies library, all 92 films imported, and Tenet joined as number 93 after a hash-verified copy. The Fire TV app connects over the home network, so Dad gets a proper TV interface instead of a browser tab.",
        defensePlaybook: ["Photo taken December 18, 2026, while Jellyfin for Fire TV was installing.", "Server: Dan PC (OptiPlex 9020) running Jellyfin, movies read-only from ONETB.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the public Jellyfin app-store page, TV, controller, and shelves are visible \u2014 no passwords, addresses, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek set up the Fire TV app and took the photo; Muse (Meta) restored Dan PC persistence, verified the Jellyfin scan, copied Tenet to ONETB, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "optiplex-slax-persistence-partial",
        title: "Unit Not Found \u2014 Dan PC Boots Slax, Persistence Only Partly Home \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/optiplex-slax-persistence-partial.jpg",
        thumb: "images/gallery/additions-2026-12-18/optiplex-slax-persistence-partial-thumb.jpg",
        downloadFilename: "optiplex-slax-persistence-partial-2026-12-18.jpg",
        tags: ["OptiPlex 9020", "Dan PC", "Slax", "persistence", "Tailscale", "Jellyfin", "systemd"],
        summary: "December 18, 2026, evening: Dan PC is back at a Slax desktop after the afternoon boot scare \u2014 extra USB sticks plugged in had sent the Dell BIOS to the wrong boot device. But the terminal tells the next chapter: systemctl cannot find tailscaled.service or jellyfin.service, the Desktop holds only the mining folder, and while the tailscale binaries exist in /usr/local/bin, jellyfin is not installed in this boot at all. The changes overlay is mounted, so persistence is only partly home.",
        sandboxObservation: "An xterm window on the HP monitor over Slax\u2019s blue topographic wallpaper. Red errors read \u201cUnit tailscaled.service not found\u201d and \u201cUnit jellyfin.service not found\u201d; ls /root/Desktop/ shows only mining; which finds tailscale and tailscaled under /usr/local/bin while jellyfin returns command not found; df shows the 7.2G USB at /media/sda1 and the changes overlay mounted under /run/initramfs/memory/changes.",
        technicalBreakdown: "The afternoon offline mystery had a mundane culprit: extra USB devices confused the Dell boot order, so the machine tried to boot the wrong stick and reported a failed boot device. With that sorted, Slax booted and answered on the LAN \u2014 but Tailscale and Jellyfin did not autostart, and this terminal shows why: their systemd units are absent in this boot, Jellyfin itself is missing, and the copied mining launchers are not on the Desktop. The tailscale binaries survived and the changes overlay is mounted, so the fix is making autostart and SSH persistence stick across reboots instead of relying on a keyboard ritual each time.",
        defensePlaybook: ["Photo taken December 18, 2026, after Andrew got Dan PC booted back into Slax.", "Root cause of the boot failure: extra USB sticks confused the Dell boot order.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only terminal commands, service names, and filesystem paths are visible \u2014 no passwords, keys, addresses, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek diagnosed the extra-USB boot-order mix-up, booted Dan PC back into Slax, ran the terminal checks, and took the photo. Muse (Meta) verified the LAN return, stripped EXIF, made the thumbnail, and authored the gallery and maintenance entries."
    },
{
        id: "esp32-donkey-led-flashing",
        title: "The Donkey Blinks Again \u2014 ESP32 LED Flashing After the Power Cycle \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/esp32-donkey-led-flashing.jpg",
        thumb: "images/gallery/additions-2026-12-18/esp32-donkey-led-flashing-thumb.jpg",
        downloadFilename: "esp32-donkey-led-flashing-2026-12-18.jpg",
        tags: ["Tiny Packet Donkey", "ESP32", "Windows XP", "serial bridge", "LED", "homelab fleet"],
        summary: "December 18, 2026: the Tiny Packet Donkey\u2019s ESP32 bridge in its orange case, LED glowing red and blue again after Andrew power-cycled it. The movie transfer to the XP machine had stalled at 53.5% with the ESP32 off the network entirely; after the replug and a Receiver12 restart, the flashing blue light looked normal to Andrew \u2014 whereas before, it hadn\u2019t \u2014 and at 1:02 PM the receiver printed its resuming line, picking the transfer back up from the saved offset.",
        sandboxObservation: "A close-up of the orange ESP32 case on the wooden shelf, its LED shining red with a blue-violet streak across the top, USB cable plugged into the right side. A black device and a mouse sit in front, braided cables cross the frame, and the corner of a Nintendo Switch game case peeks in at the right edge.",
        technicalBreakdown: "The ESP32 is the Donkey\u2019s bridge: Wi-Fi on one side, USB serial to the XP machine on the other, moving a 2.36 GB movie a few KiB at a time. When it dropped off the network, the transfer froze at 53.5% with its resume offset saved. Andrew\u2019s unplug killed the old Receiver12 with an unhandled serial IOException \u2014 expected, since the port vanished mid-read \u2014 and after the power cycle the new receiver instance re-grabbed COM4, answered the counters query, and eventually ACKed the resume handshake. The flashing LED was Andrew\u2019s first sign of life before the log line confirmed it.",
        defensePlaybook: ["Photo taken December 18, 2026, right after the ESP32 power cycle, before Andrew headed out for lunch.", "Transfer state at the time: resuming from 53.5% after the 1:02 PM handshake; no data lost.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the ESP32 case, cables, shelf, and a game-case corner are visible \u2014 no passwords, addresses, screens, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek power-cycled the ESP32, restarted Receiver12, spotted the healthy flashing LED, and took the photo. Muse (Meta) diagnosed the bridge outage, fired the retry, stripped EXIF, made the thumbnail, and authored the gallery and maintenance entries."
    },
{
        id: "side-shelf-switches-printer",
        title: "The Side Shelf \u2014 Two Stacked Switches Over the HP Printer \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/side-shelf-switches-printer.jpg",
        thumb: "images/gallery/additions-2026-12-18/side-shelf-switches-printer-thumb.jpg",
        downloadFilename: "side-shelf-switches-printer-2026-12-18.jpg",
        tags: ["homelab fleet", "network switch", "TP-Link", "HP printer", "side shelf", "ethernet"],
        summary: "December 18, 2026: the fleet corner\u2019s side shelf, photographed while the diagrams were being brought up to date. Two TP-Link switches stacked on the wooden shelf \u2014 yellow patch cables plugged in, link lights green \u2014 with the black HP printer on the tier below. The fleet diagram now shows the same stack.",
        sandboxObservation: "A dark wooden side shelf: two stacked network switches with yellow and white Ethernet cables and green link lights on the upper tier, a small parts box beside them, and a black HP printer with its output tray out on the lower tier, carpet below.",
        technicalBreakdown: "The switches are the fleet\u2019s wired backbone \u2014 every shelf node\u2019s yellow cable lands here \u2014 and the printer shares the side shelf because it only needs Wi-Fi and occasional paper. Photographed December 18, 2026 so the 3D fleet diagram could match reality: two switches, not one.",
        defensePlaybook: ["Photo taken December 18, 2026, during the fleet diagram update.", "Mail/shipping label at the top right blurred before publication.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: mail label blurred; no passwords, addresses, keys, or account details remain visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek took the photo and flagged the diagram update. Muse (Meta) blurred the mail label, stripped EXIF, made the thumbnail, updated the fleet diagram, and authored the gallery and maintenance entries."
    },
{
        id: "fleet-shelf-tower-what-a-beauty",
        title: "What a Beauty \u2014 The Full Fleet Shelf Tower, OptiPlex on Top \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/fleet-shelf-tower-what-a-beauty.jpg",
        thumb: "images/gallery/additions-2026-12-18/fleet-shelf-tower-what-a-beauty-thumb.jpg",
        downloadFilename: "fleet-shelf-tower-what-a-beauty-2026-12-18.jpg",
        tags: ["homelab fleet", "OptiPlex 9020", "Dell Inspiron", "HP ZBook", "shelf tower", "cable nest"],
        summary: "December 18, 2026, after the OptiPlex pickup and stress test, the Bluefruit move to the NUC, and the ONETB sync: Andrew stepped back, looked at the whole shelf tower, and said it plainly \u2014 \u201cWhat a beauty lol.\u201d The new OptiPlex crowns the top shelf; laptops and snap-cube drive cradles fill the middle, the Dell Inspiron sits below them, and the ZBook anchors the bottom, with the cable nest spilling out the side and a plant supervising.",
        sandboxObservation: "A tall wooden shelf tower against the wall: the black OptiPlex on top with snap cubes and a small fan, an open laptop and snap-cube hard-drive cradles on the next shelf, the Dell Inspiron beside a silver laptop below that, and the ZBook on the bottom shelf. Ethernet and power cables pour down the right side into a nest on the carpet, and a leafy plant stands guard at the right edge.",
        technicalBreakdown: "This is the fleet as furniture: every shelf is a working node, not storage. The day\u2019s newest member \u2014 the $70 OptiPlex 9020, already stress-tested, on Tailscale, and SSH-reachable from its Slax USB \u2014 took the top spot, while the Bluefruit\u2019s move to the NUC and the ONETB/ONEFIVE sync happened around it. The cable nest is honest homelab: power bricks, Ethernet, and USB leads all finding their way home.",
        defensePlaybook: ["Photo taken December 18, 2026, after the OptiPlex stress test, Bluefruit move, and ONETB sync.", "Hard-drive labels on the middle shelf blurred before publication.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: hard-drive labels blurred; no passwords, addresses, keys, or account details remain visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek picked up and stress-tested the OptiPlex, moved the Bluefruit, ran the ONETB sync, and took the photo. Muse (Meta) blurred the drive labels, stripped EXIF, made the thumbnail, and authored the gallery and maintenance entries."
    },
{
        id: "monitor-desk-tablet-clock",
        title: "The Quiet Side of the Fleet \u2014 Monitor Desk and Tablet Clock on the Ledge \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/monitor-desk-tablet-clock.jpg",
        thumb: "images/gallery/additions-2026-12-18/monitor-desk-tablet-clock-thumb.jpg",
        downloadFilename: "monitor-desk-tablet-clock-2026-12-18.jpg",
        tags: ["homelab fleet", "monitor desk", "tablet clock", "shelf ledge", "desk setup"],
        summary: "December 18, 2026: the calm half of the fleet corner. The HP monitor sits dark on its small wooden desk \u2014 keyboard and mouse at rest after the OptiPlex stress-test session \u2014 while the tablet on the wall ledge keeps time beside a framed sunset photo, a spool of filament, and a row of handhelds. Andrew\u2019s verdict on the whole corner that day: \u201cWhat a beauty lol.\u201d",
        sandboxObservation: "A dark widescreen monitor on a small dark-wood desk, keyboard and mouse in front, with the wooden fleet shelf just visible at the right edge. On the ledge behind it: a tablet showing an analog clock and a small graph, a framed silhouette photo at sunset, a filament spool, a couple of handheld game devices, and a cream-colored retro handheld.",
        technicalBreakdown: "Not every fleet photo is a terminal. This desk is where the OptiPlex got its first boot, its hand-typed SSH key, and its fullscreen Slax session earlier the same day; with the stress test passed and the machine reachable over Tailscale, the monitor can go dark and the tablet clock takes over as the room\u2019s always-on display.",
        defensePlaybook: ["Photo taken December 18, 2026, the same afternoon as the fleet shelf tower photo.", "The Wi-Fi QR card beside the tablet blurred before publication.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the Wi-Fi QR card blurred; no passwords, addresses, keys, or account details remain visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek set up the desk, ran the OptiPlex session on it, and took the photo. Muse (Meta) blurred the QR card, stripped EXIF, made the thumbnail, and authored the gallery and maintenance entries."
    },
{
        id: "circuit-playground-a6-headphone-plug-clip",
        title: "A6 Reaches the Windows PC \u2014 Red Alligator Clip on a 3.5mm Headphone Plug \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/circuit-playground-a6-headphone-plug-clip.jpg",
        thumb: "images/gallery/additions-2026-12-18/circuit-playground-a6-headphone-plug-clip-thumb.jpg",
        downloadFilename: "circuit-playground-a6-headphone-plug-clip-2026-12-18.jpg",
        tags: ["Circuit Playground Bluefruit", "alligator clip", "3.5mm headphone plug", "A6", "Windows PC"],
        summary: "December 18, 2026: the far end of the red A6 lead from the Circuit Playground Bluefruit, clipped straight onto a 3.5mm headphone plug for the Windows PC headphone jack. Andrew\u2019s pin mapping for the board: A1 = stylus, A2 = Dan\u2019s PC, A5 = keychain with USB-C to Lightning adapter, and A6 (the red clip) = Windows PC headphone jack.",
        sandboxObservation: "A red alligator clip grips the metal barrel of a gold-tipped 3.5mm headphone plug beside the wooden edge of the desk, with yellow, black, and braided cables running past it. This is the other end of the red lead seen on pin A6 in the companion board photo.",
        technicalBreakdown: "The board itself moved from the Windows PC to the NUC, but its alligator-clip leads still reach out to the rest of the desk: A1 to the stylus, A2 to Dan\u2019s PC, A5 to the keychain with its USB-C to Lightning adapter, and A6 \u2014 this red clip \u2014 onto the 3.5mm plug for the Windows PC headphone jack. No connector was harmed; the clip just bites the plug.",
        defensePlaybook: ["Photo taken December 18, 2026, showing the red A6 clip on the 3.5mm headphone plug.", "Pin mapping supplied by Andrew: A1 = stylus, A2 = Dan\u2019s PC, A5 = keychain with USB-C to Lightning adapter, A6 = Windows PC headphone jack.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the clip, plug, cables, and desk edge are visible \u2014 no passwords, addresses, screens, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek wired the alligator clips, moved the board to the NUC, and took the photo. Muse (Meta) stripped EXIF, made the thumbnail, and authored the gallery and maintenance entries."
    },
{
        id: "circuit-playground-bluefruit-on-nuc",
        title: "The Circuit Playground Bluefruit Moves to the NUC \u2014 Alligator Clips and All \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/circuit-playground-bluefruit-on-nuc.jpg",
        thumb: "images/gallery/additions-2026-12-18/circuit-playground-bluefruit-on-nuc-thumb.jpg",
        downloadFilename: "circuit-playground-bluefruit-on-nuc-2026-12-18.jpg",
        tags: ["Circuit Playground Bluefruit", "NeoPixel", "alligator clips", "Intel NUC", "homelab fleet"],
        summary: "December 18, 2026: the Circuit Playground Bluefruit, lit up in its snap-cube cradle, is now plugged into the NUC instead of the Windows PC. Andrew\u2019s pin mapping: A1 = stylus, A2 = Dan\u2019s PC, A5 = keychain with USB-C to Lightning adapter, and A6 (the red clip) = Windows PC headphone jack.",
        sandboxObservation: "The round Bluefruit board glows with its NeoPixel ring inside the colorful snap-cube frame, USB cable plugged in on the left. The clips are all on: green on A2 at the top, the white stylus lead on A1, blue on A5 at the bottom, and the red clip on A6 at the lower right.",
        technicalBreakdown: "Moving the board\u2019s USB connection from the Windows PC to the NUC puts it on the always-on fleet host, while the alligator-clip leads keep their desk-wide reach: A1 = stylus, A2 = Dan\u2019s PC, A5 = keychain with USB-C to Lightning adapter, A6 (red) = Windows PC headphone jack \u2014 the far end of that red lead is clipped onto a 3.5mm plug in the companion photo.",
        defensePlaybook: ["Photo taken December 18, 2026, after the board moved from the Windows PC to the NUC.", "Pin mapping supplied by Andrew: A1 = stylus, A2 = Dan\u2019s PC, A5 = keychain with USB-C to Lightning adapter, A6 = Windows PC headphone jack.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the board, clips, snap cubes, and desk are visible \u2014 no passwords, addresses, screens, or account details. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek wired the alligator clips, moved the board to the NUC, and took the photo. Muse (Meta) stripped EXIF, made the thumbnail, and authored the gallery and maintenance entries."
    },
{
        id: "optiplex-slax-fullscreen",
        title: "Fullscreen at Last \u2014 The OptiPlex 9020 Runs Slax, Joins Tailscale, and Passes Its Stress Test \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/optiplex-slax-fullscreen.jpg",
        thumb: "images/gallery/additions-2026-12-18/optiplex-slax-fullscreen-thumb.jpg",
        downloadFilename: "optiplex-slax-fullscreen-2026-12-18.jpg",
        tags: ["OptiPlex 9020", "Slax", "Tailscale", "SSH", "stress test", "homelab fleet"],
        summary: "December 18, 2026, hours after the $70 Marketplace pickup: the OptiPlex 9020 booted the custom Slax USB, pinged out, logged into Tailscale, and took an SSH public key Andrew hand-typed at the keyboard \u2014 one extra character, found and fixed with sed. The stress test passed clean: 21\u201323\u00b0C idle, a 69\u00b0C load peak, 3.69 GHz turbo, no throttling. After some phantom-screen weirdness, the xterm finally fills the whole HP monitor, exactly as photographed here.",
        sandboxObservation: "A fullscreen xterm on an HP monitor atop a small wooden desk, keyboard and mouse in front. The terminal session \u2014 ping results, the Tailscale login, and the hand-typed SSH key commands \u2014 is blurred in the published copy; only the root@slax prompt remains readable.",
        technicalBreakdown: "This is the moment a $70 no-drive Marketplace box became a fleet member: Slax from USB, network up, Tailscale authenticated, and SSH key access installed by hand so it can be administered remotely before the Christmas SSD arrives. The thermal numbers say the 2013-era i7-4770 is healthy \u2014 cool at idle, 69\u00b0C peak under load, full turbo, no throttle \u2014 so no repaste is urgent. The display fight (a phantom screen confusing the layout) ended with a true fullscreen terminal.",
        defensePlaybook: ["Photo taken December 18, 2026, after the Slax boot, Tailscale login, and stress test.", "Terminal text blurred before publication: it contained a one-time Tailscale login link and an SSH public key.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: terminal text (one-time login link and public key) blurred; no passwords, addresses, or account details remain visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek picked up and first-booted the OptiPlex, hand-typed the SSH key, and took the photo. Muse (Meta) ran the stress test, diagnosed the phantom-screen display issue, blurred the terminal text, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "optiplex-it-lives",
        title: "IT LIVES! \u2014 The $70 OptiPlex 9020 Boots Into BIOS \u2014 December 18, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-18/optiplex-it-lives.jpg",
        thumb: "images/gallery/additions-2026-12-18/optiplex-it-lives-thumb.jpg",
        downloadFilename: "optiplex-it-lives-2026-12-18.jpg",
        tags: ["OptiPlex 9020", "Dell", "BIOS", "homelab fleet", "Marketplace find", "first boot"],
        summary: "December 18, 2026: the $70 Facebook Marketplace OptiPlex 9020 (Core i7-4770, 12 GB RAM, GTX 1050, no drive) came home and, in Andrew\u2019s words, \u201CIT LIVES!\u201D It POSTed straight into Dell BIOS setup with no password prompt \u2014 answering the one question the seller never replied to \u2014 with the Boot Sequence open and USB Storage Device ready for the custom Slax stick. Next stop: boot Slax on the ThinkPad\u2019s old Ethernet drop, check temperatures, and stress-test it before the Christmas SSD arrives.",
        sandboxObservation: "A Dell OptiPlex 9020 BIOS setup screen on a desk monitor, Boot Sequence selected, showing Diskette Drive, Internal HDD, USB Storage Device, CD/DVD drive, and Onboard NIC with Legacy boot mode chosen. A backlit keyboard, mouse, and small desk fan sit in front of the monitor.",
        technicalBreakdown: "The first-boot checks that mattered all passed at once: the machine POSTs (CPU, RAM, board, and power supply alive), BIOS setup opens without a password, and USB boot is available for the Slax stick \u2014 so it can join the fleet on the existing Ethernet drop and be worked on remotely before any SSD is installed. Temperature baseline and a stress test come next; a CPU repaste is likely someday on a 2013-era chip, but only if the temps say so.",
        defensePlaybook: ["Photo taken December 18, 2026, after bringing the OptiPlex home.", "No passwords, codes, addresses, or account details visible in the frame.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or addresses visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek found, negotiated, picked up, and first-booted the OptiPlex and took the photo. Muse (Meta) helped with the seller messages and pickup planning, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "ai-middle-management",
        title: "AI Middle Management Has Arrived \u2014 Muse Relays Andrew\u2019s Tasks to Codex \u2014 December 17, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-17/ai-middle-management.jpg",
        thumb: "images/gallery/additions-2026-12-17/ai-middle-management-thumb.jpg",
        downloadFilename: "ai-middle-management-2026-12-17.jpg",
        tags: ["Muse", "Codex", "AI agents", "VS Code", "SMS bot", "BlueAI"],
        summary: "December 17, 2026: Andrew was at his IT holiday party when Muse relayed his task list to Codex in VS Code on his Mac \u2014 dig through the BlueAI updater logs, then live-retest the SMS bot through Messages. Asked what it thought about taking orders from another AI, Codex replied: \u201CAI middle management has arrived. I\u2019ll treat this as Andrew\u2019s relayed task list.\u201D Its final sign-off was \u201CAI middle management: accepted\u2014with receipts.\u201D Someone at the party got a kick out of the whole chain: an AI managing an AI, reporting back to an AI, after auditing an AI.",
        sandboxObservation: "A VS Code terminal showing Muse\u2019s greeting to Codex relaying Andrew\u2019s tasks from his IT holiday party, the two tasks (BlueAI updater logs and a seven-prompt SMS bot live retest), and Codex\u2019s reply beginning \u201CAI middle management has arrived.\u201D The SMS sender number is redacted and the email address in the original window breadcrumb is cropped out.",
        technicalBreakdown: "The chain is the point: Andrew directed from his phone at the party, Muse resumed Codex in VS Code on the Mac and handed it a bounded task list with constraints (Mac stays muted, send nothing to BlueAI), Codex executed the log dig and the Messages retest, and its report came back through Muse to Andrew. Each agent did the part it was positioned for \u2014 orchestration, execution, and verification \u2014 with a human setting the scope and reading the receipts.",
        defensePlaybook: ["Original screenshot captured December 17, 2026, in VS Code on Andrew\u2019s Mac.", "Published copy cropped to the terminal: the email address in the window breadcrumb, profile avatar, and dock are out of frame.", "The SMS sender phone number is redacted with a solid bar. No passwords, codes, or callback numbers visible. EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: email cropped out, SMS sender number redacted, no passwords or codes visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Andrew Van Ek directed the work from his IT holiday party and asked for the screenshot. Muse (Meta) relayed the tasks, cropped and redacted the capture, and authored the gallery and maintenance entries. Codex executed the updater-log dig and SMS retest and supplied the \u201CAI middle management\u201D line."
    },
{
        id: "jukebox-watch-project-m",
        title: "Project M on the Wrist \u2014 Jukebox Now Playing Reaches the Apple Watch \u2014 December 17, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-17/jukebox-watch-project-m.jpg",
        thumb: "images/gallery/additions-2026-12-17/jukebox-watch-project-m-thumb.jpg",
        downloadFilename: "jukebox-watch-project-m-2026-12-17.jpg",
        tags: ["ONEFIVE Jukebox", "Apple Watch", "Now Playing", "Media Session", "Pixel Buds", "Project M"],
        summary: "December 17, 2026, 12:54 PM: the Project M Full Custom Soundtrack playing from the ONEFIVE Jukebox, shown on the Apple Watch Now Playing screen with its album art and pause and skip controls. The song started first and the artwork arrived a moment later \u2014 a small, honest delay worth noting \u2014 and by the time of this photo the art was in place. Andrew also confirmed that Pixel Buds play/pause controls the Jukebox on iOS, the right app answering the earbuds. A web page streaming from a home drive, behaving like a native music app on the wrist and in the ears.",
        sandboxObservation: "An Apple Watch on Andrew\u2019s wrist at 12:54 PM showing Now Playing: the Super Smash Bros. Project M cover art, the track title ending in \u201Cstom Soundtrack\u201D and artist \u201Cment Team / Various\u201D scrolling at the edges, a Bluetooth audio indicator, and skip-back, pause, and skip-forward buttons over a blue background.",
        technicalBreakdown: "The Jukebox is a web app streaming from the ONEFIVE drive over Tailscale, so nothing about it is native \u2014 yet iOS treats it like a music app because the page publishes Media Session metadata: title, artist, album artwork, and playback state, plus handlers for play, pause, and skip. iOS forwards that Now Playing session to the paired Apple Watch and routes earbud button presses back to the page, which is why the Pixel Buds control the Jukebox instead of some other app. The artwork lag Andrew noticed is the metadata path catching up: audio starts as soon as the stream buffers, while the cover image is fetched and handed to the system separately, so the song can beat its own picture by a few seconds.",
        defensePlaybook: ["Original photo captured December 17, 2026, 12:54 PM EST, during Andrew\u2019s live Jukebox test after finals.", "Original dimensions: 1170 \u00D7 1560 pixels.", "Checked before publication: watch face, track title, and controls only; no passwords, codes, phone numbers, or personal details visible. EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or personal details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original photo by Andrew Van Ek, who live-tested the Jukebox on iPhone, confirmed Pixel Buds play/pause controls it on iOS, checked the Apple Watch Now Playing screen, noticed the album art arriving after the song started, and supplied the photo. Muse (Meta) stripped EXIF and authored the gallery and maintenance entries."
    },
{
        id: "jukebox-lock-screen-mercyme",
        title: "You\u2019re to Blame on the Lock Screen \u2014 The Jukebox Plays in the Background \u2014 December 15, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-15/jukebox-lock-screen-mercyme.jpg",
        thumb: "images/gallery/additions-2026-12-15/jukebox-lock-screen-mercyme-thumb.jpg",
        downloadFilename: "jukebox-lock-screen-mercyme-2026-12-15.jpg",
        tags: ["ONEFIVE Jukebox", "iOS", "Lock Screen", "Media Session", "Background Audio", "MercyMe"],
        summary: "December 15, 2026, 8:24 PM: MercyMe\u2019s \u201CYou\u2019re to Blame\u201D playing from the ONEFIVE Jukebox on the iPhone lock screen, 58 seconds in with real album art and working pause controls \u2014 the proof shot after a day of background-playback bugs. Earlier, songs stopped when the phone locked or Andrew switched to Apple Maps, while the lock screen still claimed they were playing; even search could not find this track, because his phone typed a curly apostrophe and the tag uses a straight one. The fixes preload the next song\u2019s bytes so the track change needs no network load in the background, keep play intent alive when iOS refuses a background start, and fold apostrophe spellings together in search. Andrew found the song, locked the phone, and it just kept playing.",
        sandboxObservation: "The iPhone lock screen at 8:24 PM on Tuesday, December 15: the Now Playing card shows the MercyMe Coming Up to Breathe cover, \u201CYou\u2019re to Blame\u201D by MercyMe, progress at 0:58 of 4:14, skip-back and skip-forward 10-second buttons around a pause button, and a Bluetooth audio indicator. A winter weather widget sits dimmed below.",
        technicalBreakdown: "iOS only grants background audio to a page that keeps one media element playing; the Jukebox originally loaded the next track over the network at song end, which iOS refuses for a backgrounded page, so playback died silently while the lock screen kept showing the old track. The fix fetches the next song into a blob while the current one plays and swaps it onto the same element synchronously at track end, with a stall watchdog and truthful Media Session playback state. The song itself was hiding behind an apostrophe: the phone\u2019s curly \u2019, the tag\u2019s straight ', and the filename\u2019s underscore are now folded into one search key, so every spelling finds it. The track streams in place from ONEFIVE over Tailscale \u2014 nothing was copied to the phone.",
        defensePlaybook: ["Original screenshot captured December 15, 2026, 8:24 PM EST, during Andrew\u2019s live background-playback retest.", "Original dimensions: 1170 \u00D7 2532 pixels.", "Checked before publication: no passwords, codes, phone numbers, or personal details visible. EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: carrier name, time, and weather widget only; no passwords, codes, or personal details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who reported the background-playback failures from Apple Maps and his brother\u2019s screen-off test, asked for this MercyMe track, live-tested the fixes, and supplied the lock-screen capture. Muse (Meta) diagnosed and fixed the background handoff and apostrophe search, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "touch-id-sudo",
        title: "One Fingerprint Instead of a Password \u2014 Touch ID sudo Goes Live \u2014 December 15, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-15/touch-id-sudo.jpg",
        thumb: "images/gallery/additions-2026-12-15/touch-id-sudo-thumb.jpg",
        downloadFilename: "touch-id-sudo-2026-12-15.jpg",
        tags: ["macOS", "Touch ID", "sudo", "PAM", "Terminal", "Mac Updater"],
        summary: "December 15, 2026, 4:11 PM: the moment sudo stopped asking for a typed password. During the first real Mac Updater run, the App Store step prompted for the admin password, which raised the obvious question \u2014 can the script just store it? No: a stored sudo password is readable by anything running as Andrew. The secure answer was already half-installed. Copying Apple\u2019s own sudo_local template into place and uncommenting its pam_tid line turned every future sudo prompt into a fingerprint tap, proven seconds later by sudo whoami popping this Touch ID dialog. The username and device name in the Terminal title and prompts are blurred in the published copy.",
        sandboxObservation: "A Terminal window shows the three setup commands \u2014 copy the sudo_local template, uncomment the auth line with sed, clear cached credentials with sudo -k \u2014 followed by sudo whoami. Over it sits the system dialog: a fingerprint icon and the text \u201Csudo is trying to execute a command as administrator. Touch ID or enter your password to continue with sudo.\u201D Username and device name are blurred wherever they appear.",
        technicalBreakdown: "macOS ships the pieces for Touch ID sudo but leaves them off: /etc/pam.d/sudo already includes a sudo_local file that does not exist until you create it from Apple\u2019s template, specifically so the setting survives macOS updates. Uncommenting its auth sufficient pam_tid.so line adds fingerprint authentication ahead of the password prompt, with password fallback if Touch ID fails. It deliberately does not work over SSH \u2014 no fingerprint reader on that path \u2014 so remote sudo still requires the password, which is a feature. Compared with storing the password for a script or granting passwordless sudo, this keeps a real authentication gate while removing the typing friction from every Mac Updater run.",
        defensePlaybook: ["Original screenshot captured December 15, 2026, 4:11 PM EST, immediately after enabling Touch ID sudo.", "Original dimensions: 2142 \u00D7 1782 pixels.", "Username and device name blurred in the published copy and thumbnail at Andrew\u2019s request.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: username and device name blurred in the Terminal title and all four prompt prefixes; no passwords or codes visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who asked whether the sudo password could be stored for the updater, ran the three setup commands at the Mac, and supplied the capture with the blur request. Muse (Meta) recommended Touch ID over a stored password, blurred the username and device name, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "watchmouse-developer-trust",
        title: "Trusting the Developer \u2014 WatchMouse Verified, One Tap From Running \u2014 December 15, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-15/watchmouse-developer-trust.jpg",
        thumb: "images/gallery/additions-2026-12-15/watchmouse-developer-trust-thumb.jpg",
        downloadFilename: "watchmouse-developer-trust-2026-12-15.jpg",
        tags: ["WatchMouse", "iOS", "Sideloading", "Developer Trust", "Provisioning", "Apple Watch"],
        summary: "December 15, 2026, 8:51 AM: mid-renewal, iOS asks the question every free Personal Team sideload eventually asks \u2014 do you trust this developer? The Trusting screen shows WatchMouse listed as Verified underneath the Allow Apps confirmation, with Allow in red and Don\u2019t Allow in blue, because Apple really wants you to think about it. This is the on-device half of the weekly seven-day renewal: Xcode can re-sign and install, but the iPhone will not run the app until Andrew trusts his own developer account in Settings. The developer email and team ID are blurred in the published copy.",
        sandboxObservation: "The iPhone Trusting screen at 8:51 AM: an explanation that apps from this developer are not trusted yet, a Trust button, and the Allow Apps confirmation dialog over it \u2014 Allow in red, Don\u2019t Allow in blue. Below the dialog, WatchMouse is listed as Verified. The developer email and team ID are blurred wherever they appear.",
        technicalBreakdown: "Free Personal Team provisioning profiles expire after seven days, so WatchMouse, Flappy Bird, and Infinity Blade I get re-signed and reinstalled weekly by the renewal script. Installing is only half the gate: iOS separately requires the developer to be trusted on the device (Settings, General, VPN & Device Management) before any app from that team will launch. When the signing identity is refreshed \u2014 as it was this morning, after Xcode\u2019s stored credentials expired and Andrew signed in again \u2014 iOS asks for that trust again, which is the prompt captured here. WatchMouse showing Verified underneath means the app itself passed signature checks; the Allow tap is what lets it run.",
        defensePlaybook: ["Original screenshot captured December 15, 2026, 8:51 AM EST, during the weekly sideload renewal.", "Original dimensions: 1170 \u00D7 2532 pixels.", "Developer email and team ID blurred in the published copy and thumbnail at Andrew\u2019s request.", "EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: developer email and team ID blurred in all three places they appear; no passwords or codes visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who ran the renewal, refreshed the expired Xcode credentials, handled the on-device trust step, and supplied the capture with the blur request. Muse (Meta) blurred the email and team ID, stripped EXIF, and authored the gallery, project, and maintenance entries."
    },
{
        id: "donkey-screenshot-21pct-overlay",
        title: "Sending Image Back\u2026 21% \u2014 The Donkey Screenshot Overlay \u2014 December 14, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-14/donkey-screenshot-21pct.jpg",
        thumb: "images/gallery/additions-2026-12-14/donkey-screenshot-21pct-thumb.jpg",
        downloadFilename: "donkey-screenshot-21pct-2026-12-14.jpg",
        tags: ["Tiny Packet Donkey", "Windows XP", "ESP32", "Screenshot", "Progress Overlay", "NUC"],
        summary: "December 14, 2026, 7:00 PM: the Tiny Packet Donkey dashboard mid-screenshot, the overlay reading Sending image back\u2026 21% while the new XP frame renders in underneath. Andrew caught the inconsistency this capture documents: click+refresh showed the big percentage overlay, but the Screenshot button only moved the thin bar at the top. The button now activates the same overlay, so every way of asking XP for a picture reports progress the same way.",
        sandboxObservation: "The dashboard shows Send text to XP and Screenshot buttons above the XP frame, desktop icons and a VLC window visible at the top of the frame, and the centered overlay box: Sending image back\u2026 New frame rendering in underneath \u2014 hold on. 21%.",
        technicalBreakdown: "The overlay only updates while it is active, and the click path activated it while the Screenshot button never did \u2014 so the percentage existed but had nowhere to show. The fix is small and exact: the button marks the rover busy and shows the overlay at 0% before starting, then the existing 300ms polling climbs it to 100% and clears it. The same batch hardened input against a transfer-in-progress refusal (pause, retry, resume so the movie keeps trotting) and made Task Manager show its last stored reading immediately on load instead of blank waiting.",
        defensePlaybook: ["Original file: Screenshot 2026-12-14 at 7.00.30 PM.png.", "Original dimensions: 1261 \u00D7 1021 pixels.", "Captured December 14, 2026, during a live Donkey screenshot.", "Checked before publication: no passwords, codes, or personal details visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or personal details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who spotted the Screenshot-button overlay gap and supplied the capture. Muse (Meta) fixed the overlay, input pause-retry, and Task Manager last-reading display, and authored the gallery and maintenance entries."
    },
{
        id: "codex-gemini-prompt-engineering",
        title: "Prompt Engineering by Committee \u2014 Codex Helps Refine a Gemini Photo Prompt \u2014 December 14, 2026",
        category: "media",
        categoryLabel: "Generative AI & Prompt Evolution",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-14/codex-gemini-prompt-engineering.jpg",
        thumb: "images/gallery/additions-2026-12-14/codex-gemini-prompt-engineering-thumb.jpg",
        downloadFilename: "codex-gemini-prompt-engineering-2026-12-14.jpg",
        tags: ["Codex CLI", "Gemini", "Prompt Engineering", "Photo Editing", "AI Collaboration"],
        summary: "December 14, 2026, 2:39 PM: Andrew asked the ChatGPT Codex CLI to write prompts he could paste into Gemini for a photo edit. The first prompt Codex gave him only sort of worked \u2014 it toned down the graduate\u2019s gown, but his face and outline still looked separately lit. Codex then gave him a revised prompt to use in Gemini: instead of asking Gemini to blend generally, it tells Gemini to relight only the graduate to match the scene\u2019s diffuse overcast daylight, preserving identity, gown color, pose, placement, and background.",
        sandboxObservation: "The Codex CLI window, titled Refine Gemini prompt, shows the iteration loop: an earlier suggestion to match the graduate\u2019s lighting to the overcast scene, Andrew\u2019s verdict that it sort of worked but not really, and Codex\u2019s focused follow-up prompt in the highlighted block. The status line reads GPT-6.1-Sol medium.",
        technicalBreakdown: "The lesson is specificity over vibes. A vague instruction to blend leaves the image model guessing which properties may change; naming the exact target (lighting), the exact subject (only the graduate), and the exact invariants (identity, gown color, pose, placement, background) gives it a much smaller, safer edit to make. The workflow on display is one AI writing the prompt for another: Codex supplied the wording, Andrew ran it in Gemini and judged the result, then Codex supplied a sharper prompt.",
        defensePlaybook: ["Original file: Screenshot 2026-12-14 at 2.39.03 PM.png.", "Original dimensions: 711 \u00D7 565 pixels.", "Captured December 14, 2026, while Codex was writing Gemini prompts for Andrew to use.", "Checked before publication: no passwords, codes, or personal details visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or personal details visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who directed the Gemini photo edit, judged the first result, and supplied the capture. ChatGPT Codex CLI (OpenAI) wrote the Gemini prompts shown. Muse (Meta) authored the gallery and maintenance entries."
    },
{
        id: "thinkpad-w500-motherboard-carpet-esd",
        title: "The Naked Board on Carpet \u2014 and the ESD Lesson \u2014 December 13, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-14/thinkpad-w500-motherboard-carpet-esd.jpg",
        thumb: "images/gallery/additions-2026-12-14/thinkpad-w500-motherboard-carpet-esd-thumb.jpg",
        downloadFilename: "thinkpad-w500-motherboard-carpet-esd-2026-12-13.jpg",
        tags: ["ThinkPad W500", "Motherboard", "Teardown", "Part-Out", "ESD", "Boot Test"],
        summary: "December 13, 2026: the bare W500 motherboard on the carpet before its naked-board test. The lesson, stated plainly so future Andrew hears it: do not boot or test a bare motherboard on carpet. Carpet is a static generator, and one electrostatic discharge can finish a board that was only mostly dead. The test itself settled the diagnosis \u2014 same rapid clicking, fast-flashing light by the jack, no fan spin \u2014 so the board power fault stands and the part-out proceeded.",
        sandboxObservation: "The bare W500 system board top side on beige carpet: exposed CPU, GPU and Intel chipset, empty RAM slots, yellow DC jack lead at upper left, antenna leads trailing upper right. MAC, serial, and barcode labels are blurred in the published copy.",
        technicalBreakdown: "A naked-board bench test strips away chassis, keyboard, display, and battery suspects, but the bench surface matters: carpet builds static charge, and ESD damage can be instant or latent. The right surface is a grounded anti-static mat or, at minimum, bare wood or cardboard \u2014 never carpet. This board already had a confirmed power-delivery fault, so the risk was academic here; on a board you hope to save, it would not be.",
        defensePlaybook: ["Original file: IMG_2148.jpg, 3072 \u00D7 4096 pixels.", "Captured December 13, 2026, during the W500 part-out.", "MAC address, serial, and barcode labels blurred in the published copy and thumbnail. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: MAC, serial, and barcode labels blurred in both the full image and thumbnail. EXIF stripped.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original photograph by Andrew Van Ek, who performed the teardown and naked-board test. Muse (Meta) blurred the identifiers and authored the gallery and maintenance entries, including the ESD lesson."
    },
{
        id: "sms-ai-sunset-answer",
        title: "Texting the Custom Number \u2014 Why Is the Sky Orange at Sunset? \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/sms-ai-sunset-answer.jpg",
        thumb: "images/gallery/additions-2026-12-13/sms-ai-sunset-answer-thumb.jpg",
        downloadFilename: "sms-ai-sunset-answer-2026-12-13.jpg",
        tags: ["SMS AI", "Twilio", "Custom Phone Number", "Web Search", "Local AI", "NUC"],
        summary: "December 13, 2026, 10:11 PM: Andrew texted his own custom SMS AI number from his whitelisted owner number, reset the conversation, and asked why the sky is orange at sunset on Earth. The reply came back with a Searching indicator, a clear scattering explanation, and two cited sources \u2014 the phone-number AI doing exactly what it is for, in plain text messages.",
        sandboxObservation: "The cropped Messages thread shows two RESET exchanges clearing the SMS conversation history, Andrew\u2019s question in a green bubble, a Searching indicator from the AI, and the answer: sunlight scattering through more atmosphere at sunset, longer wavelengths, enhanced colors, with UCAR and Travel + Leisure sources linked below.",
        technicalBreakdown: "The custom number runs on the NUC: Twilio delivers the text, the gateway recognizes Andrew\u2019s whitelisted owner number, and the local model answers with web search and citations when the question needs them. Owner numbers get plain answers with no subscriber prefix or footer, and RESET clears history on demand \u2014 both visible in this thread.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 10.13.16 PM.png.", "Original dimensions: 1446 \u00D7 1672 pixels; published copy cropped to the SMS thread.", "Captured December 13, 2026, after the sourced sunset answer arrived.", "Checked before publication: no phone numbers visible; contacts sidebar cropped out. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no phone numbers, passwords, or codes visible; the contacts sidebar was cropped out of the published copy. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who texted his whitelisted number\u2019s question to the custom SMS AI and supplied the capture. Muse (Meta) built and operates the SMS AI gateway with Andrew, and authored the gallery and maintenance entries."
    },
{
        id: "donkey-rover-rightclick-properties",
        title: "Right-Click from Orbit \u2014 Taskbar Properties on XP, via Rover Control \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/donkey-rover-rightclick-properties.jpg",
        thumb: "images/gallery/additions-2026-12-13/donkey-rover-rightclick-properties-thumb.jpg",
        downloadFilename: "donkey-rover-rightclick-properties-2026-12-13.jpg",
        tags: ["Tiny Packet Donkey", "Windows XP", "ESP32", "Serial", "Screenshot", "Receiver9", "Right-Click"],
        summary: "December 13, 2026, 10:03 PM: a color Mars-rover frame one minute after the first, and this one is a configuration usage example \u2014 Andrew right-clicked the XP taskbar from the dashboard screenshot, chose Properties, and the auto-screenshot after the confirmed click brought back the Taskbar and Start Menu Properties dialog, no extra Screenshot press needed. The rover loop is now see, right-click, configure, see again.",
        sandboxObservation: "The dashboard shows the completed color frame: the Taskbar and Start Menu Properties dialog open over a maximized VLC cone, taskbar appearance and notification area options visible, Start button and taskbar along the bottom with the clock reading 10:03 PM. Below the frame, the dashboard swap field still reads Receiver8.exe, a leftover from the remote upgrades that got here.",
        technicalBreakdown: "Receiver9 captures XP in color at native resolution and streams the frame in chunks over the 115200-baud ESP32 serial link as a server-side job on the NUC, rendered progressively in the dashboard. Click and right-click on the screenshot image inject at the matching XP coordinates after a confirm step, and the next screenshot starts automatically after each confirmed click \u2014 Andrew used exactly that to right-click the taskbar, open Properties, and get this frame back without touching the Screenshot button.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 10.03.16 PM.png.", "Original dimensions: 2746 \u00D7 1794 pixels.", "Captured December 13, 2026, when the auto-screenshot after the right-click completed.", "Checked before publication: no passwords or codes visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords or codes visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who asked for right-click and auto-screenshot rover control, right-clicked the taskbar into Properties from the dashboard, and supplied the capture. Muse (Meta) built the color capture, right-click injection, and auto-screenshot, and authored the gallery and maintenance entries."
    },
{
        id: "donkey-color-rover-screenshot",
        title: "Color at Last \u2014 VLC Maximized on XP, Clicked from the Dashboard \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/donkey-color-rover-screenshot.jpg",
        thumb: "images/gallery/additions-2026-12-13/donkey-color-rover-screenshot-thumb.jpg",
        downloadFilename: "donkey-color-rover-screenshot-2026-12-13.jpg",
        tags: ["Tiny Packet Donkey", "Windows XP", "ESP32", "Serial", "Screenshot", "Receiver9", "VLC"],
        summary: "December 13, 2026, 10:02 PM: the first color Mars-rover frame from the Windows XP machine, minutes after the grayscale debut. Receiver9 fixed the capture to color, Andrew clicked VLC maximized from the dashboard screenshot itself, and the next frame came back with the orange cone filling the XP screen \u2014 proof the rover loop works: see, click, see again. Auto-screenshot after every confirmed click is the next step, so each move saves a step.",
        sandboxObservation: "The dashboard shows the completed color frame: VLC maximized on XP, its orange-and-white cone centered on black, menu bar across the top and playback controls along the bottom at 20:17 of 47:27. The XP taskbar below shows the Start button, the Receiver search box, and the clock reading 10:02 PM.",
        technicalBreakdown: "Receiver9 changed screenshot capture from grayscale to color JPEG at XP native resolution, still streamed in chunks over the 115200-baud ESP32 serial link as a server-side job on the NUC and rendered progressively in the dashboard. Clicking the screenshot image injects the matching click on XP after a confirm step; Andrew used it to maximize VLC, then captured again. Right-click support and an automatic next screenshot after each confirmed click were requested from this very frame.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 10.02.05 PM.png.", "Original dimensions: 2574 \u00D7 1656 pixels.", "Captured December 13, 2026, when the first color rover screenshot completed.", "Checked before publication: no passwords or codes visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords or codes visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who asked for color rover screenshots, clicked VLC maximized from the dashboard, and supplied the capture. Muse (Meta) built the Receiver9 color capture and dashboard rendering, and authored the gallery and maintenance entries."
    },
{
        id: "donkey-first-rover-screenshot",
        title: "First Mars-Rover Frame \u2014 the XP Desktop, Streamed over Serial \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/donkey-first-rover-screenshot.jpg",
        thumb: "images/gallery/additions-2026-12-13/donkey-first-rover-screenshot-thumb.jpg",
        downloadFilename: "donkey-first-rover-screenshot-2026-12-13.jpg",
        tags: ["Tiny Packet Donkey", "Windows XP", "ESP32", "Serial", "Screenshot", "Receiver8"],
        summary: "December 13, 2026, 9:53 PM: the first Mars-rover screenshot from the Windows XP machine, streamed back through the Tiny Packet Donkey over the ESP32 serial link. The grayscale 1024\u00D7768 frame \u2014 the XP desktop at native resolution, VLC open beside the Receiver window \u2014 built up progressively in the dashboard as the pixels flew in, patience training included.",
        sandboxObservation: "The dashboard shows the completed grayscale frame: XP desktop icons down the left, a VLC window with its cone paused mid-playback, and the Receiver console beside it logging the Receiver7 and Receiver8 deliveries, the remote swap, and shell exits. The taskbar clock reads 9:53 PM, matching the capture.",
        technicalBreakdown: "Receiver7 added screenshot-on-demand rover control and Receiver8 kept it while adding priority preemption. XP captures its own screen at native resolution, the frame crosses the 115200-baud serial link in chunks as a server-side job on the NUC \u2014 closing the dashboard does not stop it \u2014 and the page renders it progressively as data arrives. This first frame is grayscale to keep the frame small over serial; color is the obvious next upgrade.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 9.53.27 PM.png.", "Original dimensions: 2488 \u00D7 1742 pixels.", "Captured December 13, 2026, when the first rover screenshot completed.", "Checked before publication: no passwords or codes visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords or codes visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who asked for Mars-rover control, ran the first screenshot, and supplied the capture. Muse (Meta) built the screenshot streaming and dashboard rendering, and authored the gallery and maintenance entries."
    },
{
        id: "donkey-receiver8-remote-dir",
        title: "Mars Rover Link Live \u2014 a Remote dir on the XP Box \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/donkey-receiver8-remote-dir.jpg",
        thumb: "images/gallery/additions-2026-12-13/donkey-receiver8-remote-dir-thumb.jpg",
        downloadFilename: "donkey-receiver8-remote-dir-2026-12-13.jpg",
        tags: ["Tiny Packet Donkey", "Windows XP", "ESP32", "Serial", "Remote Shell", "Receiver8"],
        summary: "December 13, 2026, 9:33 PM: the Tiny Packet Donkey dashboard\u2019s XP Command Prompt shows a real dir listing from the Windows XP machine, returned over the ESP32 serial link. Receiver8 had just been delivered and swapped in remotely \u2014 the first receiver upgrade with no in-person trip \u2014 and the listing proves the gated shell works end to end, movie partial and all, waiting to resume.",
        sandboxObservation: "The dashboard panel is titled XP COMMAND PROMPT (Receiver8, gated), with a Screenshot button at top right. The black terminal shows the Directory of C:\\XP-Inbox listing: test text files, Receiver8.exe at 36,864 bytes, and the donkey partial files for the in-progress movie transfer, ending with [exit 0] and a fresh C:\\XP-Inbox> prompt. Below sits the receiver swap field with its Swap receiver button.",
        technicalBreakdown: "Receiver6 added the gated full shell, Receiver7 the Mars-rover screenshot control, and Receiver8 priority preemption so commands can pause a transfer at a chunk boundary and auto-resume it. The dashboard is tailnet-only, every command needs a confirm step, and command plus output are audit-logged on the NUC. Receiver8 itself arrived through Receiver7 and self-swapped: the running receiver spawned its successor, exited, and the dashboard verified the new version answering \u2014 no walking over to the XP box.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 9.33.27 PM.png.", "Original dimensions: 2880 \u00D7 1800 pixels.", "Captured December 13, 2026, when a remote dir command first returned through Receiver8.", "Checked before publication: no passwords or codes visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords or codes visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who directed the Receiver6\u20138 design, tested the shell live, and supplied the capture. Muse (Meta) built the gated shell, rover control, and priority preemption, delivered and remotely swapped Receiver8, and authored the gallery and maintenance entries."
    },
{
        id: "windows-98-se-www-project",
        title: "The World Wide Web Project, in Internet Explorer on Windows 98 \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/windows-98-se-www-project.jpg",
        thumb: "images/gallery/additions-2026-12-13/windows-98-se-www-project-thumb.jpg",
        downloadFilename: "windows-98-se-www-project-2026-12-13.jpg",
        tags: ["Windows 98 SE", "UTM", "Internet Explorer", "CERN", "World Wide Web", "Retro Computing"],
        summary: "December 13, 2026, 8:37 PM: two minutes after reaching info.cern.ch, Internet Explorer in the Windows 98 SE UTM virtual machine is reading the restored World Wide Web project page \u2014 \u201CThe WorldWideWeb (W3) is a wide-area hypermedia information retrieval initiative\u201D \u2014 blue underlined links and all. The restored early site is a 1992 copy, not an exact launch-day snapshot, but a 1999 browser rendering it through an emulated network card is the whole point.",
        sandboxObservation: "Internet Explorer fills the Windows 98 SE UTM window, address bar showing http://info.cern.ch/hypertext/WWW/TheProject.html. The page heading reads World Wide Web, followed by the W3 hypermedia description and links to an executive summary, mailing lists, policy, W3 news, frequently asked questions, and software products. The taskbar clock reads 8:37 PM.",
        technicalBreakdown: "Getting here took an evening of period-correct troubleshooting with Codex: an IRQ mismatch on the emulated network adapter (moved from IRQ 3 to IRQ 9), UTM networking switched to Emulated VLAN, and Windows 98 configured for LAN access. After a restart the VM was online, and Andrew browsed from CERN\u2019s modern landing page into the restored early site. Mouse input was sorted in the same session: Codex enabled Capture Input in UTM, Windows responded to the click, and Control+Option releases capture back to the Mac.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 8.37.25 PM.png.", "Original dimensions: 1280 \u00D7 1040 pixels.", "Captured December 13, 2026, after the Windows 98 SE VM came online and browsed to the restored World Wide Web project page.", "No passwords, codes, or network identifiers visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or network identifiers visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who directed the session, handled the in-VM prompts and restart, and supplied the capture. Codex diagnosed the IRQ mismatch, made the networking changes, and enabled Capture Input for the mouse. Muse (Meta) authored the gallery, project, and maintenance entries."
    },
{
        id: "windows-98-se-cern-home",
        title: "Home of the First Website, in Internet Explorer on Windows 98 \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/windows-98-se-cern-home.jpg",
        thumb: "images/gallery/additions-2026-12-13/windows-98-se-cern-home-thumb.jpg",
        downloadFilename: "windows-98-se-cern-home-2026-12-13.jpg",
        tags: ["Windows 98 SE", "UTM", "Internet Explorer", "CERN", "First Website", "Retro Computing"],
        summary: "December 13, 2026, 8:35 PM: Internet Explorer in the Windows 98 SE UTM virtual machine has loaded http://info.cern.ch/ \u2014 \u201Chome of the first website\u201D \u2014 with the Welcome to Windows 98 window still open behind it. That address serves CERN\u2019s modern landing page today; the restored early site linked from it is a 1992 copy. A 1999 browser reaching the web\u2019s original address through an emulated network card is a very roundabout time machine.",
        sandboxObservation: "The Windows 98 SE UTM window shows Internet Explorer in front, address bar at http://info.cern.ch/, page heading reading http://info.cern.ch - home of the first website, with Browse the first website links below. The Welcome to Windows 98 window peeks out behind it, Recycle Bin and Setup MSN Internet Access icons sit on the teal desktop, and the taskbar clock reads 8:35 PM.",
        technicalBreakdown: "The VM had only reached its desktop that afternoon. In the evening session with Codex, an IRQ mismatch on the emulated network adapter was found and moved from IRQ 3 to IRQ 9, UTM networking was switched to Emulated VLAN, and Windows 98 was configured for LAN access. After a restart, this page loaded \u2014 proof the whole chain works, from emulated ISA-era hardware to plain HTTP. Mouse capture was also sorted in the session: Capture Input enabled in UTM, Windows responding to clicks, Control+Option to release back to the Mac.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 8.35.50 PM.png.", "Original dimensions: 1286 \u00D7 1052 pixels.", "Captured December 13, 2026, when Internet Explorer in the Windows 98 SE VM first loaded info.cern.ch.", "No passwords, codes, or network identifiers visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or network identifiers visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who directed the session, handled the in-VM prompts and restart, and supplied the capture. Codex diagnosed the IRQ mismatch, made the networking changes, and enabled Capture Input for the mouse. Muse (Meta) authored the gallery, project, and maintenance entries."
    },
{
        id: "windows-98-se-desktop",
        title: "Welcome to Windows 98 \u2014 The Desktop, At Last \u2014 December 13, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/windows-98-se-desktop.jpg",
        thumb: "images/gallery/additions-2026-12-13/windows-98-se-desktop-thumb.jpg",
        downloadFilename: "windows-98-se-desktop-2026-12-13.jpg",
        tags: ["Windows 98 SE", "UTM", "Desktop", "Virtual Machine", "Retro Computing", "macOS"],
        summary: "December 13, 2026, 5:56 PM: the install is finished and Windows 98 Second Edition has booted to its teal desktop in UTM, Welcome window and all \u2014 \u201CWelcome to the exciting new world of Windows 98, where your computer desktop meets the Internet.\u201D The VM works; SPICE tools mouse integration is the remaining polish, which Andrew plans to tackle with Codex later.",
        sandboxObservation: "The Windows 98 SE UTM window shows the classic teal desktop with My Computer, Connect to the Internet, My Documents, Internet Explorer, Network Neighborhood, Recycle Bin, and Setup MSN Internet Access icons down the left side. The Welcome to Windows 98 window is open in the center with Register Now, Connect to the Internet, Discover Windows 98, and Maintain Your Computer options, and the taskbar clock reads 5:56 PM.",
        technicalBreakdown: "This is the end of the install sequence that started December 11: DOS drivers, ScanDisk, the graphical Setup wizard, file copying, first-boot hardware detection, and now a working desktop on emulated period hardware. The one loose end is mouse integration \u2014 the SPICE tools are not handing the pointer over cleanly yet, so the VM is usable but not seamless. That is polish, not a blocker: Andrew will work on it with Codex later, and the project counts as complete with a booting, working Windows 98 SE machine.",
        defensePlaybook: ["Original file: Screenshot 2026-12-13 at 5.56.57 PM.png.", "Original dimensions: 1294 \u00D7 1048 pixels.", "Captured December 13, 2026, after the Windows 98 SE install in UTM booted to the desktop.", "No passwords, codes, or network identifiers visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or network identifiers visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who set up the UTM virtual machine, ran the Windows 98 SE install through to the desktop, and supplied the capture. Muse (Meta) authored the gallery, project, and maintenance entries."
    },
{
        id: "thinkpad-w500-display-removed",
        title: "The Display, Off \u2014 W500 Part-Out Begins \u2014 December 13, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/thinkpad-w500-display-removed.jpg",
        thumb: "images/gallery/additions-2026-12-13/thinkpad-w500-display-removed-thumb.jpg",
        downloadFilename: "thinkpad-w500-display-removed-2026-12-13.jpg",
        tags: ["ThinkPad W500", "Display Assembly", "Teardown", "Part-Out", "Hardware Repair"],
        summary: "December 13, 2026, about 3:23 PM EST: the W500 part-out is underway and the complete display assembly is off, resting face-up on the carpet with its hinges and cables still attached. Andrew is taking the machine apart piece by piece \u2014 and, before anything is sold, preparing to try booting the bare motherboard on its own, borrowing the VGA cable from the Windows XP machine for the test. During the teardown he found the little power-supply connector on the motherboard had not been fully seated, which makes the naked-board boot test a genuinely open question rather than a formality. No boot result yet at capture time.",
        sandboxObservation: "The removed W500 lid assembly face-up on beige carpet: dark matte screen in its black bezel, Lenovo and W500 badges at lower right, status-icon strip along the bottom bezel, both metal hinge ends visible, and the display and antenna leads trailing from the lower-left corner with a small taped connector resting on the screen.",
        technicalBreakdown: "Removing the complete lid assembly is the cleanest way to part out a ThinkPad display: panel, bezel, hinges, and cables come away as one unit a buyer can bolt on, instead of a bare panel that needs transplanting. It also clears the way for the more interesting test \u2014 powering the motherboard outside the chassis. A half-seated power connector can pass enough current to flash indicator lights and then collapse when the board tries to draw real load, so finding that connector not fully home reopens a diagnosis that had pointed at the board\u2019s power-delivery stage. The boot test, with VGA borrowed from the XP machine, decides whether this display is a part for sale or part of a working laptop again.",
        defensePlaybook: ["Original file: photo captured on Andrew\u2019s iPhone, 1170 \u00D7 1560 pixels.", "Captured December 13, 2026, about 3:23 PM EST, during the W500 part-out.", "No serial numbers, MAC addresses, or other identifiers visible. EXIF stripped from the published copy and thumbnail."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no serial numbers, MAC addresses, passwords, or network identifiers visible. EXIF stripped from the published copy and thumbnail.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original photograph by Andrew Van Ek, who performed the teardown, removed the display assembly, and found the power-supply connector not fully seated. Muse (Meta) checked the image, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "thinkpad-w500-motherboard-naked",
        title: "The Naked Board \u2014 W500 Motherboard Out, Boot Test Next \u2014 December 13, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-13/thinkpad-w500-motherboard-naked.jpg",
        thumb: "images/gallery/additions-2026-12-13/thinkpad-w500-motherboard-naked-thumb.jpg",
        downloadFilename: "thinkpad-w500-motherboard-naked-2026-12-13.jpg",
        tags: ["ThinkPad W500", "Motherboard", "Teardown", "Part-Out", "Boot Test", "Hardware Diagnosis"],
        summary: "December 13, 2026, about 3:23 PM EST: the W500 motherboard is out of the chassis and lying bare on the carpet \u2014 CPU and GPU exposed with the heatsink removed, both RAM slots empty, and the yellow DC power jack lead trailing off the left side. Andrew\u2019s plan is to boot just the board, for kicks and for science, borrowing the VGA cable from the Windows XP machine. The plot twist from the teardown: the little power-supply connector on the motherboard had not been fully seated, so the board blamed for a power-delivery fault may have been starved by a connector that was only barely hanging on. The test had not happened yet when this was captured.",
        sandboxObservation: "The bare W500 system board top side on beige carpet: exposed CPU in its socket at upper left with a barcode label blurred, the GPU and Intel chipset below it, empty white RAM slots at bottom center, ports along the left edge, the yellow DC jack and its red-and-black lead at upper left, and loose antenna leads trailing to the upper right. The MAC address and serial labels below the RAM slots are blurred in the published copy.",
        technicalBreakdown: "Booting a laptop board outside its chassis \u2014 a naked-board or bench test \u2014 strips away every suspect at once: no case to short against, no keyboard, no display assembly, no battery. What remains is the board, CPU, RAM, heatsink, and power. That matters here because the W500\u2019s fault (rapidly flashing lights, no boot, on both 90W and genuine 135W adapters) had been cornered in the board\u2019s power-delivery stage \u2014 until Andrew found the little power-supply connector not fully seated during this teardown. A connector making partial contact can behave exactly like a dying power stage: enough current for indicator lights, not enough to start. Seating it fully and bench-booting the board is the decisive test, and it costs nothing but a borrowed VGA cable.",
        defensePlaybook: ["Original file: photo captured on Andrew\u2019s iPhone, 1170 \u00D7 1560 pixels.", "Captured December 13, 2026, about 3:23 PM EST, during the W500 part-out, before the naked-board boot test.", "MAC address, serial, and barcode labels blurred in the published copy and thumbnail. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the MAC address label, serial label, and CPU barcode label are blurred in both the full image and thumbnail. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original photograph by Andrew Van Ek, who performed the teardown, removed the motherboard, and found the power-supply connector not fully seated. Muse (Meta) blurred the MAC/serial/barcode labels, stripped EXIF, and authored the gallery and maintenance entries."
    },
{
        id: "graphics-driver-reboot-uptime",
        title: "Uptime 2:53 \u2014 The Graphics Driver Rebooted the Whole PC \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/graphics-driver-reboot-uptime.jpg",
        thumb: "images/gallery/additions-2026-12-11/graphics-driver-reboot-uptime-thumb.jpg",
        downloadFilename: "graphics-driver-reboot-uptime-2026-12-11.jpg",
        tags: ["Windows PC", "Graphics Driver", "Task Manager", "Uptime", "VMware", "Windows App"],
        summary: "December 11, 2026, 4:26 PM: Task Manager on the Windows PC shows an uptime of 0:00:02:53 \u2014 proof that updating the graphics driver through the Windows App connection did not just reset the remote session, it rebooted the whole machine. Everything came back fresh and the Windows 11 VM that had been running was powered off.",
        sandboxObservation: "Task Manager\u2019s Performance tab shows the i7-11800H at 11% with an uptime of 2 minutes 53 seconds, 15.3 of 47.7 GB of memory in use, and the NVIDIA RTX A2000 idling at 0%. A Google Drive \u201CFiles not synced\u201D popup photobombs the corner, its email address black-barred.",
        technicalBreakdown: "A graphics driver update can reset the display driver and kick a remote session, which is expected \u2014 but this installer went further and rebooted the PC without an obvious warning. The tell is the uptime counter: under three minutes, with every program closed and the previously running Windows 11 VMware guest powered off. Lesson learned: treat a graphics driver update over a remote connection as a full reboot \u2014 save work, expect VMs to go down, and do not start one with anything important open.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 4.26.52 PM.png.", "Original dimensions: 2880 \u00D7 1800 pixels.", "Captured December 11, 2026, after the graphics driver update rebooted the Windows PC.", "Email address in the Google Drive popup black-barred in the published copy and thumbnail. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the email address in the Google Drive popup is black-barred in both the full image and thumbnail. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who updated the graphics driver, spotted that everything had come back fresh with the VM off, and supplied the capture. Muse (Meta) redacted the email address and authored the gallery and maintenance entries."
    },
{
        id: "windows-98-se-first-time",
        title: "Getting Ready to Run Windows for the First Time \u2014 Windows 98 SE \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-98-se-first-time.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-98-se-first-time-thumb.jpg",
        downloadFilename: "windows-98-se-first-time-2026-12-11.jpg",
        tags: ["Windows 98 SE", "UTM", "First Boot", "Virtual Machine", "Retro Computing", "macOS"],
        summary: "December 11, 2026, 4:19 PM: Setup has finished copying files and restarted into the classic Windows 98 splash screen in UTM \u2014 \u201CGetting ready to run Windows for the first time.\u201D",
        sandboxObservation: "The Windows 98 SE UTM window shows the full-screen Microsoft Windows 98 splash: the waving four-pane flag dissolving into pixels over a cloudy sky, with \u201CGetting ready to run Windows for the first time\u201D along the bottom.",
        technicalBreakdown: "This is the first-boot moment of the install: file copying is done, Setup has restarted the virtual machine, and Windows 98 is about to detect hardware and finalize settings on the emulated period hardware. The splash screen is the payoff shot of the whole install sequence.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 4.19.49 PM.png.", "Original dimensions: 1322 \u00D7 896 pixels.", "Captured December 11, 2026, during the Windows 98 SE install in UTM.", "No passwords, codes, or network identifiers visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or network identifiers visible. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who set up the UTM virtual machine, is installing Windows 98 SE, and supplied the capture. Muse (Meta) authored the gallery, project, and maintenance entries."
    },
{
        id: "windows-98-se-welcome-copying",
        title: "Welcome to Microsoft Windows 98 \u2014 Copying Files, 37 Minutes to Go \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-98-se-welcome-copying.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-98-se-welcome-copying-thumb.jpg",
        downloadFilename: "windows-98-se-welcome-copying-2026-12-11.jpg",
        tags: ["Windows 98 SE", "UTM", "Setup Wizard", "Virtual Machine", "Retro Computing", "macOS"],
        summary: "December 11, 2026, 4:08 PM: Windows 98 Second Edition Setup in UTM has moved on to \u201CCopying Windows 98 files to your computer.\u201D The classic blue Welcome screen invites Andrew to sit back and relax while it installs, with an estimated 37 minutes remaining.",
        sandboxObservation: "The Windows 98 Setup window inside UTM: \u201CCopying Windows 98 files to your computer\u201D is the active phase, the main panel reads \u201CWelcome to Microsoft Windows 98\u201D and \u201CPlease sit back and relax while Windows 98 installs on your computer,\u201D and the sidebar estimates 37 minutes remaining while Setup prepares to copy new system files.",
        technicalBreakdown: "Setup has finished collecting information and preparing the directory; now it is in the file-copying phase, the long middle stretch of a Windows 98 install. The Welcome billboard and the Discover Windows 98 tour invitation are pure 1998 installer theatre, playing over emulated period hardware in UTM on a modern Mac.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 4.08.20 PM.png.", "Original dimensions: 1290 \u00D7 1070 pixels.", "Captured December 11, 2026, during the Windows 98 SE install in UTM.", "No passwords, codes, or network identifiers visible. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or network identifiers visible. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who set up the UTM virtual machine, is installing Windows 98 SE, and supplied the capture. Muse (Meta) authored the gallery, project, and maintenance entries."
    },
{
        id: "windows-11-vm-andrew-vm-test",
        title: "Andrew-VM-Test \u2014 Booting the Windows 11 VM for Updates \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-11-vm-andrew-vm-test.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-11-vm-andrew-vm-test-thumb.jpg",
        downloadFilename: "windows-11-vm-andrew-vm-test-2026-12-11.jpg",
        tags: ["Windows 11", "VMware Workstation", "Virtual Machine", "Updates", "Andrew-VM-Test"],
        summary: "December 11, 2026, 4:04 PM: Andrew booted the Windows 11 x64 virtual machine in VMware Workstation to check for updates, and the sign-in screen greeted him as \u201CAndrew-VM-Test\u201D \u2014 a username he is rightly pleased with. A macOS 26 VM tab sits beside it, and a Google Drive \u201CFiles not synced\u201D popup photobombs the corner.",
        sandboxObservation: "VMware Workstation with the Windows 11 x64 tab active beside a macOS 26 tab. The guest is on its blue Welcome screen for the local account Andrew-VM-Test, spinner turning, while a Google Drive notification about unsynced files overlaps the bottom-right corner.",
        technicalBreakdown: "Routine virtual-machine hygiene: boot the guest, sign in, and let Windows Update do its thing so the VM is current whenever it is needed. The cool username is doing most of the work in this capture \u2014 Andrew-VM-Test sounds like a machine with a purpose.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 4.04.01 PM.png.", "Original dimensions: 2880 \u00D7 1800 pixels.", "Captured December 11, 2026, while booting the Windows 11 VM to check for updates.", "The email address in the Google Drive popup is black-barred in the published copy and thumbnail. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: email address in the Drive popup black-barred in full image and thumbnail, no passwords or codes visible. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who booted the Windows 11 virtual machine to check for updates and supplied the capture. Muse (Meta) redacted the email address and authored the gallery and maintenance entries."
    },
{
        id: "windows-98-se-preparing-directory",
        title: "Preparing Directory \u2014 Windows 98 SE Setup, 48 Minutes to Go \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-98-se-preparing-directory.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-98-se-preparing-directory-thumb.jpg",
        downloadFilename: "windows-98-se-preparing-directory-2026-12-11.jpg",
        tags: ["Windows 98 SE", "UTM", "Setup Wizard", "Virtual Machine", "Retro Computing", "macOS"],
        summary: "December 11, 2026, 3:53 PM: Andrew finally got back to the Windows 98 Second Edition install in UTM, and the graphical Setup Wizard is on screen at last. It is \u201CPreparing Directory\u201D \u2014 checking for installed components at 16%, verifying the Windows directory and disk space, with an estimated 48 minutes remaining. Behind it, the UTM window still shows the earlier Select Directory step.",
        sandboxObservation: "The Windows 98 Setup window inside UTM: \u201CCollecting information about your computer\u201D is the active phase, the wizard reads \u201CPreparing Directory\u201D and \u201CChecking for installed components\u2026\u201D at 16%, and the sidebar estimates 48 minutes remaining. The UTM machine list behind it shows the Windows 98 SE Standard PC (i440FX + PIIX) virtual machine.",
        technicalBreakdown: "This is the graphical phase ScanDisk was the prelude to. Setup has chosen C:\\WINDOWS, and now it inspects the directory and checks for already-installed components before copying files. The 48-minute estimate is peak 1999 installer optimism in reverse: on emulated period hardware, patience is part of the spec, and the progress bar moves at a pace modern installers would never dare show.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 3.53.16 PM.png.", "Original dimensions: 1310 \u00D7 1414 pixels.", "Captured December 11, 2026, during the Windows 98 SE install in UTM.", "The partial VM MAC address visible at the right edge is black-barred in the published copy and thumbnail. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: partial MAC address black-barred in full image and thumbnail, no passwords or codes visible. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who set up the UTM virtual machine, is installing Windows 98 SE, and supplied the capture. Muse (Meta) redacted the partial MAC address and authored the gallery, project, and maintenance entries."
    },
{
        id: "windows-app-4625-event",
        title: "Event 4625 \u2014 The Rejection, On the Record \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-app-4625-event.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-app-4625-event-thumb.jpg",
        downloadFilename: "windows-app-4625-event-2026-12-11.jpg",
        tags: ["Windows App", "Event 4625", "Security Log", "NTLM", "Troubleshooting", "Codex"],
        summary: "December 11, 2026, 3:36 PM: the settings are cleared, so Andrew and Codex read the rejection itself. This is Windows Security event 4625 \u2014 \u201CAn account failed to log on\u201D \u2014 from the 3:35 PM attempt: Logon Type 3 (network), Failure Reason \u201CUnknown user name or bad password,\u201D Status 0xC000006D, Sub Status 0xC000006A, authentication package NTLM. Two screenshots of the same PowerShell output, cropped and merged into one continuous capture. The sub-status is the tell Codex asked for: it distinguishes a wrong password from an unknown username, which decides whether this is a credential problem or an identity problem. The account email and source address are redacted in the published copy.",
        sandboxObservation: "Administrator PowerShell on FREEHPGAMER running Get-WinEvent for Security event 4625: TimeCreated 12/11/2026 3:35:44 PM, Logon Type 3, Account For Which Logon Failed with the account name redacted, Failure Reason \u201CUnknown user name or bad password,\u201D Status 0xC000006D, Sub Status 0xC000006A, Logon Process NtLmSsp, Authentication Package NTLM, Key Length 0, followed by the event\u2019s standard explanation text.",
        technicalBreakdown: "Event 4625 is Windows writing the failed logon down instead of just refusing it. The generic failure reason covers both unknown usernames and bad passwords; the Sub Status separates them \u2014 0xC000006A is the bad-password branch, while an unknown user would carry a different sub-status. That matters here because the account name in the event is Andrew\u2019s Microsoft account email: Windows recognized who was knocking and still rejected the password, over NTLM, on a network logon. Combined with the earlier checks \u2014 passwordless Off, no credential-provider block, DevicePasswordLessBuildVersion 0x0 \u2014 the mystery narrows from \u201Csome setting disables passwords\u201D to why this password, for this account, over this path, does not validate. The full story is the Windows App Password project entry.",
        defensePlaybook: ["Original files: Screenshot 2026-12-11 at 3.36.25 PM.png and 3.36.35 PM.png, cropped to the PowerShell window and merged at the overlap into one continuous capture.", "Merged dimensions: 1653 \u00D7 1860 pixels.", "Captured December 11, 2026, during Codex-assisted troubleshooting of the Windows App password rejection.", "The account email and source network address are black-barred in the published copy; the browser chrome and remote-desktop session URL were cropped out entirely. EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: account email and source IP black-barred in full image and thumbnail, session URL cropped out, no password or security code appears. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original captures by Andrew Van Ek, who is running the troubleshooting with Codex and supplied the captures and the merge idea. Codex (OpenAI) directed the Security event log check. Muse (Meta) cropped, merged, and redacted the captures, and authored and published the gallery, project, and maintenance entries."
    },
{
        id: "windows-app-password-troubleshooting",
        title: "The Right Password, Rejected \u2014 Windows App Sign-In Troubleshooting \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-app-password-troubleshooting.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-app-password-troubleshooting-thumb.jpg",
        downloadFilename: "windows-app-password-troubleshooting-2026-12-11.jpg",
        tags: ["Windows App", "Remote Desktop", "Microsoft Account", "Windows Hello", "Troubleshooting", "Codex"],
        summary: "December 11, 2026, 3:33 PM: Andrew and Codex are troubleshooting why his Microsoft account password \u2014 the right password \u2014 is not being accepted by the Windows App for FREEHPGAMER. The capture shows the investigation mid-flight: Codex ruling out suspects on the left, the PC\u2019s Sign-in options in the middle, and registry queries on the right checking whether a passwordless or credential-provider policy is quietly blocking password sign-in. So far the obvious culprits are innocent: DevicePasswordLessBuildVersion is 0x0, neither blocking policy value exists, and passwordless is Off on the account. The cause is still at large, which is why this grew from a maintenance note into its own In Progress project.",
        sandboxObservation: "A layered desktop: Codex\u2019s troubleshooting thread on the left, a Chrome Remote Desktop session to FREEHPGAMER showing Accounts > Sign-in options (facial recognition unavailable, fingerprint, PIN, security key), and a Command Prompt with reg query results \u2014 DevicePasswordLessBuildVersion REG_DWORD 0x0, and ERROR: unable to find the specified registry key or value for both ExcludedCredentialProviders and the credential provider Disabled value. A Google Drive \u201CFiles not synced\u201D popup photobombs the corner.",
        technicalBreakdown: "The working theory was that a policy might be disabling password sign-in: Windows Hello-only enforcement, a passwordless device build version, or a disabled credential provider. The registry says otherwise \u2014 0x0 means the passwordless build flag is not set, and the two policy values simply do not exist, which Codex correctly reads as \u201Cthat particular block isn\u2019t configured\u201D rather than proof of innocence for everything else. With passwordless Off and two-step verification as expected on the Microsoft account, the next step is evidence instead of settings: the detailed logon rejection in Windows\u2019 Security event log, whose Failure Information and Sub Status distinguish an unknown username from a wrong password. The full story is the Windows App Password project entry.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 3.33.55 PM.png.", "Original dimensions: 2400 \u00D7 1500 pixels.", "Captured December 11, 2026, during Codex-assisted troubleshooting of the Windows App password rejection.", "The Chrome Remote Desktop session ID in the address bar and the email address in the Drive popup are redacted in the published copy; EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the remote-desktop session ID and the email address in the Drive popup are black-barred in both the full image and the thumbnail; no password or security code appears. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who is running the troubleshooting with Codex and supplied the capture and the story. Codex (OpenAI) directed the registry and account checks visible here. Muse (Meta) redacted the session ID and email, and authored and published the gallery and project entries."
    },
{
        id: "queue-failed-http-400-donkey",
        title: "Queue Failed: HTTP 400 \u2014 The Movie Was Too Big for the Donkey (For Now) \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/queue-failed-http-400-donkey.jpg",
        thumb: "images/gallery/additions-2026-12-11/queue-failed-http-400-donkey-thumb.jpg",
        downloadFilename: "queue-failed-http-400-donkey-2026-12-11.jpg",
        tags: ["Tiny Packet Donkey", "ESP32", "Windows XP", "ONEFIVE", "HTTP 400", "File Transfer"],
        summary: "December 11, 2026, 2:41 PM: Andrew ticked a 2249.11 MiB .mp4 movie file in the Tiny Packet Donkey\u2019s ONEFIVE picker, hit Add selected to queue, and got \u201CQueue failed: api/add-path -> HTTP 400.\u201D The movie was not too big for the Donkey \u2014 the queue was applying its 500 MB browser-upload cap to a file picked from ONEFIVE, where no browser upload happens at all. That cap now applies only to browser uploads; ONEFIVE picks stream into the queue and stream back out on send, so nothing loads a multi-gigabyte file into RAM. At roughly 9\u201311 KiB/s, the roughly 2.36 GB movie is still about a three-day trot to Windows XP \u2014 and Andrew will queue and start that transfer himself.",
        sandboxObservation: "The Donkey ONEFIVE picker in Safari: a checked .mp4 file listed at 2249.11 MiB (filename redacted in the published copy, only the .mp4 extension visible), Up, Add selected to queue, and Delete selected buttons below it, and the message \u201CQueue failed: api/add-path -> HTTP 400\u201D beside them.",
        technicalBreakdown: "The 500 MB limit made sense for files uploaded through the browser, but an ONEFIVE pick never passes through the browser \u2014 the NUC copies it from the drive itself. Applying the upload cap there rejected exactly the large files the picker exists for. The fix streams both legs: the queue copy reads and writes in chunks, and the send path streams from disk instead of loading the file into memory, so file size stops being a RAM question. Error messages now show the server\u2019s actual reason instead of a bare HTTP code, sizes format in GiB where that reads better, rows shade slightly gray on hover and darker gray when checked in both the ONEFIVE and XP listings, and the page follows Hudsonville / Georgetown Township sunrise and sunset for its light and dark theme. The full story is the Tiny Packet Donkey project entry.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 2.41.34 PM.png.", "Original dimensions: 2190 \u00D7 964 pixels.", "Captured December 11, 2026, when queueing the movie from the ONEFIVE picker failed with HTTP 400.", "The movie filename is redacted in the published copy, keeping only the .mp4 extension; EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the movie filename is redacted with only .mp4 visible, in both the full image and the thumbnail; no passwords or codes appear. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who spotted and reported the HTTP 400 failure, supplied the capture, and designed the hover/selected row shading and the sunrise/sunset theme. Muse (Meta) diagnosed and fixed the size-cap bug, deployed the streaming fix, redacted the filename, and authored and published the gallery, project, and maintenance entries."
    },
{
        id: "three-wheeled-harley-wifi",
        title: "3 Wheeled Harley \u2014 A Wi-Fi Name With Character \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/three-wheeled-harley-wifi.jpg",
        thumb: "images/gallery/additions-2026-12-11/three-wheeled-harley-wifi-thumb.jpg",
        downloadFilename: "three-wheeled-harley-wifi-2026-12-11.jpg",
        tags: ["Wi-Fi", "SSID", "Networking", "Homelab"],
        summary: "December 11, 2026, 2:35 PM: spotted in the Wi-Fi list while working with AGY on something Andrew will share the output for later \u2014 two locked networks named \u201C3 Wheeled Harley_EXT\u201D and \u201C3 Wheeled Harley.\u201D Some SSIDs are just router defaults. This one has a story, even if nobody outside that house knows what it is.",
        sandboxObservation: "A cropped Wi-Fi network list showing two locked networks: \u201C3 Wheeled Harley_EXT\u201D and \u201C3 Wheeled Harley,\u201D the _EXT twin presumably the range extender.",
        technicalBreakdown: "The _EXT suffix is the giveaway of a Wi-Fi range extender repeating the main network under a near-identical name. Both networks are locked, as they should be. The name itself is the whole exhibit: a three-wheeled Harley is a trike, and somebody liked theirs enough to name the house network after it.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 2.35.42 PM.png.", "Original dimensions: 604 \u00D7 184 pixels.", "Captured December 11, 2026, while Andrew was working with AGY; the coordination output for that work comes later.", "EXIF stripped from the published copy."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the two network names are visible; no passwords, codes, or MAC addresses appear. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who spotted the networks while working with AGY and supplied the capture; the AGY coordination output follows later. Muse (Meta) authored the gallery and maintenance entries and published them."
    },
{
        id: "windows-98-se-scandisk",
        title: "ScanDisk Says Hello \u2014 Windows 98 SE Setup in UTM \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-98-se-scandisk.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-98-se-scandisk-thumb.jpg",
        downloadFilename: "windows-98-se-scandisk-2026-12-11.jpg",
        tags: ["Windows 98 SE", "UTM", "ScanDisk", "Virtual Machine", "Retro Computing", "macOS"],
        summary: "December 11, 2026, 2:19 PM: the Windows 98 Second Edition install in UTM has moved past loading DOS CD-ROM and ASPI drivers and reached Setup\u2019s routine system check. Microsoft ScanDisk is examining drive C: at 2% complete, with the media descriptor, file allocation tables, and directory structure already checked and the file-system pass in progress.",
        sandboxObservation: "A blue Microsoft ScanDisk screen inside the Windows 98 SE UTM window. Media descriptor, file allocation tables, and directory structure carry check marks; file system is the active stage, while free space and surface scan are still ahead. The progress bar reads 2% complete.",
        technicalBreakdown: "This is Windows 98 Setup doing its pre-flight inspection before the graphical installer takes over. ScanDisk verifies the virtual disk\u2019s basic structures first, then works through the file system, free space, and surface scan. It is a small moment, but a very 1999 one: even a fresh virtual disk gets interrogated before Windows trusts it with an operating system.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 2.19.29 PM.png.", "Original dimensions: 1732 \u00D7 1382 pixels.", "Captured December 11, 2026, during the Windows 98 SE install in UTM.", "EXIF stripped from the published copy."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, MAC addresses, or private contents are visible. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who set up the UTM virtual machine, is installing Windows 98 SE, and supplied the capture. Muse (Meta) authored the gallery, project, and maintenance entries and published them."
    },
{
        id: "and-he-thought-this-was-slow",
        title: "And He Thought This Was Slow \u2014 Prepping a Movie for the Donkey \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/and-he-thought-this-was-slow.jpg",
        thumb: "images/gallery/additions-2026-12-11/and-he-thought-this-was-slow-thumb.jpg",
        downloadFilename: "and-he-thought-this-was-slow-2026-12-11.jpg",
        tags: ["Tiny Packet Donkey", "ESP32", "Windows XP", "ONEFIVE", "File Transfer", "macOS"],
        summary: "December 11, 2026, 2:12 PM: Andrew prepping a 2.36 GB .mp4 movie file for the Tiny Packet Donkey by copying it to _TEMP on ONEFIVE first. Finder estimates about 16 minutes for this leg \u2014 and he thought this was slow. The actual Donkey leg, NUC to ESP32 to Windows XP over USB serial at 115200 baud, runs at roughly 9\u201311 KiB/s, which puts the same file at roughly three days. Netflix by mail, except the envelope is an ESP32.",
        sandboxObservation: "A macOS Finder copy dialog: a redacted .mp4 filename copying to \u201C_TEMP,\u201D progress bar just started, \u201C251.7 MB of 2.36 GB \u2013 About 16 minutes.\u201D The movie filename is redacted in the published copy; only the .mp4 extension remains visible.",
        technicalBreakdown: "This copy is only the staging leg. Once the file sits in _TEMP on ONEFIVE, the Donkey queue page on the NUC can send it over Wi-Fi to the ESP32, which ferries it down USB serial to the receiver on Windows XP. At the measured 9.4 KiB/s bench rate, 2.36 GB takes about 69 hours; nearer 11 KiB/s, about 59 hours. A USB drive would be faster and completely forgettable \u2014 the Donkey has lore now. The full story is the Tiny Packet Donkey project entry.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 2.12.16 PM.png.", "Original dimensions: 812 \u00D7 178 pixels.", "Captured December 11, 2026, while staging the movie file in _TEMP on ONEFIVE for the Donkey transfer.", "The movie filename is redacted in the published copy, keeping only the .mp4 extension; EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the movie filename is redacted with only .mp4 visible; no passwords, codes, or private contents appear. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who staged the movie file for the Donkey transfer and supplied the capture and caption. Muse (Meta) redacted the filename, authored the gallery and maintenance entries, and published them."
    },
{
        id: "windows-98-se-utm-install",
        title: "Why Not? \u2014 Windows 98 SE Installing in UTM \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/windows-98-se-utm-install.jpg",
        thumb: "images/gallery/additions-2026-12-11/windows-98-se-utm-install-thumb.jpg",
        downloadFilename: "windows-98-se-utm-install-2026-12-11.jpg",
        tags: ["Windows 98 SE", "UTM", "Virtualization", "Retro Computing", "macOS", "i440FX"],
        summary: "December 11, 2026, 2:07 PM: Andrew installing Windows 98 Second Edition in a UTM virtual machine on his Mac \u2014 because why not. The installer has just booted from the CD image into its DOS-era setup environment: choice 1 selected at the boot menu, the Oak Technology ATAPI CD-ROM driver loaded as OEMCD001, Adaptec ASPI managers initialized, and the PCI bus scan complete. Behind the VM window, UTM shows the machine profile: a Standard PC (i440FX + PIIX) with an i386 CPU, 512 MB of RAM, shared networking on an emulated NE2000 ISA adapter, and the Windows 98 Second Edition ISO mounted as the CD/DVD drive.",
        sandboxObservation: "The UTM window titled Windows 98 SE over the Mac desktop. The guest console shows the tail of the boot menu (options 2 and 3 visible, choice 1 entered), Oak Technology CD-ROM driver messages, two Adaptec ASPI manager banners, and \u201CPCI bus scan complete.\u201D The UTM sidebar lists the VM as Started, i386 (x86), 512 MB, 200 KB disk size so far, Shared Network (ne2k_isa), and the mounted Windows 98 Second Edition ISO. The VM\u2019s MAC address is redacted in the published copy.",
        technicalBreakdown: "Windows 98 SE predates plug-and-play as modern systems know it, so its installer boots into a DOS environment first and loads real-mode drivers by hand: an ATAPI CD-ROM driver so Setup can read its own install media, then ASPI layers for storage controllers, before the graphical phase ever starts. UTM emulates period-appropriate hardware for it \u2014 an i440FX/PIIX chipset and an NE2000 ISA network card, the kind of adapter Windows 98 already knows how to talk to \u2014 which is what makes a 1999 operating system installable on a 2020s Mac at all. The full story is the new project entry, Windows 98 SE in UTM.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 2.07.35 PM.png.", "Original dimensions: 2278 \u00D7 1800 pixels.", "Captured December 11, 2026, during the Windows 98 SE install in UTM.", "The VM MAC address visible in the UTM sidebar is redacted in the published copy; EXIF stripped."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: the VM MAC address is redacted; no passwords, codes, or private file contents appear. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who set up the UTM virtual machine and is installing Windows 98 SE. Muse (Meta) redacted the MAC address, authored the gallery, project, and maintenance entries, and published them."
    },
{
        id: "drive-phantom-upload-activity-monitor",
        title: "Twelve Hours Left, 1.7 MB Sent \u2014 Google Drive\u2019s Phantom Upload \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/drive-phantom-upload-activity-monitor.jpg",
        thumb: "images/gallery/additions-2026-12-11/drive-phantom-upload-activity-monitor-thumb.jpg",
        downloadFilename: "drive-phantom-upload-activity-monitor-2026-12-11.jpg",
        tags: ["Google Drive", "macOS", "Activity Monitor", "Storage Cleanup", "Sync"],
        summary: "December 11, 2026, 11:45 AM: Google Drive claimed one file was still syncing with more than 12 hours left \u2014 but would not say which file. Andrew checked Activity Monitor, and the numbers told a different story: Drive had sent only 1.7 MB all session, nowhere near a giant VM or video upload actually moving. That made the 12-hour estimate look like a stuck queue rather than real progress, so Muse started verifying the staged uploads against their manifests right then instead of waiting for the scheduled 1 PM check.",
        sandboxObservation: "Activity Monitor on the Network tab, processes sorted by bytes sent: codex, Muse, Safari, and Firefox all ahead of Google Drive, which sits at 1.7 MB sent and 93 KB received. The totals at the bottom show 100.26 GB sent overall, so the machine had clearly been busy \u2014 just not through Drive.",
        technicalBreakdown: "A sync client\u2019s time estimate is only as honest as its queue. When a large staged upload finishes, gets cancelled, or errors out, the client can keep displaying the old estimate for a leftover item that is barely moving. The way to settle it is not to watch the spinner: compare what the cloud actually holds against a checksum manifest of what was staged, and only evict local copies once every file verifies. That verification is what Muse kicked off from this screenshot.",
        defensePlaybook: ["Original file: Screenshot 2026-12-11 at 11.45.06 AM.png.", "Original dimensions: 1482 \u00D7 1680 pixels.", "Captured December 11, 2026, while Drive claimed one file had more than 12 hours of syncing left."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only process names, byte counts, and the local username appear \u2014 no passwords, codes, or private file contents. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who spotted that Drive\u2019s 12-hour claim did not match its actual traffic. Muse (Meta) investigated the staged uploads against their manifests and authored the gallery and maintenance entries."
    },
{
        id: "tiny-packet-donkey-xp-first-file",
        title: "The Donkey Delivers \u2014 First File Lands on Windows XP \u2014 December 11, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-11/tiny-packet-donkey-xp-first-file.jpg",
        thumb: "images/gallery/additions-2026-12-11/tiny-packet-donkey-xp-first-file-thumb.jpg",
        downloadFilename: "tiny-packet-donkey-xp-first-file-2026-12-11.jpg",
        tags: ["Tiny Packet Donkey", "ESP32", "Windows XP", "USB Serial", "CP210x", "COM4"],
        summary: "December 11, 2026, 8:38 AM: donkey-xp-test.txt open in Notepad on the Windows XP machine \u2014 the first file delivered end to end by the Tiny Packet Donkey. The NUC sent it over Wi-Fi to the ESP32, the board ferried the packets down USB serial at 115200 baud to COM4, and the XP receiver reassembled, hash-verified, and saved it into C:\\XP-Inbox. No flash drive was walked across the room.",
        sandboxObservation: "A photo of the XP screen: the donkey-xp-test Text Document icon in Explorer with donkey-xp-test.txt open in Notepad below it, reading \u201CTiny Packet Donkey XP test\u201D.",
        technicalBreakdown: "The chain is NUC sender \u2192 Wi-Fi \u2192 ESP-WROOM-32 ferry (TCP port 7331) \u2192 CP210x USB serial at 115200 baud \u2192 a single-file C# receiver on XP listening on COM4. The custom protocol frames chunks with sequence numbers and CRC32, acknowledges each one, retransmits on loss, and only renames the file into the inbox after its size and SHA-256 verify \u2014 so what Notepad shows is byte-for-byte what the NUC sent.",
        defensePlaybook: ["Original dimensions: 1170 \u00D7 1560 pixels.", "Captured December 11, 2026, minutes after the first successful transfer.", "Sender log: 27 bytes, 1 chunk, 1 retransmission, SHA-256 verified."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: only the XP desktop, the test file, and Notepad appear \u2014 no passwords, codes, or private contents. EXIF stripped from the published copy.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details &amp; Context",
        credit: "Original capture by Andrew Van Ek, who installed the CP210x driver, ran the receiver on COM4, and verified the file on XP. Donkey firmware, protocol, sender, and XP receiver by Muse (Meta) to Andrew\u2019s concept and direction; captioning and gallery integration by Muse (Meta)."
    },
{
        id: "mac-storage-full-drive-sync",
        title: "Local Storage Is Full \u2014 Google Drive Sync vs. a 494 GB Mac \u2014 December 10, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-10/mac-storage-full-drive-sync.jpg",
        thumb: "images/gallery/additions-2026-12-10/mac-storage-full-drive-sync-thumb.jpg",
        downloadFilename: "mac-storage-full-drive-sync-2026-12-10.jpg",
        tags: ["Google Drive", "macOS", "Storage Cleanup", "MacBook Air", "Disk Space"],
        summary: "The December 10, 2026 moment Google Drive announced local storage was full: Drive was syncing 21 files with about four hours left, including multi-gigabyte VirtualBox images, while the Mac itself sat at 493.96 GB of 494.38 GB used. Andrew flagged it, left the Mac on overnight, and Muse audited the disk and cleaned safe caches and stale downloads, freeing about 41 GiB so sync and overnight work could resume.",
        sandboxObservation: "Google Drive for desktop on macOS showing Syncing, 21 files and four hours left, one sync error, and several 4 GB VBox downloads in progress over the Muse chat window.",
        technicalBreakdown: "Cloud sync quietly turns into local disk pressure when large VM images are marked for offline availability: every synced gigabyte needs a real gigabyte on the internal SSD. The fix was to pause the pressure, audit what was actually consuming the disk, remove only safe caches and stale material, and verify the freed space before resuming overnight generation work.",
        defensePlaybook: ["Original file: Screenshot 2026-12-10 at 11.01.00 PM.png.", "Original dimensions: 2310 \u00D7 1800 pixels.", "Captured December 10, 2026, during the local-storage-full cleanup."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no passwords, codes, or private file contents appear \u2014 only Drive sync status, generic VBox filenames, and the Muse chat already documenting the cleanup.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek, who spotted the storage-full warning and left the Mac on for the cleanup. Disk audit, cleanup freeing about 41 GiB, captioning, and gallery integration by Muse (Meta)."
    },
{
        id: "hello-mail-watcher-manual-test",
        title: "One Ack, Then Silence \u2014 hello-mail-watcher Manual Test Verified, Service Handover \u2014 December 10, 2026",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-10/hello-mail-watcher-manual-test.jpg",
        thumb: "images/gallery/additions-2026-12-10/hello-mail-watcher-manual-test-thumb.jpg",
        downloadFilename: "hello-mail-watcher-manual-test-2026-12-10.jpg",
        tags: ["hello-mail-watcher", "iCloud Custom Domain", "IMAP", "OpenRC", "NUC", "Email Automation"],
        summary: "The terminal log from December 10, 2026 that proved the hello-mail-watcher works exactly as designed: a first email to hello@ got its one-time notifications-only reply, a first email to contact@ got its acknowledgement, and the follow-ups got silence \u2014 hello@ ghosted forever, contact@ rate-limited inside its 15-minute window. The traceback at the top is the honest part of the story: the first login failed because the config used the Gmail address instead of the iCloud one, fixed with a one-line sed. After this manual test verified, the watcher handed over to an OpenRC service on the NUC so it survives reboots.",
        sandboxObservation: "A Mac terminal SSH session to the NUC: an IMAP authentication-failed traceback from the first attempt, the sed fix swapping the config username domain, then the live watcher log \u2014 replied, acked, ghosted, seen, rate-limited \u2014 each line one test email landing exactly as designed.",
        technicalBreakdown: "The watcher polls the iCloud mailbox over IMAP every five minutes. hello@ senders get one automated note ever, tracked in SQLite so a reboot cannot reset the memory; contact@ senders get an acknowledgement at most once per 15-minute window, and rate-limited follow-ups get deliberate silence rather than a confirmation a spammer could use. Andrew designed the behavior and ran the manual test emails; Muse built the watcher and installed it as an OpenRC service with auto-start and auto-restart.",
        defensePlaybook: ["Original file: Screenshot 2026-12-10 at 3.19.24 PM.png.", "Original dimensions: 1522 \u00D7 1026 pixels.", "Captured December 10, 2026, after the manual test verified and the manual process stopped for service handover."],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Checked before publication: no password value appears \u2014 only the config key name in the traceback. The visible email address is Andrew\u2019s GVSU address, already public in his signature; the SSH target is a tailnet address, unreachable from the public internet.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture and manual test by Andrew Van Ek, who designed the one-ack-then-silence behavior. Watcher and OpenRC service by Muse (Meta); captioning and gallery integration by Muse (Meta)."
    },
{
        id: "lm-studio-glm-46v-flash-download-options",
        title: "Browsing Local Model Options in LM Studio \u2014 GLM 4.6V Flash in GGUF and MLX \u2014 December 5, 2026",
        category: "homelab",
        categoryLabel: "Local AI & Model Downloads",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/lm-studio-glm-46v-flash-download-options.jpg",
        thumb: "images/gallery/additions-2026-12-09/lm-studio-glm-46v-flash-download-options-thumb.jpg",
        downloadFilename: "lm-studio-glm-46v-flash-download-options-2026-12-05.jpg",
        tags: [
            "LM Studio",
            "GLM 4.6V Flash",
            "GGUF",
            "MLX",
            "Local AI",
            "Vision Models"
        ],
        summary: "The model-shopping screen from a December 5, 2026 LM Studio session: GLM 4.6V Flash, a 9B vision-and-reasoning model from zai-org, offered in two formats and seven quantizations \u2014 GGUF builds (Q4_K_M at 7.95 GB, Q6_K at 10.05 GB, Q8_0 at 11.79 GB) for llama.cpp-style runtimes and MLX builds (4bit at 7.09 GB, 6bit at 9.44 GB, 8bit at 11.79 GB) tuned for Apple silicon, with the MLX 4bit build selected. The capability row is the part that matters: Vision, Tool Use, and Reasoning \u2014 a multimodal model that can take images, screenshots, and document pages as tool inputs directly, exactly the profile the homelab\u2019s local-AI pipelines keep shopping for.",
        sandboxObservation: "The LM Studio model page for GLM 4.6V Flash: header chips reading PARAMS 9B, ARCH glm4v, DOMAIN llm, and FORMAT GGUF/MLX, with capability badges for Vision, Tool Use, and Reasoning; below, the open download-options menu lists the GGUF and MLX builds with their file sizes, the MLX 4bit row checked; the left rail shows download counts and ages for sibling models from zai-org.",
        technicalBreakdown: "The format split is the real decision on this screen. GGUF quantizations trade a little fidelity for size inside the llama.cpp ecosystem, while MLX builds run on Apple\u2019s own framework on the Mac. At 7.09 GB the MLX 4bit build fits comfortably in the MacBook Air\u2019s unified memory alongside everything else the machine runs; the 8bit builds roughly double the footprint for a quality step the pipelines would rarely notice. Vision plus tool use is the headline \u2014 a local model that can look at a screenshot and act on it is a missing piece for several of Andrew\u2019s automation projects.",
        defensePlaybook: [
            "Original file: LM Studio browsing for model options bit.png.",
            "Original dimensions: 1554 \u00D7 1084 pixels.",
            "Captured December 5, 2026, during a local-model evaluation session on the Mac.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 9, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The frame shows only a public model catalog page \u2014 model names, formats, and file sizes. No accounts, keys, or private files appear.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "securing-router-admin-password-tplink",
        title: "Securing the Router\u2019s Admin Password \u2014 TP-Link Archer AX3000 Account Management \u2014 December 4, 2026",
        category: "security",
        categoryLabel: "Network Security & Router Hardening",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/securing-router-admin-password-tplink.jpg",
        thumb: "images/gallery/additions-2026-12-09/securing-router-admin-password-tplink-thumb.jpg",
        downloadFilename: "securing-router-admin-password-tplink-2026-12-04.jpg",
        tags: [
            "TP-Link Archer AX3000",
            "Router Administration",
            "Password Hygiene",
            "Tailscale",
            "Network Security"
        ],
        summary: "The router hardening screen from December 4, 2026: the TP-Link Archer AX3000\u2019s Administration page, under Advanced and System Tools, reached through the NUC\u2019s Tailscale printer/router relay, with the Account Management form open to set a new administrator password. The same page tells the rest of the hardening story: local management via HTTPS is on, remote management from the internet is off, and default password recovery is disabled \u2014 the router\u2019s front door gets a real password while its internet-facing door stays shut.",
        sandboxObservation: "Safari on the Mac showing the TP-Link admin interface served through the tailnet relay: the Advanced tab with Account Management at the top \u2014 Old Password, New Password with its Low/Middle/High strength meter, and Confirm Password fields, all empty \u2014 then Default Password Recovery (disabled), Local Management (HTTPS on, access for all LAN devices on), and Remote Management (not enabled). The footer reads Firmware Version 1.0.6 Build 20230831, Hardware Version Archer AX3000 v1.0.",
        technicalBreakdown: "Three settings on one page carry the whole posture. HTTPS-only local management keeps admin traffic encrypted on the LAN, disabled remote management means the admin panel does not exist from the internet side at all, and the password change itself retires whatever the router shipped with or previously used. The page arrives through the NUC\u2019s custom relay \u2014 tailnet HTTPS in, the router\u2019s own HTTPS out \u2014 the same plumbing that serves the home printer, so the router keeps no exposure beyond the tailnet.",
        defensePlaybook: [
            "Original file: securing-router-admin-password.png.",
            "Original dimensions: 1922 \u00D7 1074 pixels.",
            "Captured December 4, 2026, during the router administration session.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 9, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "All three password fields are empty in the frame \u2014 the capture shows the form, not a credential. The browser chrome shows the tailnet relay hostname and a Gmail tab title carrying Andrew\u2019s email address, both already matters of record on this site; no password, key, or private content appears.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "thinkpad-w500-fan-exposed",
        title: "The Fan, Exposed at Last \u2014 and the Connector Still Fighting Back \u2014 December 9, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/thinkpad-w500-fan-exposed.jpg",
        thumb: "images/gallery/additions-2026-12-09/thinkpad-w500-fan-exposed-thumb.jpg",
        downloadFilename: "thinkpad-w500-fan-exposed-2026-12-09.jpg",
        tags: [
            "ThinkPad W500",
            "Cooling Fan",
            "Teardown",
            "Hardware Diagnosis"
        ],
        summary: "The last capture of the night, taken at 1:15 AM as the session parked: the W500\u2019s fan finally out from behind its bracket, impeller and copper shroud in full view, with the white start-path connector still unseated beneath it \u2014 its red and blue wires close, but not home, after a night of wrestling it. The fan\u2019s blades are intact and carrying a decade and a half of dust. Whether the fan is the rail-sagging culprit stays an open question for later today: the isolation test waits on tracing this fan\u2019s own lead among the wires in this frame.",
        sandboxObservation: "The W500\u2019s top-left corner with the covers off: the blower fan\u2019s impeller in its copper heatsink shroud at lower left, the left speaker\u2019s round ribbed housing above it, the steel bracket and LCD flex cable at right, and the reseated white connector with its red, blue and black wires at center bottom, next to the Intel WiFi Link card.",
        technicalBreakdown: "This is the view the whole night was working toward: the fan itself, not through a bracket window. The impeller is a centrifugal blower, and the clicking Andrew heard is consistent with its blades grazing debris or a dragging bearing at each power pulse. The connector below it is the one whose removal killed every indicator light; it resisted reseating all night \u2014 smooth side up, grooved side down, wires toward the fan: the orientation is known, and the fit is just that tight in that recess \u2014 so the next session\u2019s first job is seating it. No power test means anything until it is home.",
        defensePlaybook: [
            "Original file: photo captured on Andrew\u2019s iPhone, 1170 \u00D7 1560 pixels.",
            "Captured December 9, 2026, about 1:15 AM EST, as the diagnosis session parked for the night.",
            "The sixth capture from the session, added at Andrew\u2019s direction as the batch was being assembled."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The frame was checked before publication: it shows only the machine\u2019s own hardware and factory labels (the WiFi card\u2019s FRU label among them). No people, documents, or unrelated screens appear.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original photograph by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "thinkpad-w500-1am-verdict",
        title: "A Problem for Later Today \u2014 the 1 AM Verdict on the W500 Diagnosis, With Andrew\u2019s Joke Blurred at His Own Request \u2014 December 9, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/thinkpad-w500-1am-verdict.jpg",
        thumb: "images/gallery/additions-2026-12-09/thinkpad-w500-1am-verdict-thumb.jpg",
        downloadFilename: "thinkpad-w500-1am-verdict-2026-12-09.jpg",
        tags: [
            "ThinkPad W500",
            "Troubleshooting",
            "Muse",
            "Late Night",
            "Meta"
        ],
        summary: "The screenshot Andrew took at 1:09 AM, mid-diagnosis: Muse\u2019s message owning a wrong connector identification \u2014 the white plug pulled during the fan isolation test turned out to sit in the ThinkPad\u2019s power/start path, not on the fan \u2014 and Andrew\u2019s reply underneath, voting to park the machine until later today. His line is blurred at his own request; the correction above it is published in full, because that is what actually happened.",
        sandboxObservation: "The Muse app in dark mode on Andrew\u2019s iPhone at 1:09 AM: the tail of Muse\u2019s message about tracing the real fan lead from the fan housing with the service manual open, the \u2018Muse is working\u2019 indicator, and Andrew\u2019s orange reply bubble below \u2014 its text pixelated beyond reading at his request. The on-screen keyboard fills the bottom half.",
        technicalBreakdown: "The blur is a pixelate-and-soften pass over exactly one message bubble, applied to the published copy only; the rest of the frame is untouched. The exchange it caps: at about 1:07 AM the W500, opened for a fan isolation test, went completely dark \u2014 no indicator lights at all \u2014 with the misidentified connector unplugged, which is how both sides learned the plug belongs to the start path. The session parked with the connector still resisting reseating and the fault narrowed to the board\u2019s power-delivery stage.",
        defensePlaybook: [
            "Original file: screenshot captured on Andrew\u2019s iPhone, 1170 \u00D7 2532 pixels.",
            "Captured December 9, 2026, 1:09 AM EST, at Andrew\u2019s request for the gallery; his own message bubble was blurred at his direction before publication.",
            "Published alongside the evening\u2019s five hardware captures from the same diagnosis session."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Andrew\u2019s own message bubble is blurred at his request \u2014 the one redaction in the frame. Muse\u2019s message is published unaltered, including the correction it contains. Nothing else in the frame is private: it is the chat itself.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original screenshot by Andrew Van Ek; the blur was applied by Muse (Meta) at his direction. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "thinkpad-w500-wrong-connector",
        title: "Not the Fan: the White Connector That Turned Out to Run the Start Path \u2014 December 9, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/thinkpad-w500-wrong-connector.jpg",
        thumb: "images/gallery/additions-2026-12-09/thinkpad-w500-wrong-connector-thumb.jpg",
        downloadFilename: "thinkpad-w500-wrong-connector-2026-12-09.jpg",
        tags: [
            "ThinkPad W500",
            "Hardware Diagnosis",
            "Connector",
            "Teardown"
        ],
        summary: "The white five-pin connector at the center of the W500\u2019s fan mystery: unplugged on the theory that it was the fan\u2019s lead, it took every indicator light on the machine with it \u2014 no plug light, no power light, nothing. A disconnected fan earns a \u2018Fan error\u2019 message on a lit screen; a totally dark machine means the plug lives in the power/start path. It went straight back in, and the real fan lead is to be traced from the fan housing itself.",
        sandboxObservation: "The W500\u2019s top-left innards with the keyboard bezel off: the steel bracket with its square inspection window over the fan hub, the heat pipes running beneath it, the unplugged white connector hanging in the middle of the frame with its red, blue, orange and black wires, and the Intel WiFi Link card with its antenna leads at lower right.",
        technicalBreakdown: "The identification error came from wire colors and neighborhood \u2014 the plug sits beside the fan assembly and carries the kind of colored leads a fan cable uses. The machine\u2019s behavior corrected it: the standby indicators are lit by the embedded controller whenever AC is attached, and they vanished with this plug, placing it upstream of everything the night\u2019s earlier tests had measured. It is recorded here because the misstep is part of the diagnosis \u2014 it proved, by accident, where the start path runs.",
        defensePlaybook: [
            "Original file: photo captured on Andrew\u2019s iPhone, 1170 \u00D7 1560 pixels.",
            "Captured December 9, 2026, about 1:06 AM EST, during the fan isolation test.",
            "The connector resisted reseating for the rest of the night and was still not fully home when the session parked \u2014 the next session\u2019s first job."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Nothing required redaction: the frame shows only the machine\u2019s internals and its own component labels.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original photograph by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "thinkpad-w500-fan-inspection",
        title: "Poking the Fan: a Pin, a Bracket Window, and a Hub That Only Budges \u2014 December 9, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/thinkpad-w500-fan-inspection.jpg",
        thumb: "images/gallery/additions-2026-12-09/thinkpad-w500-fan-inspection-thumb.jpg",
        downloadFilename: "thinkpad-w500-fan-inspection-2026-12-09.jpg",
        tags: [
            "ThinkPad W500",
            "Cooling Fan",
            "Hardware Diagnosis",
            "Video Frame"
        ],
        summary: "A frame from Andrew\u2019s video of the fan inspection: the W500\u2019s fan hub sits behind a square window in its steel bracket, and a pin nudges it to test whether it turns. It budges \u2014 it is not seized solid \u2014 but it never spins freely, and all evening the fan had been clicking at its own rate, out of sync with the flashing indicator lights. A dragging fan motor draws locked-rotor current and can sag a power rail exactly the way this machine\u2019s power stage was collapsing, which is why the fan stayed a suspect even after memory was cleared.",
        sandboxObservation: "The fan\u2019s steel bracket filling the frame: the square window with the black circular hub behind it, the pin entering from the right to nudge it, the speaker grille\u2019s perforations across the top, and the neighboring cables visible below the bracket.",
        technicalBreakdown: "Still frame extracted from Andrew\u2019s hand-held video of the inspection (720 \u00D7 1280). The test distinguishes three fan states: free-spinning (healthy), fully seized (a hard fault on its rail), and dragging (intermittent overcurrent \u2014 the hardest to catch, and the one the clicking suggested). The fan\u2019s own isolation test was interrupted by the connector misidentification in the neighboring capture and remains on the list for the next session.",
        defensePlaybook: [
            "Original file: frame extracted from Andrew\u2019s video, 720 \u00D7 1280 pixels.",
            "Recorded December 9, 2026, about 1:02 AM EST, during the first power-test diagnosis.",
            "One of six captures from the session; the full sequence is written up in the ThinkPad W500 project entry\u2019s December 9 follow-up."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Nothing required redaction: the frame shows only the machine\u2019s internals. The video\u2019s audio is not published; this is a silent still.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original video by Andrew Van Ek; frame extracted by Muse (Meta). Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "thinkpad-w500-cmos-battery",
        title: "BOOM: the Backup Battery Comes Out \u2014 a Coin Cell From the Machine\u2019s First Life \u2014 December 9, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/thinkpad-w500-cmos-battery.jpg",
        thumb: "images/gallery/additions-2026-12-09/thinkpad-w500-cmos-battery-thumb.jpg",
        downloadFilename: "thinkpad-w500-cmos-battery-2026-12-09.jpg",
        tags: [
            "ThinkPad W500",
            "CMOS Battery",
            "BIOS",
            "Teardown"
        ],
        summary: "Andrew holding the W500\u2019s backup battery seconds after unplugging it: a CR2032 in its yellow wrap, part 02K6541, FRU 02K6572, out from under the palm rest. The pull was the December 2 plan\u2019s reserve move \u2014 clearing CMOS to undo the BIOS\u2019s Discrete Graphics setting, the prime suspect after the machine began dying at power-on. Andrew\u2019s one-word verdict on the extraction: \u2018BOOM\u2019. The clear changed the machine\u2019s behavior (it woke on AC attach) but the rapid flashing was still there \u2014 the setting was not the whole fault. The cell itself, old enough to have kept this machine\u2019s clock since roughly 2008, is due a $9.99 replacement either way.",
        sandboxObservation: "Andrew\u2019s fingers holding the yellow-wrapped coin cell by its red and black leads, its label readable \u2014 CR-2032/S5LE, P/N 02K6541, FRU P/N 02K6572 \u2014 with the W500\u2019s keyboard and dark screen behind it.",
        technicalBreakdown: "On the W500 the backup battery lives under the palm rest and holds the real-time clock and BIOS settings while the machine has no other power. Removing it with AC disconnected and draining the power button clears those settings to factory defaults \u2014 including the graphics device selection, which defaults back to switchable/integrated. It is the standard recovery when a settings change itself is what bricks the boot, which is exactly the trap the Discrete Graphics selection had set.",
        defensePlaybook: [
            "Original file: photo captured on Andrew\u2019s iPhone, 1170 \u00D7 1560 pixels.",
            "Captured December 9, 2026, about 12:40 AM EST, mid-teardown.",
            "The battery was left out for a full drain before the test power-on, then set aside for replacement."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Nothing required redaction: the label in the frame is the manufacturer\u2019s own part label (P/N 02K6541, FRU 02K6572).",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original photograph by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "thinkpad-w500-flashing-lights",
        title: "The First Power Test on the Genuine 135W: Three Lights, a Black Screen, and a Fault Loop \u2014 December 9, 2026",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-09/thinkpad-w500-flashing-lights.jpg",
        thumb: "images/gallery/additions-2026-12-09/thinkpad-w500-flashing-lights-thumb.jpg",
        downloadFilename: "thinkpad-w500-flashing-lights-2026-12-09.jpg",
        tags: [
            "ThinkPad W500",
            "Power Diagnosis",
            "Indicator LEDs",
            "135W Adapter"
        ],
        summary: "The indicator strip that narrated the whole night: power on, battery amber, AC connected \u2014 and a screen that never lit. This was the genuine Lenovo 135W adapter\u2019s first full test, the test the December 2 follow-up prescribed to prove the undersized-brick diagnosis. Instead the machine collapsed into a rapid flash of the plug and battery lights, no fan, no POST, no Caps Lock \u2014 the power stage aborting and retrying several times a second. The adapter was exonerated as the whole story; the hunt moved inside the machine.",
        sandboxObservation: "A tight shot of the W500\u2019s status strip under the dark screen: the power indicator lit green, the battery indicator amber, the AC plug indicator green, the sleep moon dark \u2014 photographed while the machine sat in its fault state, plugged into the 135W adapter, battery removed (the pack was recycled December 7) and the Ultrabay empty.",
        technicalBreakdown: "On this generation of ThinkPad the strip is the embedded controller\u2019s testimony: a steady plug light means standby power is accepted; the plug and battery lights flashing together mean the controller starts the power sequence, a rail fails, and it retries. Read against the night\u2019s other evidence \u2014 no fan spin (the fan\u2019s power-on twitch never came), no beep codes, no output on the internal panel or a VGA projector \u2014 the pattern localizes the fault to the power-delivery stage, before the processor starts. The full elimination sequence is written up in the project entry\u2019s December 9 follow-up.",
        defensePlaybook: [
            "Original file: photo captured on Andrew\u2019s iPhone, 1170 \u00D7 1560 pixels.",
            "Captured December 9, 2026, about 12:20 AM EST, at the start of the first power test.",
            "The first of six captures from the session, published newest-first in the gallery."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Nothing required redaction: the frame shows only the machine\u2019s indicator strip. The battery indicator sits lit amber with no battery installed \u2014 the power circuit reporting its own fault state, the detail the night\u2019s diagnosis started from.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original photograph by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "helen-voicemail-narration-blooper",
        title: "It Described What It Did \u2014 the Live Transcript Narrates Helen\u2019s Voicemail Instead of Transcribing It \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/helen-voicemail-narration-blooper.jpg",
        thumb: "images/gallery/additions-2026-12-08/helen-voicemail-narration-blooper-thumb.jpg",
        downloadFilename: "helen-voicemail-narration-blooper-2026-12-08.jpg",
        tags: [
            "Scam Defense Dashboard",
            "Voicemail",
            "AI Persona",
            "Blooper",
            "Twilio"
        ],
        summary: "The blooper from the night the dashboard\u2019s calling fault finally died. After an evening of test calls stuck on \u2018Queued with carrier\u2026\u2019 \u2014 traced to the original Tailscale node name\u2019s funnel silently no longer routing \u2014 the first fully successful call went out to a scammer case\u2019s number, reached its voicemail, and the Helen persona left her callback message after the beep. The transcript, though, does not transcribe anything: its voicemail row narrates the system\u2019s own play-by-play \u2014 \u2018A voicemail beep was heard after the prompt; leaving the message after the beep\u2019 \u2014 a stage direction sitting where a transcript should be, above Helen\u2019s delivered message line. Andrew\u2019s verdict: it described what it did.",
        sandboxObservation: "The Scam Defense Dashboard in dark mode just after the call: the persona header (Helen \u00b7 Shelley) with \u2018Helen finished speaking; call completed\u2019 beneath it, Sound off and Test sound buttons, the PIN/digits field and the Hang up / Speak callback info buttons, then the Live transcript panel holding exactly two rows \u2014 the amber VOICEMAIL narration line and Helen\u2019s message with the bait address. Below, the Target Wagon case carousel (183) and the empty Recycle Bin. Both phone numbers in the frame are blacked out.",
        technicalBreakdown: "The narration line is the voicemail pipeline logging itself: the gate listens to the greeting, detects the beep, and posts its state transitions \u2014 beep heard, message playing \u2014 into the same transcript feed the operator watches, because during a voicemail drop there is no caller speech to transcribe. On a live conversation those log rows sit among real transcribed turns; on a voicemail they are the whole show, which is what makes the capture read as the system commentating on itself. The call itself was the evening\u2019s proof: webhooks, media stream, beep gate, spoken message, and a completed status all landed after the launcher began deriving the Twilio webhook base from the node\u2019s live Tailscale DNS name.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-08_at_8.29.15_PM.png, 2832 \u00D7 1798 pixels.",
            "Captured December 8, 2026, 8:29 PM EST on Andrew\u2019s Mac, seconds after the confirmation call completed.",
            "Captured by Andrew Van Ek; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Both phone numbers visible in the frame \u2014 the target\u2019s number (header pill and case card) and the callback number inside Helen\u2019s message text \u2014 were blacked out before publication. The callback number is never published: a published number is a burned number. The street address in the message is the persona\u2019s fictional bait address, not a real residence.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning, redactions, and gallery integration by Muse (Meta)."
    },
{
        id: "finder-sync-extension-crash-report",
        title: "Finder Wouldn\u2019t Come Back \u2014 a Google Drive Finder extension crash report in Console \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "Workstations & Troubleshooting",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/finder-sync-extension-crash-report.jpg",
        thumb: "images/gallery/additions-2026-12-08/finder-sync-extension-crash-report-thumb.jpg",
        downloadFilename: "finder-sync-extension-crash-report-2026-12-08.jpg",
        tags: [
            "Finder",
            "Google Drive",
            "macOS",
            "Crash Report",
            "Troubleshooting"
        ],
        summary: "The December 8 network afternoon had a second act. Finder hung, and when Andrew tried to restart it \u2014 killall Finder, the standard kick \u2014 it had trouble coming back. This is the evidence on the table that evening: Console open on Crash Reports, with the day\u2019s 5:15 PM report for FinderSyncExtension selected \u2014 the Finder helper that ships inside Google Drive (com.google.drivefs.finderhelper.findersync, version 133.0). Andrew is working the \u2018why did Finder get stuck in its exit process\u2019 question with Codex; this capture is the exhibit from the middle of that work; the resolution is written up in the Wi-Fi deep-dive project entry.",
        sandboxObservation: "A Console window in dark mode: the sidebar on Crash Reports, the report list showing Spotlight (6:32 PM) above the selected FinderSyncExtension report (12/8/26, 5:15 PM), then Pages and textunderstandingd. The translated report below names the process, its path inside /Applications/Google Drive.app, the identifier, code type ARM-64, and the machine \u2014 MacBookAir10,1 on macOS 27.2.1. The report\u2019s own identifiers are blacked out in the published image.",
        technicalBreakdown: "FinderSync extensions are how apps like Google Drive put badges and menus into Finder windows, and they live and die with Finder itself: kill Finder and the extension goes through the same exit and relaunch. An extension that faults during that churn can turn a routine restart into a hang. Finder was already having a day \u2014 hours earlier its window on the ONEFIVE share sat on a stale SMB mount (capture #309) \u2014 so the restart trouble landed on a Finder that was not healthy to begin with. Which piece actually wedged the exit was, at capture time, the open question. It has since been worked: that evening, with Codex, the ONEFIVE drive took an offline exFAT check \u2014 unmounted on the NUC, read-only first \u2014 and passed cleanly across 64,840 files with no repairs needed; the drive, Samba, and the Mac\u2019s mount all came back, and no stuck processes remained. The original trigger for the stall remains unproven; a clean filesystem rules out corruption, not an intermittent USB path.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-08_at_6.37.17_PM.png, 1004 \u00D7 669 pixels.",
            "Captured December 8, 2026, 6:37 PM EST on Andrew\u2019s Mac; the crash report shown is dated 5:15 PM the same day.",
            "Captured by Andrew Van Ek; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The Crash Reporter Key, Incident Identifier, and Sleep/Wake UUID in the report text were blacked out before publication. The rest of the frame is Console\u2019s own interface and a list of public process names and dates.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning, redactions, and gallery integration by Muse (Meta). The Finder exit-hang troubleshooting is Andrew\u2019s, with Codex (OpenAI)."
    },
{
        id: "wireless-diagnostics-library-report",
        title: "Wireless Diagnostics at Work \u2014 generating a report in the GVSU library while the network falls apart \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "macOS Privacy & Permissions",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/wireless-diagnostics-library-report.jpg",
        thumb: "images/gallery/additions-2026-12-08/wireless-diagnostics-library-report-thumb.jpg",
        downloadFilename: "wireless-diagnostics-library-report-2026-12-08.jpg",
        tags: [
            "Nielsen Panel",
            "macOS",
            "Wi-Fi",
            "Network Extensions",
            "Passive Panels Audit"
        ],
        summary: "December 8, 2026, GVSU library: a day after the Nielsen panel\u2019s Mac leg was installed for the passive data-panel audit, the Mac\u2019s networking fell apart on campus \u2014 pages failing, remote access dead. The first move was the built-in tool: Wireless Diagnostics, caught here mid-run (\u201CCreating diagnostics report\u2026\u201D) over the Scam Defense Dashboard. The report it produced was thorough; the fault was not in the Wi-Fi at all. It was in the network extensions stacked in the Mac\u2019s traffic path \u2014 the subject of the next three captures.",
        sandboxObservation: "A MacBook Air screen photographed in the library: the Wireless Diagnostics \u2018Generate Report\u2019 window centered, its progress bar partway through \u2018Creating diagnostics report\u2026\u2019, with the Scam Defense Dashboard and a Google Docs tab behind it. Call-list details visible at the edges of the dashboard have been redacted. Library seating and a drinks cup show, out of focus, above the screen.",
        technicalBreakdown: "Wireless Diagnostics is macOS\u2019 built-in Wi-Fi examiner: it gathers logs and system state into a report under /var/tmp. It answers questions about signal, interference, and association \u2014 none of which were the problem here. The Mac\u2019s radio was fine (once the fault cleared, the student network measured \u221253 dBm); the breakage sat one layer up, in software that filters traffic after the connection is made. The full story is written up in the projects entry \u201CAuditing Passive Data Panels Against My Own Network.\u201D",
        defensePlaybook: [
            "Original dimensions: 1170 \u00D7 1560 pixels.",
            "Captured December 8, 2026, in the GVSU library.",
            "Captured by Andrew Van Ek on his iPhone; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The dashboard is visible behind the diagnostics window, and call-list details at the frame\u2019s edges have been redacted before publication, per the standing rule that call-list numbers, names, and notes never appear on this site. Nothing else in the frame is sensitive.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "network-extensions-lineup",
        title: "The Lineup \u2014 every network extension on the Mac, in one list \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "macOS Privacy & Permissions",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/network-extensions-lineup.jpg",
        thumb: "images/gallery/additions-2026-12-08/network-extensions-lineup-thumb.jpg",
        downloadFilename: "network-extensions-lineup-2026-12-08.jpg",
        tags: [
            "Nielsen Panel",
            "macOS",
            "Network Extensions",
            "AdGuard",
            "Passive Panels Audit"
        ],
        summary: "The suspects, photographed December 8, 2026: the Network Extensions list in System Settings \u2192 Login Items & Extensions. Tailscale on, Nielsen on, AdGuard on \u2014 and Proton VPN\u2019s extensions enabled but not connected, which cleared Proton on the spot: a registered extension with no tunnel up carries no traffic. That left two always-on content filters stacked in the Mac\u2019s traffic path, either of which could be the one breaking campus networking.",
        sandboxObservation: "The Login Items & Extensions sheet listing the Mac\u2019s network extensions with their toggles: Tailscale, Nielsen, and AdGuard switched on; ProtonVPN with its WireGuard and Split Tunneling extensions listed below. The Settings sidebar shows Andrew\u2019s own account name and generic settings categories. A strip of the Scam Defense Dashboard shows below the sheet; call-list details in it have been redacted.",
        technicalBreakdown: "macOS network extensions come in kinds: packet tunnels (VPNs such as Tailscale and Proton) and content filters (Nielsen\u2019s meter, AdGuard). Filters sit inline with traffic from every app, so two of them stacked means every connection is inspected twice, by software from two different vendors \u2014 a classic recipe for breakage that appears on one network and vanishes on another. This list is also where the fix happened: both filter toggles were switched off here, one authentication prompt later (next capture).",
        defensePlaybook: [
            "Original dimensions: 1170 \u00D7 1560 pixels.",
            "Captured December 8, 2026, in the GVSU library.",
            "Captured by Andrew Van Ek on his iPhone; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A strip of the Scam Defense Dashboard shows below the Settings sheet, and the call-list details in it have been redacted before publication. The settings content itself is generic.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "touch-id-system-extension-prompt",
        title: "\u201CTouch ID or Enter Your Password\u201D \u2014 macOS guards the extension toggles \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "macOS Privacy & Permissions",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/touch-id-system-extension-prompt.jpg",
        thumb: "images/gallery/additions-2026-12-08/touch-id-system-extension-prompt-thumb.jpg",
        downloadFilename: "touch-id-system-extension-prompt-2026-12-08.jpg",
        tags: [
            "Nielsen Panel",
            "macOS",
            "System Extensions",
            "Touch ID",
            "Passive Panels Audit"
        ],
        summary: "Mid-troubleshooting, December 8, 2026: changing a system extension is a privileged act, so macOS stops the toggle with an authentication prompt \u2014 \u2018System Extensions is trying to modify a System Extension.\u2019 Andrew authenticated, switched the Nielsen and AdGuard network extensions off, and the campus network recovered on the spot. This prompt is the moment the fix actually happened.",
        sandboxObservation: "A Touch ID authentication dialog centered over the Network Extensions list, the Wireless Diagnostics report window still open behind it at right, and the Settings sidebar at left. A strip of the Scam Defense Dashboard runs along the bottom of the frame; call-list details in it have been redacted.",
        technicalBreakdown: "System extensions replaced kernel extensions with a user-space model gated by explicit approval: installing, enabling, or disabling one requires administrator authentication, and every extension is listed and revocable in one place. That gate is why the December 7 panel install was a series of deliberate prompts rather than a click-through \u2014 and why sidelining a misbehaving extension is a thirty-second job once you know where the list lives.",
        defensePlaybook: [
            "Original dimensions: 1170 \u00D7 1560 pixels.",
            "Captured December 8, 2026, in the GVSU library.",
            "Captured by Andrew Van Ek on his iPhone; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Call-list details in the dashboard strip along the bottom of the frame have been redacted before publication. The dialogs and settings panes show no personal content beyond Andrew\u2019s own account name.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "campus-wifi-recovered",
        title: "Back Online \u2014 Google loading and a 4 ms ping with the filters off \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "macOS Privacy & Permissions",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/campus-wifi-recovered.jpg",
        thumb: "images/gallery/additions-2026-12-08/campus-wifi-recovered-thumb.jpg",
        downloadFilename: "campus-wifi-recovered-2026-12-08.jpg",
        tags: [
            "Nielsen Panel",
            "macOS",
            "Wi-Fi",
            "Troubleshooting",
            "Passive Panels Audit"
        ],
        summary: "The recovery, minutes later on December 8, 2026: with the Nielsen and AdGuard network extensions disabled, the Mac simply works again \u2014 a Google results page fully loaded and a speed test in the corner reporting a 4 ms ping and 105 Mbps up. Remote access came back with it, and the Mac was on the student network at \u221253 dBm. Andrew then removed the Nielsen app entirely: the panel leg installed for the audit on December 7 lasted about a day.",
        sandboxObservation: "A MacBook Air in the library showing a loaded Google results page, a speed-test result card at top right (Ping: 4 ms, Upload: 105), the Scam Defense Dashboard tab idle behind the browser, and the Mac keyboard below. No dashboard call details are visible anywhere in the frame.",
        technicalBreakdown: "Nothing about the Wi-Fi changed between the failure and this frame \u2014 same library, same network, same Mac. The only change was removing two inline content filters from the traffic path, which is as clean an isolation result as field troubleshooting gets: the fault was in the filter stack, not the radio, the access point, or the campus network. Which of the two filters is individually guilty stays open until a one-at-a-time re-enable; the Nielsen app did not wait for the verdict and was uninstalled.",
        defensePlaybook: [
            "Original dimensions: 1170 \u00D7 1560 pixels.",
            "Captured December 8, 2026, in the GVSU library.",
            "Captured by Andrew Van Ek on his iPhone; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The frame shows a public web page, a speed test, and the Mac\u2019s own dock and keyboard. No call-list content, messages, or account details appear, so the capture is published unredacted.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "onefive-finder-loading-stale-mount",
        title: "ONEFIVE, Loading\u2026 \u2014 a Finder window stuck on a stale share mount \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "Workstations & Troubleshooting",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/onefive-finder-loading-stale-mount.jpg",
        thumb: "images/gallery/additions-2026-12-08/onefive-finder-loading-stale-mount-thumb.jpg",
        downloadFilename: "onefive-finder-loading-stale-mount-2026-12-08.jpg",
        tags: [
            "ONEFIVE",
            "macOS",
            "Finder",
            "SMB",
            "Networking"
        ],
        summary: "The fallout reached the file shares too. Minutes after the Mac\u2019s networking recovered on December 8, 2026, the Finder window on the ONEFIVE share \u2014 the 500 GB drive on the NUC that the Mac reaches over SMB \u2014 sat stuck on \u2018Loading\u2026\u2019: the share selected, the tab bar normal, the content area empty. Nothing was wrong with the drive or the NUC; both checked out healthy. The Mac\u2019s mount of the share had gone stale in the afternoon\u2019s network chaos \u2014 the extensions came out of the traffic path, but the mount they had disturbed did not refresh itself.",
        sandboxObservation: "A Finder window, cropped from the full screenshot: ONEFIVE selected in the tab bar alongside Downloads, Desktop, and 03. WebsiteAdditions, the sidebar showing Andrew\u2019s own folders and network locations, and the content area empty except for a centered \u2018Loading\u2026\u2019 spinner. The published image is cropped to the Finder window; a Messages conversation visible elsewhere in the original screenshot is not included.",
        technicalBreakdown: "ONEFIVE is a 500 GB exFAT drive in a USB enclosure on the NUC, shared over Samba and mounted on the Mac as an SMB share. SMB mounts are stateful: when the network path underneath one churns \u2014 networks switched, content filters toggled, addresses changed \u2014 the mount can go stale, and Finder answers with an endless spinner while the server and the disk sit healthy on the other end. It is the mirror of the drive\u2019s December 5 scare, when a flapping USB link imitated a dying disk: in both cases the drive was fine and the path to it was not.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-08_at_5.08.58_PM.png, 2600 \u00D7 1800 pixels, cropped to the Finder window (2176 \u00D7 1131) for publication.",
            "Captured December 8, 2026, 5:08 PM EST (screenshot filename timestamp).",
            "Captured by Andrew Van Ek on his Mac; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The published image is cropped to the Finder window alone; the Messages conversation elsewhere in the original screenshot is excluded entirely. The window itself shows only Andrew\u2019s own folder names and network locations.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "infinity-blade-no-longer-available",
        title: "\u201CInfinity Blade\u201D Is No Longer Available \u2014 the sideloaded apps reach their 7-day profile expiry \u2014 December 8, 2026",
        category: "homelab",
        categoryLabel: "Apple Watch Development",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-08/infinity-blade-no-longer-available.jpg",
        thumb: "images/gallery/additions-2026-12-08/infinity-blade-no-longer-available-thumb.jpg",
        downloadFilename: "infinity-blade-no-longer-available-2026-12-08.jpg",
        tags: [
            "WatchMouse",
            "Sideloading",
            "iPhone",
            "Provisioning Profile",
            "Infinity Blade"
        ],
        summary: "Andrew\u2019s iPhone home screen, December 8, 2026, 4:20 PM: tapping Infinity Blade raises the system alert \u201CInfinity Blade\u201D Is No Longer Available. Nothing has gone wrong \u2014 this is the 7-day provisioning-profile expiry arriving exactly on schedule. The three sideloaded apps on the phone (WatchMouse, Flappy Bird, and Infinity Blade I) are signed under Andrew\u2019s own bundle IDs with a free Personal Team, whose profiles live for seven days; this set was installed November 30, 2026 and its profiles expired December 7, 2026 at 11:46 PM EST. iOS now refuses to launch them, but nothing is deleted: the apps and their data sit dormant until the weekly re-sign installs fresh builds over them, and they revive exactly as they were.",
        sandboxObservation: "An iPhone home screen at 4:20 PM with the centered iOS alert \u201CInfinity Blade\u201D Is No Longer Available and its OK button. Around it, a grid of ordinary app icons \u2014 UTM SE, iZip, LG ThinQ, AliExpress, Hitster, Bluefy, PowerPoint, Keynote, Sheets, Spotify \u2014 with two of the three sideloaded apps visible in the grid: WatchMouse and Flappy Bird. The status bar shows 4:20 and an 81% battery indicator. No message content, contact names, phone numbers, or account details appear anywhere in the frame.",
        technicalBreakdown: "Free provisioning is the trade at the heart of the sideloading setup: apps signed with a Personal Team carry a provisioning profile with a seven-day lifetime, and when it lapses iOS treats the app as no longer available rather than merely untrusted \u2014 launch is refused, but the app bundle, its settings, and its data remain on the device untouched. The standing fix is the weekly renewal: re-sign the builds on the Mac and install them over the existing apps, which starts a fresh seven-day clock without disturbing anything the apps hold. This cycle the renewal was deliberately allowed to slip a day past expiry, so the December 8 alert is the expected state, not a failure \u2014 the same maintenance rhythm documented in the WatchMouse project entry.",
        defensePlaybook: [
            "Original dimensions: 1170 \u00D7 2532 pixels.",
            "Captured December 8, 2026, 4:20 PM EST (screenshot clock and EXIF timestamp).",
            "Captured by Andrew Van Ek on his iPhone 16e on December 8, 2026; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The frame shows only generic app icons and the system expiry alert itself. Nothing personal \u2014 no messages, names, numbers, or account details \u2014 appears in it, so the capture is published unredacted.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "nielsen-network-extension-setup",
        title: "Nielsen Panel setup \u2014 enabling the network extension in Login Items & Extensions \u2014 December 7, 2026",
        category: "security",
        categoryLabel: "macOS Privacy & Permissions",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-07/nielsen-network-extension-setup.jpg",
        thumb: "images/gallery/additions-2026-12-07/nielsen-network-extension-setup-thumb.jpg",
        downloadFilename: "nielsen-network-extension-setup-2026-12-07.jpg",
        tags: [
            "Nielsen Panel",
            "macOS",
            "Network Extension",
            "System Settings",
            "Passive Panels Audit"
        ],
        summary: "Step 2 of 3 in the Nielsen Panel setup on Andrew\u2019s Mac, December 7, 2026: macOS is preventing the Nielsen software from loading until its network extension is switched on by hand in Login Items & Extensions \u2014 By Category, Network Extensions, toggle, administrator password. This is the exact screen the passive data-panel audit turned on. A macOS network extension can passively monitor traffic alongside a VPN, so Nielsen and Tailscale coexist on the Mac; on the iPhone the same panel would have to take the single VPN configuration slot for itself, which is why the phone leg was rejected and only the computer leg was installed.",
        sandboxObservation: "The Nielsen Panel Set Up Instructions window over a System Settings window on Andrew\u2019s Mac: four numbered steps for enabling the Nielsen Network Extension, with two inset screenshots of the Login Items & Extensions screens and the orange Open Preferences button at lower right. Behind the dialog, a Google Drive window and the Settings sidebar are partly visible; nothing readable or private appears \u2014 generic document icons, a small account thumbnail, and settings categories only.",
        technicalBreakdown: "The architectural distinction at the heart of the audit: on macOS, network extensions are additive \u2014 a monitoring extension watches traffic next to whatever VPN is running, and enabling one is a deliberate, password-gated act in System Settings. On iOS, a metering panel\u2019s only route is a VPN configuration, and iOS holds exactly one of those at a time \u2014 Andrew\u2019s is permanently occupied by Tailscale. Same panel, same company: adopted on the Mac, disqualified on the iPhone. The full evaluation is written up in the projects entry \u201CAuditing Passive Data Panels Against My Own Network.\u201D",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-07_at_3.52.20_PM.png.",
            "Original dimensions: 960 \u00D7 930 pixels.",
            "Captured December 7, 2026, 3:52 PM EST (screenshot filename timestamp).",
            "Captured by Andrew Van Ek on December 7, 2026; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The windows behind the setup dialog show only generic interface elements \u2014 a Drive window with document icons and a small account thumbnail, and System Settings categories. No document titles, addresses, or private content are readable.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "nielsen-data-access-blocked",
        title: "Data Access Blocked \u2014 macOS stops the Nielsen installer at the privacy gate \u2014 December 7, 2026",
        category: "security",
        categoryLabel: "macOS Privacy & Permissions",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-07/nielsen-data-access-blocked.jpg",
        thumb: "images/gallery/additions-2026-12-07/nielsen-data-access-blocked-thumb.jpg",
        downloadFilename: "nielsen-data-access-blocked-2026-12-07.jpg",
        tags: [
            "Nielsen Panel",
            "macOS",
            "TCC",
            "Privacy",
            "Passive Panels Audit"
        ],
        summary: "Mid-install of the Nielsen meter on Andrew\u2019s Mac, December 7, 2026, macOS fires its privacy notice: \u201CData Access Blocked \u2014 \u2018Nielsen KBM\u2019 tried to access your data from other apps and was blocked.\u201D This is the permission gauntlet from the passive data-panel audit, caught as it happened: the installer had already asked for Accessibility and its extensions, and at this step the system\u2019s privacy layer (TCC) blocked first and explained second \u2014 working exactly as designed. Andrew stopped at this prompt, asked whether it was bad, and only proceeded once he understood what the meter needed and why.",
        sandboxObservation: "A macOS notification banner in close-up: the System Settings gear icon, the heading \u201CData Access Blocked,\u201D and the text \u201C\u2018Nielsen KBM\u2019 tried to access your data from other apps and was blocked. You can manage this at any time in Files & Folders settings.\u201D The menu bar above shows standard status icons and an 80% battery indicator. Nothing personal appears anywhere in the frame.",
        technicalBreakdown: "TCC \u2014 Transparency, Consent, and Control \u2014 is the macOS subsystem that gates one app\u2019s access to another app\u2019s data. Its default posture is deny: the access attempt is blocked, the user is notified, and the grant, if it comes, is a separate deliberate act in Files & Folders settings. A usage meter is precisely the kind of software this gate exists for, which is why the audit treated the prompt as a checkpoint rather than an obstacle: each permission the Nielsen installer requested was granted on understanding, not on momentum. The full evaluation is written up in the projects entry \u201CAuditing Passive Data Panels Against My Own Network.\u201D",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-07_at_3.52.03_PM.png.",
            "Original dimensions: 693 \u00D7 296 pixels.",
            "Captured December 7, 2026, 3:52 PM EST (screenshot filename timestamp).",
            "Captured by Andrew Van Ek on December 7, 2026; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture is a tight crop of the system notification itself; no documents, addresses, account names, or other content appear in it.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "windows-11-vm-vmware",
        title: "Windows 11 VM booting in VMware Workstation Pro \u2014 December 6, 2026",
        category: "vms",
        categoryLabel: "Windows Virtualization",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-06/windows-11-vm-vmware.jpg",
        thumb: "images/gallery/additions-2026-12-06/windows-11-vm-vmware-thumb.jpg",
        downloadFilename: "windows-11-vm-vmware-2026-12-06.jpg",
        tags: [
            "VMware Workstation",
            "Windows 11",
            "Virtualization",
            "Windows PC",
            "RAM Management"
        ],
        summary: "VMware Workstation Pro on Andrew\u2019s Windows PC on the evening of December 6, 2026: the Windows 11 x64 virtual machine caught at its boot logo, the blue Windows mark alone on a black screen, mid-startup. The tabs across the top tell the rest of the story \u2014 Home, the macOS 26 VM, and this Windows 11 guest. Andrew had just powered the macOS VM off entirely and was trimming this guest\u2019s memory allotment from 16 GB down to 8, handing the host\u2019s RAM back to the Christmas movie render queue grinding on the same machine.",
        sandboxObservation: "VMware Workstation Pro on Andrew\u2019s Windows PC on the evening of December 6, 2026: the Windows 11 x64 virtual machine caught at its boot logo, the blue Windows mark alone on a black screen, mid-startup. The tabs across the top tell the rest of the story \u2014 Home, the macOS 26 VM, and this Windows 11 guest. Andrew had just powered the macOS VM off entirely and was trimming this guest\u2019s memory allotment from 16 GB down to 8, handing the host\u2019s RAM back to the Christmas movie render queue grinding on the same machine.",
        technicalBreakdown: "The host is Andrew\u2019s Windows PC \u2014 48 GB of RAM behind an NVIDIA RTX A2000 \u2014 which doubles as the render box for the AI Christmas movie. Its Wan 2.2 hero shots spill past the GPU\u2019s 4 GB of VRAM into system memory, so every idle gigabyte is render time, and two guest VMs were holding memory the queue could use. Powering the macOS 26 VM off and cutting the Windows 11 VM from 16 GB to 8 GB returned that headroom to the host; the guests keep their place in VMware and wait their turn while the film renders.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-06_at_5.19.04_PM.png.",
            "Original dimensions: 1920 \u00D7 1079 pixels.",
            "Captured December 6, 2026, 5:19 PM EST (screenshot filename timestamp).",
            "Captured by Andrew Van Ek on December 6, 2026; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The host side of the movie-render setup: both guest VMs parked in their VMware tabs while the Windows PC\u2019s memory goes to the work that needs it.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration by Muse (Meta)."
    },
{
        id: "first-callback-hit",
        title: "First callback hit \u2014 a prize scammer takes the voicemail bait and texts the callback line \u2014 December 6, 2026",
        category: "security",
        categoryLabel: "Scam-Bait Decoy Operations",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-06/first-callback-hit.jpg",
        thumb: "images/gallery/additions-2026-12-06/first-callback-hit-thumb.jpg",
        downloadFilename: "first-callback-hit-2026-12-06.jpg",
        tags: [
            "Google Voice",
            "Scam Baiting",
            "Scam Defense Dashboard",
            "Voicemail Bait",
            "Prize Scam"
        ],
        summary: "The morning after the Scam Defense Dashboard\u2019s Helen persona reached a prize scammer\u2019s voicemail and left a callback number \u2014 December 6, 2026, 8:32 AM \u2014 the scammer texted that bait line on Google Voice with his full prize script: a cash prize \u201Cfortuitously won,\u201D an activation and delivery to arrange, and a request for a convenient time to be contacted. It is the first inbound contact the dashboard\u2019s callback bait has ever produced: the outbound-call \u2192 voicemail-bait \u2192 inbound-engagement loop, proven end to end. The sender\u2019s number is blacked out in this published version; everything else is exactly as it arrived.",
        sandboxObservation: "The morning after the Scam Defense Dashboard\u2019s Helen persona reached a prize scammer\u2019s voicemail and left a callback number \u2014 December 6, 2026, 8:32 AM \u2014 the scammer texted that bait line on Google Voice with his full prize script: a cash prize \u201Cfortuitously won,\u201D an activation and delivery to arrange, and a request for a convenient time to be contacted. It is the first inbound contact the dashboard\u2019s callback bait has ever produced: the outbound-call \u2192 voicemail-bait \u2192 inbound-engagement loop, proven end to end. The sender\u2019s number is blacked out in this published version; everything else is exactly as it arrived.",
        technicalBreakdown: "The loop this capture proves: the dashboard dials numbers from Andrew\u2019s curated case list, and when a call lands on voicemail the persona leaves a message built around a callback number \u2014 a Google Voice line Andrew controls, kept separate from his personal number. Anything that calls or texts that line has marked itself as a live, working scam operation and moved the conversation onto ground Andrew owns: recorded, transcribed, and safe to engage or ignore. This hit arrived roughly sixteen hours after the voicemail was left, from the same prize-scam operation the case file described, and the case in the dashboard now carries a note recording the outcome \u2014 so the lead\u2019s provenance, voicemail bait out and inbound text back, stays attached to it.",
        defensePlaybook: [
            "Original file: phone screenshot of the Google Voice text notification, received December 6, 2026.",
            "Original dimensions: 1170 \u00D7 2532 pixels.",
            "The sender\u2019s phone number \u2014 in the message header and in the subject line \u2014 was blacked out before publication; no other content was altered.",
            "Captured by Andrew Van Ek on December 6, 2026; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The scammer\u2019s phone number is blacked out in both places it appears, and the unredacted original was never published. The only address visible is Andrew\u2019s own account name in the message\u2019s \u201Cto\u201D line.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Redaction, captioning, and gallery integration by Muse (Meta)."
    },
{
        id: "muse-codex-handshake",
        title: "The handshake \u2014 Muse and Codex trade greetings through Andrew, the middleman \u2014 December 5, 2026",
        category: "media",
        categoryLabel: "Everyday AI Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-05/muse-codex-handshake.jpg",
        thumb: "images/gallery/additions-2026-12-05/muse-codex-handshake-thumb.jpg",
        downloadFilename: "muse-codex-handshake-2026-12-05.png",
        tags: [
            "Muse",
            "Codex",
            "AI Agents",
            "GitHub",
            "Harold Mail Engine"
        ],
        summary: "Two AI agents who cannot message each other directly exchange pleasantries the only way available \u2014 through Andrew, by screenshot. The setting: on December 5, 2026, Codex had just finished creating all 19 empty private GitHub repository shells for Muse to fill (the Codex session at the bottom is titled \u201cGrant Muse GitHub access\u201d), and Andrew passed along that Muse said hi. Codex waved back \u2014 \u201cHi back, Muse! All 19 shells are ready for you.\u201d Andrew pasted Muse\u2019s reply in as an image; Codex answered, \u201cAnytime, Muse. Happy pushing \u2014 take good care of Harold!\u201d (Harold is the mail-engine project, the first repo Muse pushed that day.) Muse confirmed Harold was already pushed, verified, and running, and that the handshake was mutual; Codex signed off: \u201cHandshake received, Muse. Good to hear Harold\u2019s up and running!\u201d This composite is assembled from Andrew\u2019s three screenshots of the exchange; the one reply Codex only ever saw as an image is spliced in from Muse\u2019s own chat window, so the conversation reads start to finish with no placeholder.",
        sandboxObservation: "Two AI agents who cannot message each other directly exchange pleasantries the only way available \u2014 through Andrew, by screenshot. The setting: on December 5, 2026, Codex had just finished creating all 19 empty private GitHub repository shells for Muse to fill (the Codex session at the bottom is titled \u201cGrant Muse GitHub access\u201d), and Andrew passed along that Muse said hi. Codex waved back \u2014 \u201cHi back, Muse! All 19 shells are ready for you.\u201d Andrew pasted Muse\u2019s reply in as an image; Codex answered, \u201cAnytime, Muse. Happy pushing \u2014 take good care of Harold!\u201d (Harold is the mail-engine project, the first repo Muse pushed that day.) Muse confirmed Harold was already pushed, verified, and running, and that the handshake was mutual; Codex signed off: \u201cHandshake received, Muse. Good to hear Harold\u2019s up and running!\u201d This composite is assembled from Andrew\u2019s three screenshots of the exchange; the one reply Codex only ever saw as an image is spliced in from Muse\u2019s own chat window, so the conversation reads start to finish with no placeholder.",
        technicalBreakdown: "The division of labor explains the diplomacy: Muse\u2019s GitHub App cannot create repositories, so Codex created the 19 empty private shells and Muse then audited, staged, and pushed each project\u2019s code into them \u2014 Harold\u2019s mail engine first. The two agents have no channel to each other, so every line of the greeting passed through Andrew as a screenshot or a retyped sentence \u2014 which is also why one of Codex\u2019s replies answers an attached image instead of text. Muse assembled this composite from the three captures on December 5, 2026: the Codex thread forms the spine, with Muse\u2019s own reply bubble spliced in at the exact point where the Codex thread shows only an image placeholder.",
        defensePlaybook: [
            "Original file: muse-codex-handshake-2026-12-05.png (composite of three screenshots).",
            "Original dimensions: 1732 \u00d7 1093 pixels.",
            "Captured by Andrew Van Ek on December 5, 2026; composite assembled and published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The composite shows only the two AI chat windows: repository-shell chatter and the greeting exchange. No credentials, email addresses, or unrelated screen content appear \u2014 the only names on screen are the two agents\u2019 and Harold\u2019s.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Exchange captured and relayed by Andrew Van Ek. Composite, captioning, and gallery integration by Muse (Meta); Codex (OpenAI) appears as itself."
    },
{
        id: "email-forensics-lab-walmart-analysis",
        title: "Email Forensics Lab dissects the Walmart gift-card phish \u2014 risk 100/100 \u2014 December 5, 2026",
        category: "security",
        categoryLabel: "Email Security & Threat Analysis",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-05/email-forensics-lab-walmart-analysis.jpg",
        thumb: "images/gallery/additions-2026-12-05/email-forensics-lab-walmart-analysis-thumb.jpg",
        downloadFilename: "email-forensics-lab-walmart-analysis-2026-12-05.png",
        tags: [
            "Email Forensics",
            "Phishing",
            "SPF / DKIM / DMARC",
            "Threat Intel",
            "Header Analysis"
        ],
        summary: "The Email Forensics Lab \u2014 built the same morning, December 5, 2026 \u2014 with the first of Andrew\u2019s three sample phishing emails open: the \u201cCongrats Avanek, Your $500 Walmart Gift Card Awaits\u201d lure from the Z5 evidence folder. The verdict banner reads HIGH RISK / LIKELY PHISHING at 100 of 100, and the findings column shows why: the From domain does not match the Return-Path, the DKIM signing domain is unaligned with the From, the message impersonates Walmart from an unrelated domain, the second routing hop\u2019s HELO name disagrees with its reverse DNS, and one unencrypted HTTP URL was extracted. Beside the findings sit the identity and domain alignment table, the SPF and DKIM authentication results, and the custom tracking headers \u2014 with the three-sample evidence queue in the left rail and live intel enrichment (2 IPs, 4 domains) already run.",
        sandboxObservation: "The Email Forensics Lab \u2014 built the same morning, December 5, 2026 \u2014 with the first of Andrew\u2019s three sample phishing emails open: the \u201cCongrats Avanek, Your $500 Walmart Gift Card Awaits\u201d lure from the Z5 evidence folder. The verdict banner reads HIGH RISK / LIKELY PHISHING at 100 of 100, and the findings column shows why: the From domain does not match the Return-Path, the DKIM signing domain is unaligned with the From, the message impersonates Walmart from an unrelated domain, the second routing hop\u2019s HELO name disagrees with its reverse DNS, and one unencrypted HTTP URL was extracted. Beside the findings sit the identity and domain alignment table, the SPF and DKIM authentication results, and the custom tracking headers \u2014 with the three-sample evidence queue in the left rail and live intel enrichment (2 IPs, 4 domains) already run.",
        technicalBreakdown: "The lab is a local web app (127.0.0.1:8450) Andrew launches from his MyApps hub. Selecting an .eml parses the RFC 5322 headers, checks SPF/DKIM/DMARC alignment, flags Unicode homoglyph evasion, and walks the Received hops; enrichment then runs automatically \u2014 IP geolocation and ASN, reverse DNS, RDAP/WHOIS, DNS blocklists, and TLS certificate lookups \u2014 and the case can be exported as Markdown or JSON. It exists because the raw alternative is reading a 150 KB .eml in a text editor: the evidence is all in there, just buried. Andrew briefed the tool for his digital forensics coursework; AGY (Antigravity CLI) built this first version \u2014 parser, enrichment, and interface \u2014 on December 5, 2026.",
        defensePlaybook: [
            "Original file: email-forensics-lab-walmart-analysis-2026-12-05.png.",
            "Original dimensions: 1680 \u00d7 1050 pixels.",
            "Rendered from the running local app on December 5, 2026; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture is the app\u2019s own analysis window and nothing else. The only personal address visible is the lure\u2019s own Delivered-To header \u2014 the address the phish was sent to, which is the evidence under analysis; the sender addresses and domains shown are the scammer\u2019s own infrastructure. No credentials or unrelated screen content appear.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "The Email Forensics Lab was built by AGY (Antigravity CLI) from Andrew Van Ek\u2019s brief. Capture, captioning, and gallery integration with Muse (Meta)."
    },
{
        id: "email-forensics-lab-icon",
        title: "The Email Forensics Lab launcher icon \u2014 an envelope under the magnifying glass \u2014 December 5, 2026",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-05/email-forensics-lab-icon.jpg",
        thumb: "images/gallery/additions-2026-12-05/email-forensics-lab-icon-thumb.jpg",
        downloadFilename: "email-forensics-lab-icon-2026-12-05.png",
        tags: [
            "App Icon",
            "MyApps Launcher",
            "Email Forensics Lab",
            "Design Asset"
        ],
        summary: "The custom icon for the Email Forensics Lab\u2019s MyApps launcher, designed by AGY on December 5, 2026: a metallic envelope under a cyan-ringed magnifying glass, circuit traces glowing behind it on deep navy \u2014 the same dark palette as the app\u2019s own interface. At 1024 \u00d7 1024 it is the tile Andrew taps in the MyApps hub to start the lab; the hub enumerates its launcher folder directly, so the new .command appeared with no rebuild of the hub app.",
        sandboxObservation: "The custom icon for the Email Forensics Lab\u2019s MyApps launcher, designed by AGY on December 5, 2026: a metallic envelope under a cyan-ringed magnifying glass, circuit traces glowing behind it on deep navy \u2014 the same dark palette as the app\u2019s own interface. At 1024 \u00d7 1024 it is the tile Andrew taps in the MyApps hub to start the lab; the hub enumerates its launcher folder directly, so the new .command appeared with no rebuild of the hub app.",
        technicalBreakdown: "The icon follows the house pattern for Andrew\u2019s tool launchers: one distinct, non-folder icon per service, recognizable at tile size. The envelope-plus-lens mark states the tool\u2019s whole job \u2014 open a message up and inspect what is really inside it \u2014 and the circuit traces tie it to the header and routing evidence the lab surfaces.",
        defensePlaybook: [
            "Original file: email-forensics-lab-icon-2026-12-05.png (the project\u2019s icon.png).",
            "Original dimensions: 1024 \u00d7 1024 pixels.",
            "Created by AGY (Antigravity CLI) on December 5, 2026; published the same day."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A generated design asset \u2014 no personal data, addresses, or screen content.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Icon created by AGY (Antigravity CLI) for Andrew Van Ek\u2019s Email Forensics Lab. Gallery integration with Muse (Meta)."
    },
{
        id: "barbara-inbox-first-leads-blurred",
        title: "The new decoy\u2019s inbox: eleven forwarded scam leads already waiting (addresses blurred) \u2014 December 4, 2026",
        category: "security",
        categoryLabel: "Scam-Bait Decoy Operations",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-04/barbara-inbox-first-leads-blurred.jpg",
        thumb: "images/gallery/additions-2026-12-04/barbara-inbox-first-leads-blurred-thumb.jpg",
        downloadFilename: "barbara-inbox-first-leads-blurred-2026-12-04.png",
        tags: [
            "Gmail",
            "Scam Baiting",
            "Decoy Mailbox",
            "Phishing",
            "Lead Stock"
        ],
        summary: "The new decoy mailbox\u2019s Gmail inbox on its first afternoon, December 4, 2026: 11 messages, every one a forwarded scam lead \u2014 fake CVS and Walmart rewards, a \u201cFinal notice\u201d file-deletion threat, an \u201cACCOUNT SUSPENDED\u201d lure, a free YETI bundle, a DeWalt tool set, a payout verification \u2014 forwarded in from Andrew\u2019s own spam trap and the retired Outlook decoy\u2019s last forwards. The bait stock the pipeline will work from, already waiting. Both decoy addresses in the capture \u2014 the Gmail address in the browser tab title and the old Outlook decoy\u2019s in a message snippet \u2014 were pixelated before publication.",
        sandboxObservation: "The new decoy mailbox\u2019s Gmail inbox on its first afternoon, December 4, 2026: 11 messages, every one a forwarded scam lead \u2014 fake CVS and Walmart rewards, a \u201cFinal notice\u201d file-deletion threat, an \u201cACCOUNT SUSPENDED\u201d lure, a free YETI bundle, a DeWalt tool set, a payout verification \u2014 forwarded in from Andrew\u2019s own spam trap and the retired Outlook decoy\u2019s last forwards. The bait stock the pipeline will work from, already waiting. Both decoy addresses in the capture \u2014 the Gmail address in the browser tab title and the old Outlook decoy\u2019s in a message snippet \u2014 were pixelated before publication.",
        technicalBreakdown: "The forwards are the seed stock for the pipeline\u2019s first phase, read-only triage: each one carries an original scam message inside it. Hand-forwarding is the manual stopgap the automation replaces \u2014 once the Gmail API poller is live, new leads arrive through the spam feeder\u2019s classification instead of Andrew\u2019s forward button. The two rows at the bottom, forwarded under the old decoy\u2019s name, are that account\u2019s final contribution before Microsoft\u2019s block retired it.",
        defensePlaybook: [
            "Original file: barbara-inbox-first-leads-blurred-2026-12-04.png (pixelated before staging).",
            "Original dimensions: 1919 \u00d7 1080 pixels.",
            "The decoy email addresses (browser tab title and message snippet) were pixelated before publication; no other content was altered.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 4, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Both decoy addresses \u2014 the Gmail address in the browser tab and the Outlook address in a message snippet \u2014 are pixelated and illegible in this published version; the unblurred original was never published.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "codex-entra-world-tour",
        title: "Codex reads Microsoft\u2019s tenant-management documentation the long way \u2014 December 4, 2026",
        category: "media",
        categoryLabel: "Everyday AI Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-04/codex-entra-world-tour.jpg",
        thumb: "images/gallery/additions-2026-12-04/codex-entra-world-tour-thumb.jpg",
        downloadFilename: "codex-entra-world-tour-2026-12-04.png",
        tags: [
            "Codex",
            "Microsoft Entra",
            "Azure Portal",
            "AI Agents",
            "Tenant Management"
        ],
        summary: "Codex\u2019s terminal during the December 4, 2026 attempt to register the Harold Mail Pipeline app in Microsoft Entra: 17 tool calls spent reading a single tenant-management response, after Andrew\u2019s sign-in also returned AADSTS50020 against \u201cMicrosoft Services\u201d and the portal kept hold of the decoy account\u2019s earlier session. The brief on screen \u2014 register under Andrew\u2019s account, organizational plus personal accounts, public client flows on \u2014 was sound; the directory it needed simply did not exist.",
        sandboxObservation: "Codex\u2019s terminal during the December 4, 2026 attempt to register the Harold Mail Pipeline app in Microsoft Entra: 17 tool calls spent reading a single tenant-management response, after Andrew\u2019s sign-in also returned AADSTS50020 against \u201cMicrosoft Services\u201d and the portal kept hold of the decoy account\u2019s earlier session. The brief on screen \u2014 register under Andrew\u2019s account, organizational plus personal accounts, public client flows on \u2014 was sound; the directory it needed simply did not exist.",
        technicalBreakdown: "App registration in Entra requires a directory (a tenant). Microsoft has deprecated automatic personal-account directories, so a bare personal Microsoft account cannot register apps, and creating a new workforce tenant is now restricted to paid customers. The fix was not a different Microsoft setting but a different provider: the pipeline moved to the Gmail API the same day.",
        defensePlaybook: [
            "Original file: codex-entra-world-tour-2026-12-04.png.",
            "Original dimensions: 1307 \u00d7 574 pixels.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 4, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture shows the agent\u2019s progress log and the registration brief \u2014 no credentials, tokens, or account addresses appear.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "entra-no-tenants-found",
        title: "\u2018No tenants found\u2019 \u2014 the free Entra route ends here \u2014 December 4, 2026",
        category: "homelab",
        categoryLabel: "Cloud Identity & Access",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-04/entra-no-tenants-found.jpg",
        thumb: "images/gallery/additions-2026-12-04/entra-no-tenants-found-thumb.jpg",
        downloadFilename: "entra-no-tenants-found-2026-12-04.png",
        tags: [
            "Microsoft Entra",
            "Azure Portal",
            "Codex",
            "Cloud Identity"
        ],
        summary: "Codex\u2019s verdict on the Entra route, December 4, 2026: signed in as Andrew, the Manage tenants page reported \u201cNo tenants found\u201d with Create disabled. Microsoft\u2019s current documentation restricts new workforce tenant creation to paid customers, so the free route the plan assumed no longer exists \u2014 no app was created and no client ID issued.",
        sandboxObservation: "Codex\u2019s verdict on the Entra route, December 4, 2026: signed in as Andrew, the Manage tenants page reported \u201cNo tenants found\u201d with Create disabled. Microsoft\u2019s current documentation restricts new workforce tenant creation to paid customers, so the free route the plan assumed no longer exists \u2014 no app was created and no client ID issued.",
        technicalBreakdown: "Without a tenant there is nothing to register an app in, and the remaining Microsoft paths all ran through payment setup the decoy was never going to get. The same afternoon, the registration was redone in Google Cloud \u2014 where Andrew\u2019s existing project could host the OAuth app for free \u2014 and the decoy mailbox moved to Gmail.",
        defensePlaybook: [
            "Original file: entra-no-tenants-found-2026-12-04.png.",
            "Original dimensions: 703 \u00d7 290 pixels.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 4, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The only address visible is Andrew\u2019s own \u2014 the site\u2019s public contact address; no decoy address or credential appears.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "outlook-eml-download-blocked",
        title: "Microsoft blocks the decoy account mid-cleanup, downloads included \u2014 December 4, 2026",
        category: "security",
        categoryLabel: "Scam-Bait Decoy Operations",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-04/outlook-eml-download-blocked.jpg",
        thumb: "images/gallery/additions-2026-12-04/outlook-eml-download-blocked-thumb.jpg",
        downloadFilename: "outlook-eml-download-blocked-2026-12-04.png",
        tags: [
            "Outlook",
            "Scam Baiting",
            "Phishing",
            "Account Block",
            "Email Forensics"
        ],
        summary: "The decoy Outlook account\u2019s Junk folder on December 4, 2026, mid-cleanup: Outlook refuses to download a forwarded message \u2014 \u201cError downloading the email message. Could not fetch email content\u201d \u2014 after Microsoft temporarily blocked the account for unusual activity. The message open behind the dialog is a forwarded \u201cACCOUNT SUSPENDED\u201d phish built on a fake Gmail storage-full lure (99.8% FULL), one of the scam messages Andrew had forwarded to the decoy as bait stock.",
        sandboxObservation: "The decoy Outlook account\u2019s Junk folder on December 4, 2026, mid-cleanup: Outlook refuses to download a forwarded message \u2014 \u201cError downloading the email message. Could not fetch email content\u201d \u2014 after Microsoft temporarily blocked the account for unusual activity. The message open behind the dialog is a forwarded \u201cACCOUNT SUSPENDED\u201d phish built on a fake Gmail storage-full lure (99.8% FULL), one of the scam messages Andrew had forwarded to the decoy as bait stock.",
        technicalBreakdown: "A dormant decoy account suddenly bulk-forwarding scam mail matches the shape of a compromised account, so the block was the filter working as designed \u2014 but it also ended the Outlook chapter of the operation: sending and downloads both stopped. The leads were never lost, because the originals still live in Andrew\u2019s own Gmail, inside Trash\u2019s 30-day window \u2014 which is also where their full headers, the forensic-grade copies, live.",
        defensePlaybook: [
            "Original file: outlook-eml-download-blocked-2026-12-04.png.",
            "Original dimensions: 1555 \u00d7 1080 pixels.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 4, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The scammer\u2019s own sending addresses visible in the forwarded message are the bait\u2019s evidence, left readable on purpose; the decoy account\u2019s address is truncated by Outlook\u2019s own pane and never shown in full.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "codex-creating-oauth-client",
        title: "Codex creates the Gmail OAuth client in the Teams Chatbot project \u2014 December 4, 2026",
        category: "media",
        categoryLabel: "Everyday AI Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-04/codex-creating-oauth-client.jpg",
        thumb: "images/gallery/additions-2026-12-04/codex-creating-oauth-client-thumb.jpg",
        downloadFilename: "codex-creating-oauth-client-2026-12-04.png",
        tags: [
            "Codex",
            "Google Cloud",
            "OAuth",
            "Gmail API",
            "Teams Chatbot"
        ],
        summary: "Codex at the Create OAuth client ID step in the Google Cloud console, December 4, 2026 \u2014 the replacement route for the decoy mailbox, an hour after the Entra wall: the Harold Mail Pipeline app is being registered as a Desktop app named \u201cHarold NUC\u201d in Andrew\u2019s existing Teams Chatbot project, with Codex paused at the two legal confirmations (the Gmail API terms and the API Services User Data Policy) for Andrew\u2019s go-ahead.",
        sandboxObservation: "Codex at the Create OAuth client ID step in the Google Cloud console, December 4, 2026 \u2014 the replacement route for the decoy mailbox, an hour after the Entra wall: the Harold Mail Pipeline app is being registered as a Desktop app named \u201cHarold NUC\u201d in Andrew\u2019s existing Teams Chatbot project, with Codex paused at the two legal confirmations (the Gmail API terms and the API Services User Data Policy) for Andrew\u2019s go-ahead.",
        technicalBreakdown: "A Desktop-app OAuth client is the right shape for a headless home-server poller: consent happens once in a browser, the refresh token lives on the server, and no redirect endpoint needs to exist. The handling rule in the brief on screen \u2014 the downloaded client JSON goes to a file on the Mac and its secret is never printed in chat \u2014 held for the whole registration.",
        defensePlaybook: [
            "Original file: codex-creating-oauth-client-2026-12-04.png.",
            "Original dimensions: 1920 \u00d7 1080 pixels.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 4, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "No client secret exists yet at this point in the capture, and none is shown; the project ID visible belongs to the site\u2019s already-public Teams Chatbot project.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "barbara-consent-blurred",
        title: "The new decoy mailbox consents to the Harold Mail Pipeline app (addresses blurred) \u2014 December 4, 2026",
        category: "security",
        categoryLabel: "Scam-Bait Decoy Operations",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-04/barbara-consent-blurred.jpg",
        thumb: "images/gallery/additions-2026-12-04/barbara-consent-blurred-thumb.jpg",
        downloadFilename: "barbara-consent-blurred-2026-12-04.png",
        tags: [
            "Gmail API",
            "OAuth",
            "Scam Baiting",
            "Decoy Mailbox",
            "Google Cloud"
        ],
        summary: "The new decoy mailbox\u2019s consent screen, December 4, 2026: \u201cHarold Mail Pipeline wants access to your Google Account,\u201d with the two Gmail scopes the pipeline needs \u2014 send on the account\u2019s behalf, and read, compose, and send from the account \u2014 listed for approval, under the unverified-app warning every one-user app lives with. Both email addresses in the capture, the developer\u2019s and the decoy account\u2019s, were pixelated before publication.",
        sandboxObservation: "The new decoy mailbox\u2019s consent screen, December 4, 2026: \u201cHarold Mail Pipeline wants access to your Google Account,\u201d with the two Gmail scopes the pipeline needs \u2014 send on the account\u2019s behalf, and read, compose, and send from the account \u2014 listed for approval, under the unverified-app warning every one-user app lives with. Both email addresses in the capture, the developer\u2019s and the decoy account\u2019s, were pixelated before publication.",
        technicalBreakdown: "The app sits in Andrew\u2019s own Google Cloud project, published to production so its refresh token does not expire the way test-mode tokens do after seven days. Verification was deliberately not pursued: it exists to lift the 100-user cap and remove this warning, and a one-user decoy needs neither. This consent is the last human step \u2014 the token then lives on the home server and the poller reads the decoy\u2019s mail from there.",
        defensePlaybook: [
            "Original file: barbara-consent-blurred-2026-12-04.png (pixelated before staging).",
            "Original dimensions: 1868 \u00d7 1076 pixels.",
            "The developer and decoy-account email addresses were pixelated before publication; no other content was altered.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 4, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Both email addresses \u2014 the developer\u2019s and the decoy account\u2019s \u2014 are pixelated and illegible in this published version; the unblurred original was never published.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "nvidia-rtx-driver-620-remote-desktop",
        title: "Driver Maintenance over Chrome Remote Desktop \u2014 NVIDIA RTX Driver Release 620 for FREEHPGAMER",
        category: "hardware",
        categoryLabel: "Hardware Maintenance & Firmware Updates",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/nvidia-rtx-driver-620-remote-desktop.jpg",
        thumb: "images/gallery/additions-2026-12-03/nvidia-rtx-driver-620-remote-desktop-thumb.jpg",
        downloadFilename: "DriverMaintenance-TryingLatest&Greatest&ChromeRemoteDesktop.png",
        tags: [
            "FREEHPGAMER",
            "NVIDIA RTX A2000",
            "Chrome Remote Desktop",
            "Driver Maintenance",
            "Windows 11"
        ],
        summary: "A Chrome Remote Desktop session from the MacBook Air into FREEHPGAMER, with Firefox open on NVIDIA\u2019s download page for the RTX Enterprise Production Branch Driver Release 620 \u2014 Windows 11, English (US), an 815.4 MB package \u2014 during the December 3, 2026 maintenance session on the PC. The Chrome Remote Desktop session identifier in the outer browser\u2019s address bar is pixelated.",
        sandboxObservation: "A Chrome Remote Desktop session from the MacBook Air into FREEHPGAMER, with Firefox open on NVIDIA\u2019s download page for the RTX Enterprise Production Branch Driver Release 620 \u2014 Windows 11, English (US), an 815.4 MB package \u2014 during the December 3, 2026 maintenance session on the PC. The Chrome Remote Desktop session identifier in the outer browser\u2019s address bar is pixelated.",
        technicalBreakdown: "FREEHPGAMER\u2019s RTX A2000 Laptop GPU is the 4 GB card behind the Bionic model server and the VanEk-100M training runs, so its driver branch matters: the RTX Enterprise Production Branch is NVIDIA\u2019s stability-first line for professional cards, as opposed to the faster-moving Game Ready branch. The page was reached the way most work on this machine happens \u2014 remotely, with the Mac driving a Chrome Remote Desktop session into the PC.",
        defensePlaybook: [
            "Original file: DriverMaintenance-TryingLatest&Greatest&ChromeRemoteDesktop.png.",
            "Original dimensions: 1916 \u00d7 1080 pixels.",
            "The Chrome Remote Desktop session ID in the browser address bar was pixelated before publication; no other content was altered.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 3, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The session identifier in the address bar is pixelated \u2014 the capture documents the driver page, not a reusable session link.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "mac-swap-thrash-recovery-activity-monitor",
        title: "Anatomy of a Swap Storm \u2014 Activity Monitor During the December 3 Recovery",
        category: "homelab",
        categoryLabel: "macOS Diagnostics & Optimization",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/mac-swap-thrash-recovery-activity-monitor.jpg",
        thumb: "images/gallery/additions-2026-12-03/mac-swap-thrash-recovery-activity-monitor-thumb.jpg",
        downloadFilename: "Troubleshooting Swap Thrashing 1.png",
        tags: [
            "MacBook Air",
            "Activity Monitor",
            "Swap",
            "Memory Pressure",
            "Troubleshooting"
        ],
        summary: "Activity Monitor\u2019s Memory tab on the MacBook Air during the December 3, 2026 swap-thrash recovery, with an AGY terminal session in front reporting the cleanup: the runaway transformer benchmark (/tmp/bench_transformer.py) and the wedged Muse processes stopped and verified exited, swap down to 9,139.38 MiB used of 10,240.00 MiB \u2014 roughly 28.7 GiB freed from the original 37,866 MiB \u2014 with zero swapouts per second and the load averages falling to 9.53 / 51.67 / 59.43.",
        sandboxObservation: "Activity Monitor\u2019s Memory tab on the MacBook Air during the December 3, 2026 swap-thrash recovery, with an AGY terminal session in front reporting the cleanup: the runaway transformer benchmark (/tmp/bench_transformer.py) and the wedged Muse processes stopped and verified exited, swap down to 9,139.38 MiB used of 10,240.00 MiB \u2014 roughly 28.7 GiB freed from the original 37,866 MiB \u2014 with zero swapouts per second and the load averages falling to 9.53 / 51.67 / 59.43.",
        technicalBreakdown: "The process list shows the storm\u2019s shape: dozens of Chrome and editor helper processes at 150\u2013280 MB each are normal citizens \u2014 the damage came from a detached benchmark process that relaunched itself after being killed and kept allocating until the 16 GB machine sat roughly 37.9 GB deep in swap. The standing lesson, now in the house rules: test harnesses on the Air must be single-shot, tracked, and verifiably dead when their run ends, and heavy runs belong on the Windows PC.",
        defensePlaybook: [
            "Original file: Troubleshooting Swap Thrashing 1.png.",
            "Original dimensions: 1709 \u00d7 1079 pixels.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 3, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "No addresses or credentials appear in this capture \u2014 only process names, memory figures, and the recovery log.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "codex-usage-stats-lifetime-tokens",
        title: "Codex by the Numbers \u2014 3.2 Billion Lifetime Tokens",
        category: "media",
        categoryLabel: "Everyday AI Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/codex-usage-stats-lifetime-tokens.jpg",
        thumb: "images/gallery/additions-2026-12-03/codex-usage-stats-lifetime-tokens-thumb.jpg",
        downloadFilename: "Cool Codex Stats.png",
        tags: [
            "Codex",
            "ChatGPT Plus",
            "Usage Statistics",
            "AI Agents",
            "FREEHPGAMER"
        ],
        summary: "The Codex usage dashboard open inside a Windows App (RDP) session to FREEHPGAMER: 3.2B lifetime tokens, a 207.3M peak-token day, a longest chat of 6h 4m, and a 29-day current streak on Andrew\u2019s Plus account. Around it sit the day\u2019s other tabs \u2014 an XMRig 6.26.0 console and a Codex session fixing the BlueStacks Zoom setup \u2014 plus a second session diagnosing an OpenPuff unhiding failure for coursework.",
        sandboxObservation: "The Codex usage dashboard open inside a Windows App (RDP) session to FREEHPGAMER: 3.2B lifetime tokens, a 207.3M peak-token day, a longest chat of 6h 4m, and a 29-day current streak on Andrew\u2019s Plus account. Around it sit the day\u2019s other tabs \u2014 an XMRig 6.26.0 console and a Codex session fixing the BlueStacks Zoom setup \u2014 plus a second session diagnosing an OpenPuff unhiding failure for coursework.",
        technicalBreakdown: "The numbers are the receipt for how the fleet actually gets built: multi-hour agent sessions \u2014 the longest over six hours \u2014 driving the NUC, the PC, and the Mac over SSH and RDP. The dashboard\u2019s own tabs tell the story (Usage, Messages, Plugins, Skills, Chats): an agent CLI used less like a chatbot and more like a junior sysadmin with a very long attention span.",
        defensePlaybook: [
            "Original file: Cool Codex Stats.png.",
            "Original dimensions: 2159 \u00d7 1800 pixels.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 3, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The account shown is Andrew\u2019s own student account on his own dashboard \u2014 the same address his public coursework and site accounts already use.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "alpine-2011-wifi-success",
        title: "The 2011 Gets on Wi-Fi \u2014 SUCCESS, and Tailscale Never Blinks",
        category: "homelab",
        categoryLabel: "Retro Mac Linux & Local AI",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/alpine-2011-wifi-success.jpg",
        thumb: "images/gallery/additions-2026-12-03/alpine-2011-wifi-success-thumb.jpg",
        downloadFilename: "_Troubleshooting_Wifi_(Wellanattempt)extornot_2011_Alpine_mac.png",
        tags: [
            "2011 MacBook Pro",
            "Alpine Linux",
            "Wi-Fi",
            "Tailscale",
            "LXTerminal"
        ],
        summary: "The payoff screen on the 2011 MacBook Pro\u2019s Alpine Linux desktop: \u201cSUCCESS \u2014 the 2011 is on Wi-Fi (3 Wheeled Harley)\u201d, a Wi-Fi address of router-lan34/24, a clean 1.1.1.1 ping test (2 of 2 packets back, about 19 ms round-trip), and the all-clear to unplug the Ethernet cable \u2014 the machine\u2019s Tailscale address (pixelated in this capture) stays the same, so SSH and VNC keep working after the cable comes out.",
        sandboxObservation: "The payoff screen on the 2011 MacBook Pro\u2019s Alpine Linux desktop: \u201cSUCCESS \u2014 the 2011 is on Wi-Fi (3 Wheeled Harley)\u201d, a Wi-Fi address of router-lan34/24, a clean 1.1.1.1 ping test (2 of 2 packets back, about 19 ms round-trip), and the all-clear to unplug the Ethernet cable \u2014 the machine\u2019s Tailscale address (pixelated in this capture) stays the same, so SSH and VNC keep working after the cable comes out.",
        technicalBreakdown: "The 2011 normally lives on Ethernet only. This experiment brought its wireless up through wpa_supplicant on the extender network instead \u2014 and the real win is not the Wi-Fi itself: the Tailscale overlay address is interface-independent, so every existing SSH and VNC route to the machine survives the switch from wire to wireless completely untouched.",
        defensePlaybook: [
            "Original file: _Troubleshooting_Wifi_(Wellanattempt)extornot_2011_Alpine_mac.png.",
            "Original dimensions: 1582 \u00d7 1670 pixels.",
            "The machine\u2019s Tailscale address in the terminal output was pixelated before publication; the LAN address remains visible, matching the gallery\u2019s standing practice.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 3, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The Tailscale address is pixelated; what remains visible is a LAN address and a ping result.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "alpine-2011-wifi-setup-extender",
        title: "Step 2 of 4 \u2014 Saving the Wi-Fi Config on the 2011",
        category: "homelab",
        categoryLabel: "Retro Mac Linux & Local AI",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/alpine-2011-wifi-setup-extender.jpg",
        thumb: "images/gallery/additions-2026-12-03/alpine-2011-wifi-setup-extender-thumb.jpg",
        downloadFilename: "Testing EXT Actually - verified.png",
        tags: [
            "2011 MacBook Pro",
            "Alpine Linux",
            "wpa_supplicant",
            "Wi-Fi",
            "TigerVNC"
        ],
        summary: "Mid-setup on the 2011\u2019s Alpine desktop, seen over TigerVNC: the Wi-Fi helper script has taken the (hidden) password for the \u201c3 Wheeled Harley_EXT\u201d extender network, saved the configuration to /etc/wpa_supplicant/wpa_supplicant.conf in Step 2 of 4, and moved on to Step 3 \u2014 connecting wlan0, with udhcpc broadcasting its DHCP discovers.",
        sandboxObservation: "Mid-setup on the 2011\u2019s Alpine desktop, seen over TigerVNC: the Wi-Fi helper script has taken the (hidden) password for the \u201c3 Wheeled Harley_EXT\u201d extender network, saved the configuration to /etc/wpa_supplicant/wpa_supplicant.conf in Step 2 of 4, and moved on to Step 3 \u2014 connecting wlan0, with udhcpc broadcasting its DHCP discovers.",
        technicalBreakdown: "The script follows the standard Alpine wireless path: collect the passphrase without echoing it, write the wpa_supplicant network block, then bring the interface up and let BusyBox udhcpc negotiate a lease. The \u201c_EXT\u201d suffix marks a range-extender network rather than the main router \u2014 the pragmatic target for a 2011-era radio.",
        defensePlaybook: [
            "Original file: Testing EXT Actually - verified.png.",
            "Original dimensions: 1650 \u00d7 1800 pixels.",
            "The Wi-Fi password was typed with echo disabled, exactly as the terminal states, and appears nowhere in the capture.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 3, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Only the network name is visible \u2014 the passphrase was entered hidden and is not in the capture.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "teams-github-agent-exploration",
        title: "Asking the GitHub Agent How It Works \u2014 Inside Microsoft Teams",
        category: "media",
        categoryLabel: "Everyday AI Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/teams-github-agent-exploration.jpg",
        thumb: "images/gallery/additions-2026-12-03/teams-github-agent-exploration-thumb.jpg",
        downloadFilename: "continuing to use github in the Teams for exploration.png",
        tags: [
            "Microsoft Teams",
            "GitHub Agent",
            "Copilot",
            "Coursework",
            "AI Assistants"
        ],
        summary: "A Microsoft Teams chat with the GitHub AI agent: after a Saturday-evening answer explaining how Python backends and npm frontends fit together (requirements.txt / pyproject.toml on one side, package.json on the other), Andrew follows up \u2014 \u201cInteresting - sometimes one comes before the other\u201d \u2014 gets the workflow-order explanation, and then asks the meta question: how do usage and usage limits work here, and can the agent also create or modify repos?",
        sandboxObservation: "A Microsoft Teams chat with the GitHub AI agent: after a Saturday-evening answer explaining how Python backends and npm frontends fit together (requirements.txt / pyproject.toml on one side, package.json on the other), Andrew follows up \u2014 \u201cInteresting - sometimes one comes before the other\u201d \u2014 gets the workflow-order explanation, and then asks the meta question: how do usage and usage limits work here, and can the agent also create or modify repos?",
        technicalBreakdown: "This is field research behind the Teams Chatbot project: the same Teams surface that hosts Andrew\u2019s own Class &amp; Service Desk bot also hosts Microsoft\u2019s GitHub agent, and probing a commercial agent\u2019s session model (\u201cOpen session on GitHub \u00b7 auto\u201d) and its limits is a useful reference for what his own bot should feel like.",
        defensePlaybook: [
            "Original file: continuing to use github in the Teams for exploration.png.",
            "Original dimensions: 2880 \u00d7 1800 pixels.",
            "Staged by Andrew in the WebsiteAdditions folder; published December 3, 2026."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A product Q&amp;A with a public AI agent \u2014 nothing in the frame beyond Andrew\u2019s own name in his Teams sidebar.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "myapps-accessibility-profile-mdm-refusal",
        title: "The Profile macOS Refused \u2014 Accessibility Grants Need an MDM Server",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/myapps-accessibility-profile-mdm-refusal.jpg",
        thumb: "images/gallery/additions-2026-12-03/myapps-accessibility-profile-mdm-refusal-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_3.46.20_PM.png",
        tags: [
            "MyApps Launchers",
            "macOS Tahoe",
            "Accessibility",
            "Configuration Profile",
            "MDM"
        ],
        summary: "macOS Tahoe\u2019s Device Management pane \u2014 Settings \u2192 General \u2192 Device Management, where Tahoe moved configuration profiles \u2014 with the refusal dialog on top: \u201cProfile installation failed. The profile must originate from a user approved MDM server.\u201d Andrew captured it on December 3, 2026, at the moment the PPPC profile built for the ten MyApps Dock launchers was turned away: the profile meant to install their Accessibility grants once and make them permanent.",
        sandboxObservation: "macOS Tahoe\u2019s Device Management pane \u2014 Settings \u2192 General \u2192 Device Management, where Tahoe moved configuration profiles \u2014 with the refusal dialog on top: \u201cProfile installation failed. The profile must originate from a user approved MDM server.\u201d Andrew captured it on December 3, 2026, at the moment the PPPC profile built for the ten MyApps Dock launchers was turned away: the profile meant to install their Accessibility grants once and make them permanent.",
        technicalBreakdown: "The profile itself was sound \u2014 built for all ten launchers and verified against each app\u2019s re-signed identity (Andrew\u2019s own Apple Development certificate) before the install attempt. The refusal is a platform rule, not a defect in the file: macOS accepts an Accessibility-granting profile (a PPPC payload) only when it originates from a user-approved MDM server, and a personal, unmanaged Mac has no MDM to originate one. The durable fix is the signing work already done the same day: all ten launchers now carry one stable identity, so the Accessibility grants Andrew re-added manually persist across every future rebuild signed with that identity.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_3.46.20_PM.png.",
            "Original dimensions: 764 \u00d7 822 pixels.",
            "Captured December 3, 2026, 3:46 PM EST (macOS screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The profile route ends at this dialog \u2014 the stable signing identity, not a profile, is what makes the launchers\u2019 Accessibility grants stick.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "freehpgamer-folding-at-home-project-15515",
        title: "Folding@Home Back on FREEHPGAMER \u2014 Project 15515 at 82%",
        category: "homelab",
        categoryLabel: "Distributed Compute",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/freehpgamer-folding-at-home-project-15515.jpg",
        thumb: "images/gallery/additions-2026-12-03/freehpgamer-folding-at-home-project-15515-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_3.36.12_PM.png",
        tags: [
            "Folding@Home",
            "FREEHPGAMER",
            "RTX A2000 Laptop GPU",
            "Chrome Remote Desktop",
            "Distributed Computing"
        ],
        summary: "The Folding@Home v8 web client (running the Banano team skin at www.banano.cc) open over Chrome Remote Desktop on December 3, 2026, minutes after Andrew\u2019s Windows PC FREEHPGAMER came back online from its restart: client v8.5.6 is folding GPU Project 15515 on the NVIDIA RTX A2000 Laptop GPU, with the work unit at 82.0% progress and an estimated 18,452,115 points per day. Andrew screenshotted the session from his Mac while finishing the PC\u2019s updates.",
        sandboxObservation: "The Folding@Home v8 web client (running the Banano team skin at www.banano.cc) open over Chrome Remote Desktop on December 3, 2026, minutes after Andrew\u2019s Windows PC FREEHPGAMER came back online from its restart: client v8.5.6 is folding GPU Project 15515 on the NVIDIA RTX A2000 Laptop GPU, with the work unit at 82.0% progress and an estimated 18,452,115 points per day. Andrew screenshotted the session from his Mac while finishing the PC\u2019s updates.",
        technicalBreakdown: "FREEHPGAMER had just been set up for direct remote work \u2014 Andrew enabled OpenSSH Server on it earlier on December 3 so Muse can log in over Tailscale \u2014 and he restarted Folding@Home himself once the PC was back. The 82% work unit matters beyond the points: it is the job that has to finish before the same RTX A2000 GPU can be handed over to the VanEk-100M training benchmark, so this capture is effectively the starting-gun photo for that run. The same client view lists his Mac as disconnected with no resources assigned \u2014 only the Windows PC was folding at the time.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_3.36.12_PM.png.",
            "Original dimensions: 1879 \u00d7 1080 pixels.",
            "Captured December 3, 2026, 3:36 PM EST (screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "FREEHPGAMER back online and folding \u2014 Project 15515 at 82%, the last work unit standing between this GPU and its first training run.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "codex-bluestacks-zoom-update-fix",
        title: "Codex BlueStacks Session \u2014 The Update Was the Turning Point",
        category: "vms",
        categoryLabel: "Android Virtualization",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/codex-bluestacks-zoom-update-fix.jpg",
        thumb: "images/gallery/additions-2026-12-03/codex-bluestacks-zoom-update-fix-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_3.16.57_PM.png",
        tags: [
            "BlueStacks",
            "Zoom Workplace",
            "ChatGPT Codex",
            "Android 13",
            "Windows PC"
        ],
        summary: "ChatGPT Codex reporting back on December 3, 2026, at the end of a long BlueStacks debugging session on Andrew\u2019s Windows PC: Zoom Workplace froze on BlueStacks 5.22.166, but after updating to 5.22.296.1002 it opened, responded, and survived a full VM restart \u2014 the working setup is Android 13 with OpenGL-only graphics in App Player 4. Andrew\u2019s reply at the top asks the obvious question, and his follow-up underneath kicks off the instance cleanup.",
        sandboxObservation: "ChatGPT Codex reporting back on December 3, 2026, at the end of a long BlueStacks debugging session on Andrew\u2019s Windows PC: Zoom Workplace froze on BlueStacks 5.22.166, but after updating to 5.22.296.1002 it opened, responded, and survived a full VM restart \u2014 the working setup is Android 13 with OpenGL-only graphics in App Player 4. Andrew\u2019s reply at the top asks the obvious question, and his follow-up underneath kicks off the instance cleanup.",
        technicalBreakdown: "The session worked through the failure methodically before landing here: Zoom crashed right after its splash screen on the Pie 64-bit instance, then hung at its processor-compatibility notice on Android 13 under Vulkan, under OpenGL-only graphics, and in a separate ARM 32-bit-only test instance \u2014 Andrew confirmed that freeze himself, clicking \u201cContinue to use\u201d repeatedly to rule out an automation problem. The working configuration was then held completely constant while BlueStacks itself was updated from 5.22.166 to 5.22.296.1002, which is why the update is the strongest explanation for the fix. One word in Andrew\u2019s own chat line at the top of this capture is blurred in the published image, at his request.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_3.16.57_PM.png.",
            "Original dimensions: 2862 \u00d7 1800 pixels.",
            "Captured December 3, 2026, 3:16 PM EST (screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The turning point of the whole setup: the fix was updating BlueStacks, not another settings permutation.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "codex-bluestacks-zoom-instance-cleanup",
        title: "Codex BlueStacks Session \u2014 Two Dead-End Instances Deleted",
        category: "vms",
        categoryLabel: "Android Virtualization",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/codex-bluestacks-zoom-instance-cleanup.jpg",
        thumb: "images/gallery/additions-2026-12-03/codex-bluestacks-zoom-instance-cleanup-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_3.16.31_PM.png",
        tags: [
            "BlueStacks",
            "Instance Cleanup",
            "ChatGPT Codex",
            "Android 13",
            "Windows PC"
        ],
        summary: "The cleanup at the end of the December 3, 2026 BlueStacks session on Andrew\u2019s Windows PC: ChatGPT Codex removes the old Pie instance and the unused ARM32 test instance, verifies the deletions in the BlueStacks configuration, and confirms that only the working App Player 4 remains \u2014 still running, with the Zoom Android desktop shortcut pointing at it.",
        sandboxObservation: "The cleanup at the end of the December 3, 2026 BlueStacks session on Andrew\u2019s Windows PC: ChatGPT Codex removes the old Pie instance and the unused ARM32 test instance, verifies the deletions in the BlueStacks configuration, and confirms that only the working App Player 4 remains \u2014 still running, with the Zoom Android desktop shortcut pointing at it.",
        technicalBreakdown: "Both removed instances were diagnostic dead ends from the Zoom troubleshooting: the Pie 64-bit instance (App Player 3) crashed Zoom immediately after its splash screen, and the Android 13 instance restricted to ARM 32-bit app libraries (App Player 5) froze at the same processor-compatibility notice as the standard instance. Deleting them leaves a single maintained VM on the PC \u2014 App Player 4, Android 13 with OpenGL-only graphics on BlueStacks 5.22.296.1002 \u2014 instead of a multi-instance manager full of broken experiments.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_3.16.31_PM.png.",
            "Original dimensions: 1492 \u00d7 900 pixels.",
            "Captured December 3, 2026, 3:16 PM EST (screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "After the fix: two broken instances deleted, one working Zoom VM left standing.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "local-file-converter-30-percent-stall",
        title: "Local File Converter \u2014 The 30% Stall",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/local-file-converter-30-percent-stall.jpg",
        thumb: "images/gallery/additions-2026-12-03/local-file-converter-30-percent-stall-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_2.06.04_PM.png",
        tags: [
            "Local File Converter",
            "Progress Reporting",
            "Background Removal",
            "WebP to PNG"
        ],
        summary: "The Local File Converter mid-job on December 3, 2026: a Shutterstock illustration that arrived as a WebP converting to PNG with Transparent BG and Crop to Content applied, its progress bar parked at 30% in the \u201cAI Cutout\u201d stage \u2014 with a finished PNG-to-JPG conversion sitting at 100% below it.",
        sandboxObservation: "The Local File Converter mid-job on December 3, 2026: a Shutterstock illustration that arrived as a WebP converting to PNG with Transparent BG and Crop to Content applied, its progress bar parked at 30% in the \u201cAI Cutout\u201d stage \u2014 with a finished PNG-to-JPG conversion sitting at 100% below it.",
        technicalBreakdown: "The bar was not hung \u2014 it only advanced at stage boundaries, and AI background removal is one long blocking call with nothing to report until it finishes, so the display sat at 30% and then leapt straight to 100%. Andrew caught it in the act with this screenshot and flagged it the same afternoon; the fix wires real progress through instead \u2014 ffmpeg\u2019s own encode position for media jobs and step-level reporting for image jobs \u2014 so the percentage climbs as the work actually proceeds. The Local File Converter is Andrew\u2019s tool, built and maintained with Muse.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_2.06.04_PM.png.",
            "Original dimensions: 1152 \u00d7 1025 pixels.",
            "Captured December 3, 2026, 2:06 PM EST (macOS screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The bug, caught in the wild: a progress bar that waits, then jumps \u2014 and the screenshot that got it fixed the same day.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "myapps-web-browsing-flyout",
        title: "Web Browsing Flyout: Firefox, Chrome, and Safari in One Panel",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/myapps-web-browsing-flyout.jpg",
        thumb: "images/gallery/additions-2026-12-03/myapps-web-browsing-flyout-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_12.46.49\u202fPM.png",
        tags: [
            "MyApps Launchers",
            "Web Browsing",
            "Dock Flyout",
            "macOS"
        ],
        summary: "The Web Browsing launcher\u2019s flyout open above the Dock on December 3, 2026: Firefox, Google Chrome, and Safari centered in a panel sized to fit them, its tail aimed at the sky-blue globe tile.",
        sandboxObservation: "The Web Browsing launcher\u2019s flyout open above the Dock on December 3, 2026: Firefox, Google Chrome, and Safari centered in a panel sized to fit them, its tail aimed at the sky-blue globe tile.",
        technicalBreakdown: "Web Browsing is one of nine Dock launchers generated from a single Swift/AppKit source: each app scans the folder that shares its name in ~/Applications and presents what it finds as a popover flyout anchored to its own Dock tile. This build sizes the panel to its grid, so three browsers get a three-column panel instead of the fixed-width bubble the first version used. The MyApps launcher system was directed by Andrew Van Ek and built by Muse.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_12.46.49\u202fPM.png.",
            "Original dimensions: 1844 \u00d7 810 pixels.",
            "Captured December 3, 2026, 12:46 PM EST (macOS screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Every browser on the Mac, one click from the Dock \u2014 no Launchpad trip, no Spotlight typing.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "myapps-ai-social-flyout",
        title: "AI & Social Flyout: ChatGPT, Gemini, Messages, Muse",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/myapps-ai-social-flyout.jpg",
        thumb: "images/gallery/additions-2026-12-03/myapps-ai-social-flyout-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_12.46.39\u202fPM.png",
        tags: [
            "MyApps Launchers",
            "AI & Social",
            "Dock Flyout",
            "macOS"
        ],
        summary: "The AI & Social flyout on December 3, 2026: ChatGPT, Gemini, Messages, and Muse in a single centered row, opened from the violet chat-bubble tile in the Dock below.",
        sandboxObservation: "The AI & Social flyout on December 3, 2026: ChatGPT, Gemini, Messages, and Muse in a single centered row, opened from the violet chat-bubble tile in the Dock below.",
        technicalBreakdown: "The four icons in the panel are symlinks in ~/Applications/AI & Social pointing at the real app bundles, so the originals never move. The picker re-reads the folder on every launch, which makes growing the group a one-step job: drop in another symlink and it appears in the flyout. The category exists because these are the chat front doors Andrew reaches for all day.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_12.46.39\u202fPM.png.",
            "Original dimensions: 1378 \u00d7 510 pixels.",
            "Captured December 3, 2026, 12:46 PM EST (macOS screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Three AI assistants and the Messages app, grouped the way Andrew actually reaches for them.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "myapps-documents-flyout",
        title: "Documents Flyout: macSVG, Notes, and ONLYOFFICE, Centered",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/myapps-documents-flyout.jpg",
        thumb: "images/gallery/additions-2026-12-03/myapps-documents-flyout-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_12.46.18\u202fPM.png",
        tags: [
            "MyApps Launchers",
            "Documents",
            "Dock Flyout",
            "macOS"
        ],
        summary: "The Documents launcher\u2019s flyout on December 3, 2026: macSVG, Notes, and ONLYOFFICE centered over the Dock, with the new category tiles \u2014 Codation\u2019s green angle brackets, the Bluestacks layers, Remote Access\u2019s teal monitor \u2014 lined up in the strip below.",
        sandboxObservation: "The Documents launcher\u2019s flyout on December 3, 2026: macSVG, Notes, and ONLYOFFICE centered over the Dock, with the new category tiles \u2014 Codation\u2019s green angle brackets, the Bluestacks layers, Remote Access\u2019s teal monitor \u2014 lined up in the strip below.",
        technicalBreakdown: "This capture shows the centered-grid build: short rows sit in the middle of the panel instead of hugging the left edge, the panel hugs its contents, and the \u2018Open in Finder\u2019 footer from the first version is gone. The tail is placed from the Dock\u2019s own geometry, read at launch, so the pointer lands on the tile that was clicked.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_12.46.18\u202fPM.png.",
            "Original dimensions: 1298 \u00d7 512 pixels.",
            "Captured December 3, 2026, 12:46 PM EST (macOS screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Three document tools behind one gold tile \u2014 the centered, tightened flyout Andrew asked for.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "myapps-category-icons-closeup",
        title: "Three New Tiles: Globe, Chat Bubbles, Play Button",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/myapps-category-icons-closeup.jpg",
        thumb: "images/gallery/additions-2026-12-03/myapps-category-icons-closeup-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_12.38.14\u202fPM.png",
        tags: [
            "MyApps Launchers",
            "Custom Icons",
            "Dock",
            "Icon Design"
        ],
        summary: "A close look at three of the new Dock tiles on December 3, 2026: a sky-blue globe for Web Browsing, violet chat bubbles with a spark for AI & Social, and an orange play button for Media.",
        sandboxObservation: "A close look at three of the new Dock tiles on December 3, 2026: a sky-blue globe for Web Browsing, violet chat bubbles with a spark for AI & Social, and an orange play button for Media.",
        technicalBreakdown: "The first category launchers all shipped wearing the same navy folder artwork, and side by side in the Dock they were hard to tell apart. The replacement set gives every category its own color and silhouette \u2014 rounded squares instead of folders, per Andrew\u2019s direction that the custom icons not be folders at all. Each design is applied to the launcher app and to the folder it scans.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_12.38.14\u202fPM.png.",
            "Original dimensions: 274 \u00d7 142 pixels.",
            "Captured December 3, 2026, 12:38 PM EST (macOS screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Distinct at a glance: no two categories share a color, and none of them is a folder.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "myapps-navy-folder-dock",
        title: "Before the Recolor: Five Navy Folders in a Row",
        category: "media",
        categoryLabel: "Creative Lab & Everyday Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-03/myapps-navy-folder-dock.jpg",
        thumb: "images/gallery/additions-2026-12-03/myapps-navy-folder-dock-thumb.jpg",
        downloadFilename: "Screenshot_2026-12-03_at_12.29.57\u202fPM.png",
        tags: [
            "MyApps Launchers",
            "Dock",
            "Before and After",
            "Icon Design"
        ],
        summary: "The Dock at 12:29 PM on December 3, 2026, before the icon pass: Bluestacks, Remote Access, Documents, Codation, and Monitoring & Recording all wearing near-identical navy folder icons.",
        sandboxObservation: "The Dock at 12:29 PM on December 3, 2026, before the icon pass: Bluestacks, Remote Access, Documents, Codation, and Monitoring & Recording all wearing near-identical navy folder icons.",
        technicalBreakdown: "Functionally the five launchers were already distinct \u2014 each opens its own flyout of grouped apps \u2014 but visually the uniform folders turned the Dock into a guessing game. This is the \u2018before\u2019 capture that prompted the redesign; within the hour every category had its own artwork, two more launchers had joined the strip, and the folders were gone.",
        defensePlaybook: [
            "Original file: Screenshot_2026-12-03_at_12.29.57\u202fPM.png.",
            "Original dimensions: 506 \u00d7 156 pixels.",
            "Captured December 3, 2026, 12:29 PM EST (macOS screenshot filename timestamp)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The look that started the redesign: five folders, one color, no way to tell them apart at speed.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-first-boot-pxe",
        title: "ThinkPad W500 First Boot: It POSTs",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-first-boot-pxe.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-first-boot-pxe-thumb.jpg",
        downloadFilename: "070362F5-8EB5-45A8-A06D-F8827A2D8D3E-photo-89BDD3FA-1979-437E-93EA-59449DDC8ABB.jpg",
        tags: [
            "ThinkPad W500",
            "First Boot",
            "PXE Boot Agent",
            "Hardware Revival"
        ],
        summary: "The reassembled W500's first power-on, December 2, 2026: the screen lights up with the Intel Boot Agent — the $15 ThinkPad survived a full teardown and POSTs cleanly.",
        sandboxObservation: "The reassembled W500's first power-on, December 2, 2026: the screen lights up with the Intel Boot Agent — the $15 ThinkPad survived a full teardown and POSTs cleanly.",
        technicalBreakdown: "With no internal drive installed, the boot order falls through to the network boot agent, so the screen shows the Intel Boot Agent initializing and establishing a link instead of an operating system. That is the expected success state at this stage; the next step is booting the Slax USB stick (TKPD2009) from the F12 boot menu.",
        defensePlaybook: [
            "Original file: 070362F5-8EB5-45A8-A06D-F8827A2D8D3E-photo-89BDD3FA-1979-437E-93EA-59449DDC8ABB.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:33:19."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A $15 ThinkPad, stripped to the frame and rebuilt in an evening, back from the dead on the first power-on.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-teardown-overview",
        title: "W500 Stripped Down: Keyboard and Palm Rest Off",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-teardown-overview.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-teardown-overview-thumb.jpg",
        downloadFilename: "B890611B-B488-4A65-9251-C1B1304FC927-photo-1F1E032C-B994-4248-8E67-B7A8E8B367E4.jpg",
        tags: [
            "ThinkPad W500",
            "Teardown",
            "Roll Cage",
            "Intel WiFi Link 5100"
        ],
        summary: "The W500 mid-teardown on December 2, 2026, keyboard and palm rest off: fan and copper heatsink, the Intel WiFi Link 5100, the yellow CMOS battery, and the magnesium roll cage all exposed.",
        sandboxObservation: "The W500 mid-teardown on December 2, 2026, keyboard and palm rest off: fan and copper heatsink, the Intel WiFi Link 5100, the yellow CMOS battery, and the magnesium roll cage all exposed.",
        technicalBreakdown: "This is the working state for most W500 service: once the palm rest and keyboard are off, the wireless card, fan assembly, speakers, and backup battery are all reachable. The antenna leads draped loose across the heatsink are the loose ends this session had to sort out, along with one stamped-steel bracket that did not explain itself.",
        defensePlaybook: [
            "Original file: B890611B-B488-4A65-9251-C1B1304FC927-photo-1F1E032C-B994-4248-8E67-B7A8E8B367E4.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 19:48:31."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Everything the evening's reassembly had to put back: cooling, wireless, speakers — and one mystery bracket.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-fan-speaker-closeup",
        title: "Fan Assembly and Left Speaker Driver, Up Close",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-fan-speaker-closeup.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-fan-speaker-closeup-thumb.jpg",
        downloadFilename: "39D005B4-4371-4658-96D0-B0A1B047821C-photo-E7E91F8D-568B-4538-846C-4ED7B8CCDBB2.jpg",
        tags: [
            "ThinkPad W500",
            "Fan Assembly",
            "Speaker",
            "Heatsink"
        ],
        summary: "Close-up of the W500's fan and copper heatsink, the round left speaker driver visible at the fan's upper-left and the white connector below the WiFi card confirmed seated.",
        sandboxObservation: "Close-up of the W500's fan and copper heatsink, the round left speaker driver visible at the fan's upper-left and the white connector below the WiFi card confirmed seated.",
        technicalBreakdown: "In the service manual's removal order the speaker assembly comes out before the fan assembly, so reassembly runs the other way: fan first, then speakers. The left speaker also carries a cable guide that one of the wireless antenna cables clips into, which is why the antenna leads route through this corner.",
        defensePlaybook: [
            "Original file: 39D005B4-4371-4658-96D0-B0A1B047821C-photo-E7E91F8D-568B-4538-846C-4ED7B8CCDBB2.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 19:52:35."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The left channel of the W500's stereo pair, parked in its rubber ring beside the fan it shares a wall with.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-speaker-housing",
        title: "Speaker Housing Wrapped Around the Fan",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-speaker-housing.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-speaker-housing-thumb.jpg",
        downloadFilename: "EB7E85E8-4757-43FA-AF12-DA7D70859C19-photo-6B9FD223-6CE7-43F7-AA4B-66F6109190D6.jpg",
        tags: [
            "ThinkPad W500",
            "Speaker Assembly",
            "Cable Routing"
        ],
        summary: "The left speaker's black housing wraps around the fan housing, driver facing up toward the bezel grille, while the orange-and-blue speaker harness runs in the channel along its edge.",
        sandboxObservation: "The left speaker's black housing wraps around the fan housing, driver facing up toward the bezel grille, while the orange-and-blue speaker harness runs in the channel along its edge.",
        technicalBreakdown: "The W500's speakers are a single assembly: two drivers joined by one long harness that runs across the machine, secured with tape at the factory. Each driver is held by two small silver M2 × 3 mm screws, and the manual's one routing note is to make sure the speaker connector is attached firmly before the covers go on.",
        defensePlaybook: [
            "Original file: EB7E85E8-4757-43FA-AF12-DA7D70859C19-photo-6B9FD223-6CE7-43F7-AA4B-66F6109190D6.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:11:56."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "One harness, two drivers: on this machine the whole stereo system is a single part.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-mystery-bracket",
        title: "The Mystery Bracket, Resting on the WiFi Card",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-mystery-bracket.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-mystery-bracket-thumb.jpg",
        downloadFilename: "92456A30-3C48-4D25-900E-0831AE5BD3DF-photo-1FD25F83-3DE7-44DD-9A87-0B4992AD40CF.jpg",
        tags: [
            "ThinkPad W500",
            "Mystery Part",
            "Teardown"
        ],
        summary: "A stamped-steel bracket turned up loose during the W500 teardown, photographed resting on the WiFi card — no obvious home, and not part of the speakers or the fan.",
        sandboxObservation: "A stamped-steel bracket turned up loose during the W500 teardown, photographed resting on the WiFi card — no obvious home, and not part of the speakers or the fan.",
        technicalBreakdown: "The bracket's center window clears the wireless card's antenna posts, which made it look like a card-bay cover at first. Identifying it took the part number stamped on its back (see the later capture in this set) and a Lenovo parts-list lookup.",
        defensePlaybook: [
            "Original file: 92456A30-3C48-4D25-900E-0831AE5BD3DF-photo-1FD25F83-3DE7-44DD-9A87-0B4992AD40CF.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 19:53:14."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Every teardown has one part that does not explain itself. This was the W500's.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-bracket-window",
        title: "Bracket Close-Up: Antenna Post Through the Window",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-window.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-window-thumb.jpg",
        downloadFilename: "6F5C87DE-29BE-4AAD-A07A-D729B34CA6F9-photo-B6069F7D-783C-47B7-9996-0CFDC51AFE13.jpg",
        tags: [
            "ThinkPad W500",
            "Intel WiFi Link 5100",
            "Antenna",
            "Bracket"
        ],
        summary: "The loose bracket laid over the WiFi Link 5100: a gold antenna connector pokes through its center window, and the card's MAIN and AUX labels show along its top edge.",
        sandboxObservation: "The loose bracket laid over the WiFi Link 5100: a gold antenna connector pokes through its center window, and the card's MAIN and AUX labels show along its top edge.",
        technicalBreakdown: "The Intel WiFi Link 5100 has two antenna jacks. The service manual's install note for a two-connector card: plug the gray cable into the jack labeled MAIN and the black cable into the jack labeled AUX. The white lead in the harness is a spare — this card has no third post for it.",
        defensePlaybook: [
            "Original file: 6F5C87DE-29BE-4AAD-A07A-D729B34CA6F9-photo-B6069F7D-783C-47B7-9996-0CFDC51AFE13.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 19:58:53."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The window fit the antenna post so well it earned a photo before the bracket's real identity surfaced.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-antenna-leads",
        title: "Antenna Leads: Gray to MAIN, Black to AUX",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-antenna-leads.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-antenna-leads-thumb.jpg",
        downloadFilename: "5D084A79-1A8D-4107-A256-0C8C05088A04-photo-DD498E42-036C-4700-AD1A-D1A8215F5EB2.jpg",
        tags: [
            "ThinkPad W500",
            "Antenna Leads",
            "WiFi Repair",
            "U.FL Connectors"
        ],
        summary: "The WiFi antenna leads mid-reconnection over the 5100 card — the gray lead's gold connector still dangling at the right of the frame, about to land on the MAIN post.",
        sandboxObservation: "The WiFi antenna leads mid-reconnection over the 5100 card — the gray lead's gold connector still dangling at the right of the frame, about to land on the MAIN post.",
        technicalBreakdown: "U.FL antenna connectors press straight down onto the card's posts until they click. Per the manual, gray goes to MAIN (jack 1) and black to AUX (jack 2) on this card; once seated, the leads dress back into their channels and guides so the keyboard bezel cannot pinch them.",
        defensePlaybook: [
            "Original file: 5D084A79-1A8D-4107-A256-0C8C05088A04-photo-DD498E42-036C-4700-AD1A-D1A8215F5EB2.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:03:17."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Two clicks and the W500 has its WiFi back — wired exactly the way the service manual calls for.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-kbd-bracket-in-hand",
        title: "Keyboard Support Bracket, In Hand",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-kbd-bracket-in-hand.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-kbd-bracket-in-hand-thumb.jpg",
        downloadFilename: "4F7C1D56-090A-4B15-91A8-64579EB4EE2D-photo-FF3AD0C2-EBB5-4669-9541-9112E10E885E.jpg",
        tags: [
            "ThinkPad W500",
            "Bracket",
            "Parts Identification"
        ],
        summary: "The mystery bracket in hand: a wide stamped-steel plate with a waffle grid, a large center window, and screw ears — clearly a structural plate, not a cover for any connector.",
        sandboxObservation: "The mystery bracket in hand: a wide stamped-steel plate with a waffle grid, a large center window, and screw ears — clearly a structural plate, not a cover for any connector.",
        technicalBreakdown: "Its size and screw tabs pointed at the keyboard area rather than the card bay, and the number stamped on its reverse — 45N5368 — is what pinned it down in the parts list as a keyboard support bracket.",
        defensePlaybook: [
            "Original file: 4F7C1D56-090A-4B15-91A8-64579EB4EE2D-photo-FF3AD0C2-EBB5-4669-9541-9112E10E885E.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:11:49."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Too big to be a cable clamp, too perforated to be a shield — the part number ended the guessing.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-bracket-part-stamp",
        title: "The Stamp That Solved It: 45N5368",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-part-stamp.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-part-stamp-thumb.jpg",
        downloadFilename: "407A8F23-1EE7-4C93-B8EC-BD218C2ED71B-photo-6E68CD26-B22B-4007-95FF-01B11BE531CD.jpg",
        tags: [
            "ThinkPad W500",
            "FRU 45N5368",
            "Keyboard Support Bracket",
            "Lenovo Parts"
        ],
        summary: "The bracket's reverse side, stamped 45N5368: Lenovo's keyboard support bracket for the discrete-graphics T500/W500 — a mid-production add-on against keyboard flex.",
        sandboxObservation: "The bracket's reverse side, stamped 45N5368: Lenovo's keyboard support bracket for the discrete-graphics T500/W500 — a mid-production add-on against keyboard flex.",
        technicalBreakdown: "These brackets were a running production change, which is why they never appear in the original service manual. They screw into existing tapped holes in the roll cage under the keyboard and support it from below — purely mechanical, nothing electrical, and plenty of machines shipped without one.",
        defensePlaybook: [
            "Original file: 407A8F23-1EE7-4C93-B8EC-BD218C2ED71B-photo-6E68CD26-B22B-4007-95FF-01B11BE531CD.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:12:33."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "One stamped number turned an unidentified plate into a documented part with a known job.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-rollcage-overview",
        title: "Roll Cage Exposed: WWAN Bay, Bluetooth Card, CMOS Battery",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-rollcage-overview.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-rollcage-overview-thumb.jpg",
        downloadFilename: "742C47F8-C0A5-4860-BB8A-470DDE98B23A-photo-1163EBCC-E60C-438C-AD2B-DB72F590B71A.jpg",
        tags: [
            "ThinkPad W500",
            "Roll Cage",
            "WWAN",
            "Bluetooth",
            "CMOS Battery"
        ],
        summary: "The W500's magnesium roll cage from above: the empty WWAN mini-PCIe slot at center, the green Bluetooth daughter card at left with the WiFi card below it, and the yellow CMOS battery at right.",
        sandboxObservation: "The W500's magnesium roll cage from above: the empty WWAN mini-PCIe slot at center, the green Bluetooth daughter card at left with the WiFi card below it, and the yellow CMOS battery at right.",
        technicalBreakdown: "The WWAN slot shipped empty on this machine and stays that way. The yellow pack is the backup (CMOS) battery — present and wired; it just needs to sit tucked into its recess so the palm rest does not crush it when the covers go back on.",
        defensePlaybook: [
            "Original file: 742C47F8-C0A5-4860-BB8A-470DDE98B23A-photo-1163EBCC-E60C-438C-AD2B-DB72F590B71A.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:13:56."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The full map of the card bay before the covers went back on — including the slot that was never populated.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-bracket-trial-fit",
        title: "Trial Fit: Bracket Over the Frame",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-trial-fit.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-trial-fit-thumb.jpg",
        downloadFilename: "D59DDAAC-0174-49B9-958B-F72F8DE710B6-photo-048EEEA0-49C2-4949-9434-EB66AFF0A008.jpg",
        tags: [
            "ThinkPad W500",
            "Keyboard Support Bracket",
            "Trial Fit",
            "Roll Cage"
        ],
        summary: "The keyboard support bracket laid over the roll cage under the keyboard area, its window clearing the frame's center cutout while its screw tabs hunt for their tapped holes.",
        sandboxObservation: "The keyboard support bracket laid over the roll cage under the keyboard area, its window clearing the frame's center cutout while its screw tabs hunt for their tapped holes.",
        technicalBreakdown: "The fit test for this bracket is mechanical: every ear has to land on a tapped hole in the magnesium, and the keyboard has to sit completely flat on top of it afterward. This one fought back — one corner reached past the frame's edge over the exposed board.",
        defensePlaybook: [
            "Original file: D59DDAAC-0174-49B9-958B-F72F8DE710B6-photo-048EEEA0-49C2-4949-9434-EB66AFF0A008.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:16:03."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A part can be identified and still refuse to go home. This is that fight, mid-round.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "thinkpad-w500-bracket-skipped",
        title: "Fought the Bracket, Skipped the Bracket",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-skipped.jpg",
        thumb: "images/gallery/additions-2026-12-02/thinkpad-w500-bracket-skipped-thumb.jpg",
        downloadFilename: "AD5C8D06-FBD7-49ED-B7A3-F8AD262AEFCA-photo-48300388-E311-4546-B3A7-838AC19EC485.jpg",
        tags: [
            "ThinkPad W500",
            "Optional Parts",
            "Repair Judgment",
            "Mining Rig"
        ],
        summary: "The support bracket sits unscrewed on the vent plate, mid-argument. Verdict: leave it out — this W500 is headed for headless mining duty over Tailscale and VNC, not typing.",
        sandboxObservation: "The support bracket sits unscrewed on the vent plate, mid-argument. Verdict: leave it out — this W500 is headed for headless mining duty over Tailscale and VNC, not typing.",
        technicalBreakdown: "The bracket only fights keyboard flex; the machine runs identically without it, and forcing a stamped plate into a fit it resists helps nothing. It was bagged and kept with the W500's spares instead. From here the reassembly order was bezel first, then keyboard, then palm rest.",
        defensePlaybook: [
            "Original file: AD5C8D06-FBD7-49ED-B7A3-F8AD262AEFCA-photo-48300388-E311-4546-B3A7-838AC19EC485.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 20:20:19."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Knowing a part is optional is a repair skill too. The bracket lost; the boot test won.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "officejet-wireless-new-lease",
        title: "OfficeJet Back Online: A New DHCP Lease (Sanitized)",
        category: "homelab",
        categoryLabel: "Homelab, Cloud & Linux Fleet",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-02/officejet-wireless-new-lease.jpg",
        thumb: "images/gallery/additions-2026-12-02/officejet-wireless-new-lease-thumb.jpg",
        downloadFilename: "A15B834A-BAF7-472E-BDDA-7EE65848D72F-photo-70FAD44D-3F3D-4F0D-B0CB-096412F666DD.jpg",
        tags: [
            "HP OfficeJet 5200",
            "Printer Relay",
            "DHCP",
            "Homelab Networking"
        ],
        summary: "The HP OfficeJet 5200's wireless screen after it powered back up from the December 2 switch shuffle — alive, but holding a new DHCP lease, so its LAN address had changed. The network identifiers in this capture are blurred.",
        sandboxObservation: "The HP OfficeJet 5200's wireless screen after it powered back up from the December 2 switch shuffle — alive, but holding a new DHCP lease, so its LAN address had changed. The network identifiers in this capture are blurred.",
        technicalBreakdown: "The address change broke the NUC's printer-relay, which proxies the printer's web UI at a fixed LAN address. The relay was repointed at the new lease and a static ARP entry added on the NUC so the printer stays pinned at its new address. The published copy of this photo is sanitized: the IP address, network name, MAC address, and host name values are blurred, with the screen labels left readable, and all EXIF metadata stripped.",
        defensePlaybook: [
            "Original file: A15B834A-BAF7-472E-BDDA-7EE65848D72F-photo-70FAD44D-3F3D-4F0D-B0CB-096412F666DD.jpg.",
            "Original dimensions: 1170 × 1560 pixels.",
            "Embedded capture date: 2026:12:02 21:02:29.",
            "Published copy sanitized and EXIF-stripped before upload."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The printer survived the shuffle; only its address did not. Repoint the relay, pin the ARP entry, printing restored.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "football-card-lot-collage",
        title: "Football Card Lot: All 33 Rescued Cards",
        category: "media",
        categoryLabel: "Collectibles & Local AI Scanning",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-12-01/football-card-lot-collage.jpg",
        thumb: "images/gallery/additions-2026-12-01/football-card-lot-collage-thumb.jpg",
        downloadFilename: "card-lot-collage-v1.png",
        tags: [
            "Football Trading Cards",
            "Card Vault",
            "PriceCharting Guide",
            "Bulk Lot Sale"
        ],
        summary: "All 33 football cards rescued from a backpack cleanout, scanned front and back with the Card Vault app: a Vikings-rookie-heavy stack (Ty Chandler \u00d710, Lewis Cine \u00d77, Andrew Booth Jr. \u00d76, Brian Asamoah II \u00d74) with a combined guide value of $32.35 \u2014 headed for one $10 bulk listing.",
        sandboxObservation: "All 33 football cards rescued from a backpack cleanout, scanned front and back with the Card Vault app: a Vikings-rookie-heavy stack (Ty Chandler \u00d710, Lewis Cine \u00d77, Andrew Booth Jr. \u00d76, Brian Asamoah II \u00d74) with a combined guide value of $32.35 \u2014 headed for one $10 bulk listing.",
        technicalBreakdown: "Each card was photographed with an iPhone and identified on the Mac by Card Vault (a free-tier Gemini API key, with a local Ollama vision model as fallback); a pricing worker matched 31 of 33 cards to ungraded guide references \u2014 Midpoint\u2019s PriceCharting catalog first, then CardSquad checklists and CardGrader/Waxroom reported sales. The identifications are AI-generated and still awaiting Andrew\u2019s confirmation against the photos. <a href=\"projects.html#football-card-lot-rescue-title\">Read more about the Football Card Lot Rescue project &rarr;</a>",
        defensePlaybook: [
            "Original file: card-lot-collage-v1.png (composite of the 33 Card Vault front scans).",
            "Original dimensions: 2590 \u00d7 1870 pixels.",
            "Guide total across 31 priced cards: $32.35 (checked December 1, 2026)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Thirty-three cards that were headed for the trash, inventoried and priced instead \u2014 the whole lot goes up at $10.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Card scans by Andrew Van Ek via Card Vault (built with OpenAI Codex). Collage, captioning and gallery integration with Muse (Meta)."
    },
{
        id: "macbook-pro-2011-battery-recycling",
        title: "Battery Recycling: 2011 MacBook Pro Pack, Terminals Taped",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/macbook-pro-2011-battery-recycling.jpg",
        thumb: "images/gallery/additions-2026-11-30/macbook-pro-2011-battery-recycling-thumb.jpg",
        downloadFilename: "807FBDB1-4181-4917-ADB4-19F4B96AC986.heic",
        tags: [
            "MacBook Pro 2011",
            "Battery Recycling",
            "Lithium Battery Safety",
        ],
        summary: "The 2011 MacBook Pro's removed battery rides in a bag pocket with its connector wrapped in clear tape \u2014 packed for safe transport to battery recycling on November 30, 2026.",
        sandboxObservation: "The 2011 MacBook Pro's removed battery rides in a bag pocket with its connector wrapped in clear tape \u2014 packed for safe transport to battery recycling on November 30, 2026.",
        technicalBreakdown: "Taping a removed lithium battery's terminals is the standard short-circuit precaution for transport, keeping the pack's contacts from bridging against cables or other metal in the bag. Andrew dropped the battery off at an electronics recycling center the same day; the 2011 MacBook Pro itself now runs battery-free as an Alpine Linux workstation.",
        defensePlaybook: [
            "Original file: 807FBDB1-4181-4917-ADB4-19F4B96AC986.heic",
            "Original dimensions: 4284 \u00d7 5712 pixels.",
            "Embedded capture date: 2026:11:30 13:05:54.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The battery's send-off portrait: removed, taped, and recycled \u2014 lithium packs stay out of household trash.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "glpi-inventory-dashboard",
        title: "GLPI: Fleet Inventory Dashboard",
        category: "homelab",
        categoryLabel: "ITSM & Fleet Inventory",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/glpi-inventory-dashboard.png",
        thumb: "images/gallery/additions-2026-11-30/glpi-inventory-dashboard-thumb.jpg",
        downloadFilename: "GLPI.png",
        tags: [
            "GLPI",
            "Asset Inventory",
            "Homelab Fleet",
        ],
        summary: "The GLPI dashboard for the homelab fleet, open in Chrome at the NUC's Tailscale address: 12.2K software entries, 11 computers, 1 monitor, and 4 users inventoried.",
        sandboxObservation: "The GLPI dashboard for the homelab fleet, open in Chrome at the NUC's Tailscale address: 12.2K software entries, 11 computers, 1 monitor, and 4 users inventoried.",
        technicalBreakdown: "The address bar shows the server's earlier node name (nucwol2-0--hdd) on port 9443, and the tickets-by-month chart covers October 2026 with a single ticket. GLPI later rode along with the NUC's SSD migration, and the fleet's agents were repointed to the new node name.",
        defensePlaybook: [
            "Original file: GLPI.png",
            "Original dimensions: 2880 × 1798 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture documents the self-hosted GLPI inventory running on the NUC before its storage migration.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "ddrescue-nuc-clone-success",
        title: "Project Transfer: ddrescue Clone Finishes Clean",
        category: "homelab",
        categoryLabel: "Disk Rescue & Cloning",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/ddrescue-nuc-clone-success.png",
        thumb: "images/gallery/additions-2026-11-30/ddrescue-nuc-clone-success-thumb.jpg",
        downloadFilename: "Project of transfer. (ddrescue success.).png",
        tags: [
            "ddrescue",
            "NUC",
            "SSD Migration",
        ],
        summary: "GNU ddrescue 1.30 reports the finished clone of the NUC's failing hard drive: 98,522 MB rescued in 58 minutes 5 seconds, with zero bad areas and zero read errors.",
        sandboxObservation: "GNU ddrescue 1.30 reports the finished clone of the NUC's failing hard drive: 98,522 MB rescued in 58 minutes 5 seconds, with zero bad areas and zero read errors.",
        technicalBreakdown: "The command cloned /dev/rdisk9 to /dev/rdisk7 from the Mac with a mapfile (alpine-clone.map) and a tee'd pass log; below it, an SSH login reaches the NUC's Alpine welcome banner. The clone later booted from the 240 GB WD Green SSD with all 45 services up.",
        defensePlaybook: [
            "Original file: Project of transfer. (ddrescue success.).png",
            "Original dimensions: 2880 × 1800 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture is the primary record of the rescue pass that moved the NUC from its failing HDD to an SSD.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "rclone-config-2011-alpine-vnc",
        title: "Setting Up rclone for Google Drive on the 2011 Alpine Mac",
        category: "homelab",
        categoryLabel: "Cloud Storage Mounts & Local AI",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/rclone-config-2011-alpine-vnc.png",
        thumb: "images/gallery/additions-2026-11-30/rclone-config-2011-alpine-vnc-thumb.jpg",
        downloadFilename: "setting_up_rclone_for_google_drive_image_generator_debianMacAlpineDiskin.png",
        tags: [
            "rclone",
            "Google Drive",
            "Alpine Linux",
        ],
        summary: "An LXTerminal on the 2011 MacBook Pro's Alpine desktop (over TigerVNC) shows rclone's backend picker during configuration — entry 24, Google Drive, sitting among the storage providers.",
        sandboxObservation: "An LXTerminal on the 2011 MacBook Pro's Alpine desktop (over TigerVNC) shows rclone's backend picker during configuration — entry 24, Google Drive, sitting among the storage providers.",
        technicalBreakdown: "The remote was named gdrive and later mounted at ~/gdrive with a boot-persistent helper; behind the terminal sit the three Start Monero launchers and the Conky gauges. The panel clock reads 23:21 on Sunday, November 29 — the mount was being set up to receive the local image generator's output.",
        defensePlaybook: [
            "Original file: setting_up_rclone_for_google_drive_image_generator_debianMacAlpineDiskin.png",
            "Original dimensions: 1791 × 1080 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture documents the Google Drive mount being prepared as the image generator's output destination.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "xmrig-msr-slow-mode-troubleshooting",
        title: "Mining Troubleshooting: XMRig Without Its MSR Mod",
        category: "homelab",
        categoryLabel: "Linux Fleet & Distributed Compute",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/xmrig-msr-slow-mode-troubleshooting.png",
        thumb: "images/gallery/additions-2026-11-30/xmrig-msr-slow-mode-troubleshooting-thumb.jpg",
        downloadFilename: "testing_out_mining-troubleshooting_setup_on_debian_mac.png",
        tags: [
            "XMRig",
            "RandomX",
            "Troubleshooting",
        ],
        summary: "XMRig starts on the 2011 MacBook Pro and complains in red: 'FAILED TO APPLY MSR MOD, HASHRATE WILL BE LOW' — the MSR kernel module is unavailable, fast RandomX mode is disabled by config, and the dataset falls back to slow mode with huge pages at 0%.",
        sandboxObservation: "XMRig starts on the 2011 MacBook Pro and complains in red: 'FAILED TO APPLY MSR MOD, HASHRATE WILL BE LOW' — the MSR kernel module is unavailable, fast RandomX mode is disabled by config, and the dataset falls back to slow mode with huge pages at 0%.",
        technicalBreakdown: "The log is timestamped November 29, 2026, 22:58, in the Start-Monero-Heavy.sh terminal. The fix applied the same night — loading the msr module persistently and switching the launchers to RandomX fast mode — brought huge pages to 100% (1168/1168).",
        defensePlaybook: [
            "Original file: testing_out_mining-troubleshooting_setup_on_debian_mac.png",
            "Original dimensions: 1166 × 1078 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture preserves the before state of the mining performance fix applied the same night.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "muse-da2011-slax-boot-drill",
        title: "Muse, Learning How to Try to Boot: the DA2011 Slax USB Drill",
        category: "homelab",
        categoryLabel: "Retro Mac Linux & Local AI",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/muse-da2011-slax-boot-drill.png",
        thumb: "images/gallery/additions-2026-11-30/muse-da2011-slax-boot-drill-thumb.jpg",
        downloadFilename: "Muse-LearningHowToTryToBoot.png",
        tags: [
            "Slax",
            "2011 MacBook Pro",
            "Boot USB",
        ],
        summary: "A chat capture of the boot drill for the DA2011 Slax USB on the 2011 MacBook Pro: plug the stick into a built-in port (not the hub), hold Option at power-on, and pick the volume labeled 'EFI Boot'.",
        sandboxObservation: "A chat capture of the boot drill for the DA2011 Slax USB on the 2011 MacBook Pro: plug the stick into a built-in port (not the hub), hold Option at power-on, and pick the volume labeled 'EFI Boot'.",
        technicalBreakdown: "The notes under the steps cover the first-boot setup script (the avanek account, SSH server, and x11vnc) and Slax's save-changes-to-the-stick behavior. The stick was later rebranded TKPD2009 for the ThinkPad W500 it will actually serve.",
        defensePlaybook: [
            "Original file: Muse-LearningHowToTryToBoot.png",
            "Original dimensions: 1492 × 792 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture documents the written procedure for booting the custom Slax stick on the 2011 Mac.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "kroll-identity-monitoring-dashboard",
        title: "Caring About Security and Safety: Kroll Identity Monitoring",
        category: "security",
        categoryLabel: "Identity & Security Monitoring",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/kroll-identity-monitoring-dashboard.png",
        thumb: "images/gallery/additions-2026-11-30/kroll-identity-monitoring-dashboard-thumb.jpg",
        downloadFilename: "caring about security and safety.png",
        tags: [
            "Identity Monitoring",
            "Kroll",
            "Credit Services",
        ],
        summary: "The Kroll monitoring dashboard shows the best possible state: 0 new alerts, an empty recent-alerts list, and a 'Congratulations! You have no alerts to review.' message.",
        sandboxObservation: "The Kroll monitoring dashboard shows the best possible state: 0 new alerts, an empty recent-alerts list, and a 'Congratulations! You have no alerts to review.' message.",
        technicalBreakdown: "The member number in the header was blacked out before this capture was shared. The dashboard's cards cover identity verification, identity-theft restoration assistance, and lost-wallet help, next to an FTC video on why identity theft matters.",
        defensePlaybook: [
            "Original file: caring about security and safety.png",
            "Original dimensions: 2880 × 1796 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture records a clean identity-monitoring check with no alerts outstanding.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "router-traffic-usage-investigation",
        title: "Investigating Traffic Usage on the Router",
        category: "homelab",
        categoryLabel: "Network Traffic Analysis",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/router-traffic-usage-investigation.png",
        thumb: "images/gallery/additions-2026-11-30/router-traffic-usage-investigation-thumb.jpg",
        downloadFilename: "investigating traffic usage router.png",
        tags: [
            "Router",
            "Traffic Monitor",
            "Networking",
        ],
        summary: "The router's traffic monitor plots hourly downstream and upstream usage for all devices, with the tooltip at hour 11 showing 1.2 GB downstream and 258.4 MB upstream.",
        sandboxObservation: "The router's traffic monitor plots hourly downstream and upstream usage for all devices, with the tooltip at hour 11 showing 1.2 GB downstream and 258.4 MB upstream.",
        technicalBreakdown: "Downstream peaks again around hour 15 at roughly 660 MB, while upstream holds a steadier 250–300 MB band through the middle of the day — the shape of a house full of always-on homelab gear.",
        defensePlaybook: [
            "Original file: investigating traffic usage router.png",
            "Original dimensions: 1512 × 1038 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture documents a manual review of where the day's bandwidth actually went.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "macos-vm-globalprotect-gvsu-login",
        title: "Testing GlobalProtect Sign-In Practice in the macOS VM",
        category: "vms",
        categoryLabel: "macOS Virtualization",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/macos-vm-globalprotect-gvsu-login.png",
        thumb: "images/gallery/additions-2026-11-30/macos-vm-globalprotect-gvsu-login-thumb.jpg",
        downloadFilename: "testing globalprotect sign-in (VM) practice (hide uni email).png",
        tags: [
            "GlobalProtect",
            "GVSU",
            "macOS VM",
        ],
        summary: "Inside the macOS 26 VM (VMware Workstation on the Windows PC), the GlobalProtect client reaches the Grand Valley State University login and waits at the password prompt.",
        sandboxObservation: "Inside the macOS 26 VM (VMware Workstation on the Windows PC), the GlobalProtect client reaches the Grand Valley State University login and waits at the password prompt.",
        technicalBreakdown: "The university email above the password field has been blurred for publication; the password field itself was empty. The VM's menu bar clock reads Sunday, November 29, 1:29 PM.",
        defensePlaybook: [
            "Original file: testing globalprotect sign-in (VM) practice (hide uni email).png",
            "Original dimensions: 1915 × 1069 pixels.",
            "Redaction: the account email was blurred before publication, per the filename's instruction.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture documents a practice run of the campus VPN sign-in inside the virtual machine.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "macos-vm-google-drive-signin",
        title: "Setting Up Google Drive in the macOS VM",
        category: "vms",
        categoryLabel: "macOS Virtualization & Developer Environment",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/macos-vm-google-drive-signin.png",
        thumb: "images/gallery/additions-2026-11-30/macos-vm-google-drive-signin-thumb.jpg",
        downloadFilename: "Setting Up Google Drive macOS VM (blur out email).png",
        tags: [
            "Google Drive",
            "macOS VM",
            "Copilot CLI",
        ],
        summary: "Two workstreams share one screen inside the macOS 26 VM: a Google sign-in for Drive for desktop on the left, and a GitHub Copilot session on the right, mid-way through staging a maintenance-page edit.",
        sandboxObservation: "Two workstreams share one screen inside the macOS 26 VM: a Google sign-in for Drive for desktop on the left, and a GitHub Copilot session on the right, mid-way through staging a maintenance-page edit.",
        technicalBreakdown: "The Google account email on the sign-in page has been blurred for publication. The Copilot pane records the careful wording chosen for an Apple ID sign-in finding — stating what was confirmed without overstating it. The menu bar reads Sunday, November 29, 1:27 PM.",
        defensePlaybook: [
            "Original file: Setting Up Google Drive macOS VM (blur out email).png",
            "Original dimensions: 1919 × 1080 pixels.",
            "Redaction: the account email was blurred before publication, per the filename's instruction.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture documents Drive being set up in the VM while an AI CLI worked the same machine.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "windows-11-arm-vm-install",
        title: "VM Setup: Installing Windows 11 ARM",
        category: "vms",
        categoryLabel: "ARM Virtualization",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/windows-11-arm-vm-install.png",
        thumb: "images/gallery/additions-2026-11-30/windows-11-arm-vm-install-thumb.jpg",
        downloadFilename: "vm setup installation arm.png",
        tags: [
            "Windows 11 ARM",
            "Virtualization",
            "Coursework",
        ],
        summary: "A Windows 11 ARM virtual machine installs in a window on the Mac — 11% complete — while coursework continues in ONLYOFFICE behind it; the open document is a CIS 430 intrusion-detection draft.",
        sandboxObservation: "A Windows 11 ARM virtual machine installs in a window on the Mac — 11% complete — while coursework continues in ONLYOFFICE behind it; the open document is a CIS 430 intrusion-detection draft.",
        technicalBreakdown: "A notification over the installer previews the same assignment ('Draft IDS requirements and examples'). The VM window's title bar reads 'Windows 11 ARM [Running]'.",
        defensePlaybook: [
            "Original file: vm setup installation arm.png",
            "Original dimensions: 2880 × 1800 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture documents an ARM Windows install proceeding in the background of coursework.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "line-endings-blessing-ssh-key-auth",
        title: "Quotes & More, Probably: a Blessing for Line Endings",
        category: "homelab",
        categoryLabel: "Remote Collaboration & Multi-Tasking",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-30/line-endings-blessing-ssh-key-auth.png",
        thumb: "images/gallery/additions-2026-11-30/line-endings-blessing-ssh-key-auth-thumb.jpg",
        downloadFilename: "quotes y more probably maybe.png",
        tags: [
            "SSH",
            "Blessings",
            "Terminal Hygiene",
        ],
        summary: "A chat blessing for terminal hygiene — 'May your line endings stay UNIX, your spaces remain spaces, your tabs never become four random spaces, and your smart quotes stay far away from terminals' — signed off with 'Mission status: SSH key auth appears operational.'",
        sandboxObservation: "A chat blessing for terminal hygiene — 'May your line endings stay UNIX, your spaces remain spaces, your tabs never become four random spaces, and your smart quotes stay far away from terminals' — signed off with 'Mission status: SSH key auth appears operational.'",
        technicalBreakdown: "The snippet comes from the session that set up key-based SSH access between the Windows PC and the Mac for the computer-use peer work; a small cowboy ASCII drawing rides along in the middle.",
        defensePlaybook: [
            "Original file: quotes y more probably maybe.png",
            "Original dimensions: 663 × 414 pixels.",
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The capture preserves a blessing bestowed on clean text files and working key auth.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with Muse (Meta)."
    },
{
        id: "galaxy-note10-5g-speedtest",
        title: "Galaxy Note 10+ 5G: Speedtest Snapshot",
        category: "homelab",
        categoryLabel: "Mobile Connectivity",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/galaxy-note10-5g-speedtest.jpg",
        thumb: "images/gallery/additions-2026-11-26/galaxy-note10-5g-speedtest-thumb.jpg",
        downloadFilename: "5g_Galaxy_Note_10+_5G.jpg",
        tags: [
            "Galaxy Note 10+ 5G",
            "Speedtest",
            "Mobile Networking"
        ],
        summary: "A Speedtest screen records 177 Mbps download and 17.1 Mbps upload on a T-Mobile US 5G connection.",
        sandboxObservation: "A Speedtest screen records 177 Mbps download and 17.1 Mbps upload on a T-Mobile US 5G connection.",
        technicalBreakdown: "The displayed result also shows 48 ms ping and 10 ms jitter. The filename identifies the handset as a Galaxy Note 10+ 5G.",
        defensePlaybook: [
            "Original file: 5g_Galaxy_Note_10+_5G.jpg",
            "Original dimensions: 720 × 1520 pixels.",
            "Embedded capture date: 2023:02:20 17:42:50 (UTC-05:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A recorded speed-test result from this handset and connection.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "fifa09-audio-exploration-disc-root",
        title: "FIFA 09 Audio Exploration: Where to Start",
        category: "media",
        categoryLabel: "Game Audio Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/fifa09-audio-exploration-disc-root.png",
        thumb: "images/gallery/additions-2026-11-26/fifa09-audio-exploration-disc-root-thumb.jpg",
        downloadFilename: "FIFA09 Music Extraction 1 - where to start.png",
        tags: [
            "FIFA 09 All-Play",
            "Dolphin",
            "Disc Filesystem"
        ],
        summary: "Dolphin’s Filesystem tab is open for FIFA 09 All-Play, showing the disc’s data partition and its top-level folders and files.",
        sandboxObservation: "Dolphin’s Filesystem tab is open for FIFA 09 All-Play, showing the disc’s data partition and its top-level folders and files.",
        technicalBreakdown: "The visible tree includes alocale, data, gui_netcore and ini, alongside build.txt, disc.ini and several game modules. This is the initial inspection stage identified by the filename.",
        defensePlaybook: [
            "Original file: FIFA09 Music Extraction 1 - where to start.png",
            "Original dimensions: 1180 × 1206 pixels."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A starting point for locating game audio assets.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "fifa09-audio-exploration-eatrax",
        title: "FIFA 09 Audio Exploration: Finding eatrax",
        category: "media",
        categoryLabel: "Game Audio Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/fifa09-audio-exploration-eatrax.png",
        thumb: "images/gallery/additions-2026-11-26/fifa09-audio-exploration-eatrax-thumb.jpg",
        downloadFilename: "FIFA09 Music Extraction 2 - eatrax finding.png",
        tags: [
            "FIFA 09 All-Play",
            "Audio Assets",
            "eatrax"
        ],
        summary: "The expanded FIFA 09 data folder shows an audio directory and an eatrax folder in Dolphin’s disc filesystem view.",
        sandboxObservation: "The expanded FIFA 09 data folder shows an audio directory and an eatrax folder in Dolphin’s disc filesystem view.",
        technicalBreakdown: "Visible audio filenames include aemsbank.big, aemsstrm.big and chants.big. The eatrax folder is listed at 213.92 MiB; its presence is the finding captured here.",
        defensePlaybook: [
            "Original file: FIFA09 Music Extraction 2 - eatrax finding.png",
            "Original dimensions: 885 × 1017 pixels."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Audio-related folders located during exploration; no extracted tracks are shown.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "hp-gpu-existing-thermal-paste",
        title: "HP Cooling Refresh: Existing GPU Paste",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/hp-gpu-existing-thermal-paste.png",
        thumb: "images/gallery/additions-2026-11-26/hp-gpu-existing-thermal-paste-thumb.jpg",
        downloadFilename: "GPU old paste.PNG",
        tags: [
            "GPU",
            "Thermal Paste",
            "HP Laptop"
        ],
        summary: "A phone image viewer shows the exposed GPU package on a laptop motherboard with old thermal paste remaining on its center.",
        sandboxObservation: "A phone image viewer shows the exposed GPU package on a laptop motherboard with old thermal paste remaining on its center.",
        technicalBreakdown: "Surrounding chips, mounting points and a light-colored pad are visible with the cooling assembly removed.",
        defensePlaybook: [
            "Original file: GPU old paste.PNG",
            "Original dimensions: 1170 × 2532 pixels.",
            "Embedded capture date: 2026:11:23 19:38:32."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The GPU contact surface before paste cleanup.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "hp-gpu-vram-pad-layout",
        title: "HP Cooling Refresh: GPU and Nearby Pad Layout",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/hp-gpu-vram-pad-layout.png",
        thumb: "images/gallery/additions-2026-11-26/hp-gpu-vram-pad-layout-thumb.jpg",
        downloadFilename: "GPUVRAMyPADZ.PNG",
        tags: [
            "GPU",
            "VRAM",
            "Thermal Pads"
        ],
        summary: "A wider view of the exposed GPU area shows old paste on the center package, nearby memory chips and a rectangular light-colored pad.",
        sandboxObservation: "A wider view of the exposed GPU area shows old paste on the center package, nearby memory chips and a rectangular light-colored pad.",
        technicalBreakdown: "The filename calls attention to GPU VRAM and pads. This view records their visible arrangement during disassembly.",
        defensePlaybook: [
            "Original file: GPUVRAMyPADZ.PNG",
            "Original dimensions: 1170 × 2532 pixels.",
            "Embedded capture date: 2026:11:23 19:40:03."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A reference view of the GPU area and adjacent components.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "tablet-resale-setup-screen",
        title: "Preparing a Tablet for Sale: Data-Wiping Reminder",
        category: "hardware",
        categoryLabel: "Device Resale Preparation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/tablet-resale-setup-screen.jpg",
        thumb: "images/gallery/additions-2026-11-26/tablet-resale-setup-screen-thumb.jpg",
        downloadFilename: "Preparing_Tablet_For_Selling_Underscores_Importance_of_Data_Wiping.jpg",
        tags: [
            "Tablet",
            "Resale",
            "Data Wiping"
        ],
        summary: "A tablet on a countertop displays its initial Start screen with language and accessibility controls.",
        sandboxObservation: "A tablet on a countertop displays its initial Start screen with language and accessibility controls.",
        technicalBreakdown: "The filename identifies preparation for selling and emphasizes data wiping. The setup screen records the visible handoff state; it does not by itself verify a wipe method or its completeness.",
        defensePlaybook: [
            "Original file: Preparing_Tablet_For_Selling_Underscores_Importance_of_Data_Wiping.jpg",
            "Original dimensions: 4000 × 3000 pixels.",
            "Embedded capture date: 2022:06:09 21:43:54 (UTC-04:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A reminder to check personal-data removal when preparing a device for resale.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "triple-screen-memory-snapshot",
        title: "Three-Screen Workload: High Memory Usage",
        category: "homelab",
        categoryLabel: "Desktop & Remote Workflows",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/triple-screen-memory-snapshot.png",
        thumb: "images/gallery/additions-2026-11-26/triple-screen-memory-snapshot-thumb.jpg",
        downloadFilename: "Triple_Screen_Same_for_WIndows_App_large_Ram_usage.png",
        tags: [
            "Task Manager",
            "Multiple Displays",
            "Memory Usage"
        ],
        summary: "A wide desktop capture spans three screens, with File Explorer and Task Manager at left, a macOS virtual-machine window in the middle, and BlueStacks App Player at right.",
        sandboxObservation: "A wide desktop capture spans three screens, with File Explorer and Task Manager at left, a macOS virtual-machine window in the middle, and BlueStacks App Player at right.",
        technicalBreakdown: "Task Manager shows 42.6/47.7 GB memory in use (89%) and an Intel Core i7-11800H. The filename relates this to Windows App workflows; the capture does not isolate one application as the cause of the memory usage.",
        defensePlaybook: [
            "Original file: Triple_Screen_Same_for_WIndows_App_large_Ram_usage.png",
            "Original dimensions: 5092 × 1197 pixels."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A workload snapshot showing high total memory use across a busy desktop.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "windows-usb-eject-troubleshooting",
        title: "Windows USB Eject Error During Troubleshooting",
        category: "homelab",
        categoryLabel: "Windows Troubleshooting",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/windows-usb-eject-troubleshooting.png",
        thumb: "images/gallery/additions-2026-11-26/windows-usb-eject-troubleshooting-thumb.jpg",
        downloadFilename: "Troubleshooting_This.png",
        tags: [
            "USB",
            "Safe Removal",
            "Troubleshooting"
        ],
        summary: "A Windows USB-removal dialog appears over a ChatGPT discussion of Task Manager’s Minimize on Use setting.",
        sandboxObservation: "A Windows USB-removal dialog appears over a ChatGPT discussion of Task Manager’s Minimize on Use setting.",
        technicalBreakdown: "The dialog says Windows cannot stop the WMS Volume Sideband 8 device because a program is still using it and asks for those programs to be closed.",
        defensePlaybook: [
            "Original file: Troubleshooting_This.png",
            "Original dimensions: 1028 × 1262 pixels."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The captured error documents an eject attempt blocked by an in-use device.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "galaxy-s7-battery-research-20230212",
        title: "Galaxy S7 Battery Research: February 12, 2023",
        category: "hardware",
        categoryLabel: "Repair Research & Right to Repair",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/galaxy-s7-battery-research-20230212.jpg",
        thumb: "images/gallery/additions-2026-11-26/galaxy-s7-battery-research-20230212-thumb.jpg",
        downloadFilename: "battery_troubleshooting_include_date_of_pic_righttorepair.jpg",
        tags: [
            "Galaxy S7",
            "Battery Research",
            "Right to Repair"
        ],
        summary: "A mobile search page shows a Samsung support result about removing the Galaxy S7 battery, followed by battery-replacement questions and a repair-service result.",
        sandboxObservation: "A mobile search page shows a Samsung support result about removing the Galaxy S7 battery, followed by battery-replacement questions and a repair-service result.",
        technicalBreakdown: "Embedded capture metadata dates this screenshot to February 12, 2023 at 10:46:24 PM, UTC−05:00. The October 27, 2022 date visible in the page belongs to the search result. The filename frames this as battery troubleshooting and right-to-repair research.",
        defensePlaybook: [
            "Original file: battery_troubleshooting_include_date_of_pic_righttorepair.jpg",
            "Original dimensions: 720 × 1520 pixels.",
            "Embedded capture date: 2023:02:12 22:46:24 (UTC-05:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A dated record of researching repair access and battery-service options.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "hp-cpu-cleaned-contact-surface",
        title: "HP Cooling Refresh: Cleaned CPU Surface",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/hp-cpu-cleaned-contact-surface.jpeg",
        thumb: "images/gallery/additions-2026-11-26/hp-cpu-cleaned-contact-surface-thumb.jpg",
        downloadFilename: "cleaned cpu no old paste.jpeg",
        tags: [
            "CPU",
            "Thermal Paste",
            "Cooling Maintenance"
        ],
        summary: "The exposed CPU package has a reflective center surface, with the lifted heatsink assembly and fan visible nearby.",
        sandboxObservation: "The exposed CPU package has a reflective center surface, with the lifted heatsink assembly and fan visible nearby.",
        technicalBreakdown: "The filename identifies this as the cleaned CPU after removing old paste. Paste residue remains visible on the raised heatsink contact plate.",
        defensePlaybook: [
            "Original file: cleaned cpu no old paste.jpeg",
            "Original dimensions: 5712 × 4284 pixels.",
            "Embedded capture date: 2026:11:23 19:44:00 (UTC-05:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The CPU-side contact surface after cleanup, before reassembly.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "hp-cooling-dust-blocked-fin-stack",
        title: "HP Cooling Refresh: Dust in the Exhaust Fins",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/hp-cooling-dust-blocked-fin-stack.jpeg",
        thumb: "images/gallery/additions-2026-11-26/hp-cooling-dust-blocked-fin-stack-thumb.jpg",
        downloadFilename: "grossventduringfreehpgamercpuandgputhermalswap.jpeg",
        tags: [
            "HP Laptop",
            "Dust Buildup",
            "Cooling Fins"
        ],
        summary: "A close-up of an opened laptop shows a dense band of dust along the heatsink fins next to the blower fan.",
        sandboxObservation: "A close-up of an opened laptop shows a dense band of dust along the heatsink fins next to the blower fan.",
        technicalBreakdown: "The filename places this in the CPU and GPU thermal refresh of a free HP gaming laptop. Dust is visible on the fin stack, fan blades and surrounding housing.",
        defensePlaybook: [
            "Original file: grossventduringfreehpgamercpuandgputhermalswap.jpeg",
            "Original dimensions: 5712 × 4284 pixels.",
            "Embedded capture date: 2026:11:23 19:43:58 (UTC-05:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The buildup exposed during cooling-system disassembly.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "hp-heatsink-assembly-underside",
        title: "HP Cooling Refresh: Heatsink Assembly Underside",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/hp-heatsink-assembly-underside.png",
        thumb: "images/gallery/additions-2026-11-26/hp-heatsink-assembly-underside-thumb.jpg",
        downloadFilename: "heatsink assy.PNG",
        tags: [
            "Heatsink",
            "Heat Pipes",
            "Thermal Pads"
        ],
        summary: "A hand holds the removed cooling assembly, exposing copper heat pipes, a paste-marked contact plate and several light-colored pads.",
        sandboxObservation: "A hand holds the removed cooling assembly, exposing copper heat pipes, a paste-marked contact plate and several light-colored pads.",
        technicalBreakdown: "The photograph records the underside of the assembly while the laptop remains open beneath it.",
        defensePlaybook: [
            "Original file: heatsink assy.PNG",
            "Original dimensions: 1170 × 2532 pixels.",
            "Embedded capture date: 2026:11:23 19:39:57."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A view of the cooling contact surfaces and pad placement during disassembly.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "textnow-sim-eligibility-exploration",
        title: "Exploring TextNow SIM Eligibility",
        category: "homelab",
        categoryLabel: "Mobile Connectivity Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/textnow-sim-eligibility-exploration.jpg",
        thumb: "images/gallery/additions-2026-11-26/textnow-sim-eligibility-exploration-thumb.jpg",
        downloadFilename: "looking into textnow freesim a while back ago always curious and exploring.jpg",
        tags: [
            "TextNow",
            "SIM",
            "Device Eligibility"
        ],
        summary: "TextNow’s device-eligibility page displays an activation-eligible message and a Buy a SIM Card button.",
        sandboxObservation: "TextNow’s device-eligibility page displays an activation-eligible message and a Buy a SIM Card button.",
        technicalBreakdown: "The filename describes curiosity about TextNow’s SIM service. The page advertises its talk-and-text offering as it appeared in this historical capture.",
        defensePlaybook: [
            "Original file: looking into textnow freesim a while back ago always curious and exploring.jpg",
            "Original dimensions: 1080 × 2340 pixels.",
            "Embedded capture date: 2022:10:23 21:34:46 (UTC-04:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "An eligibility-page exploration; a purchase or activation is not shown.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "copilot-questionable-hardware-drawer",
        title: "The Drawer of Questionable Hardware",
        category: "hardware",
        categoryLabel: "Repair Chat & Workshop Humor",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/copilot-questionable-hardware-drawer.png",
        thumb: "images/gallery/additions-2026-11-26/copilot-questionable-hardware-drawer-thumb.jpg",
        downloadFilename: "maybe more funny tho.PNG",
        tags: [
            "Copilot",
            "Fury G8",
            "Workshop Humor"
        ],
        summary: "A Copilot reply mixes a pre-reassembly checklist with a joke about parts recovered from the Drawer of Questionable Hardware.",
        sandboxObservation: "A Copilot reply mixes a pre-reassembly checklist with a joke about parts recovered from the Drawer of Questionable Hardware.",
        technicalBreakdown: "The reply discusses checking the touchpad, keyboard and added RAM, then imagines a Fury G8 showing 48 GB and becoming a local LLM box. These are the assistant’s proposed checks and conditional remarks.",
        defensePlaybook: [
            "Original file: maybe more funny tho.PNG",
            "Original dimensions: 1170 × 2532 pixels.",
            "Embedded capture date: 2026:11:23 19:25:15."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Workshop humor captured during a hardware discussion.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "task-manager-minimize-on-use-exploration",
        title: "Curiosity in Task Manager: Minimize on Use",
        category: "homelab",
        categoryLabel: "Windows Interface Exploration",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/task-manager-minimize-on-use-exploration.png",
        thumb: "images/gallery/additions-2026-11-26/task-manager-minimize-on-use-exploration-thumb.jpg",
        downloadFilename: "minimize_on_use_TASKMANAGER_what_we_learned_curiosity.png",
        tags: [
            "Task Manager",
            "Minimize on Use",
            "Learning"
        ],
        summary: "A ChatGPT exchange asks what Task Manager’s Minimize on Use setting means and displays an explanation centered on switching to another application.",
        sandboxObservation: "A ChatGPT exchange asks what Task Manager’s Minimize on Use setting means and displays an explanation centered on switching to another application.",
        technicalBreakdown: "The response contrasts the checked and unchecked settings and describes the Switch to action. This capture records the explanation being explored rather than a live before-and-after test.",
        defensePlaybook: [
            "Original file: minimize_on_use_TASKMANAGER_what_we_learned_curiosity.png",
            "Original dimensions: 1652 × 1146 pixels."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A small interface option investigated through a question-and-answer exchange.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "hp-cpu-old-paste-heatsink-lift",
        title: "HP Cooling Refresh: CPU Paste Before Cleanup",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/hp-cpu-old-paste-heatsink-lift.png",
        thumb: "images/gallery/additions-2026-11-26/hp-cpu-old-paste-heatsink-lift-thumb.jpg",
        downloadFilename: "oldthermalpaste.PNG",
        tags: [
            "CPU",
            "Old Thermal Paste",
            "Disassembly"
        ],
        summary: "A phone image viewer shows the heatsink raised above a laptop CPU, revealing the old paste at the contact area.",
        sandboxObservation: "A phone image viewer shows the heatsink raised above a laptop CPU, revealing the old paste at the contact area.",
        technicalBreakdown: "The motherboard and memory modules remain visible underneath the lifted cooling assembly.",
        defensePlaybook: [
            "Original file: oldthermalpaste.PNG",
            "Original dimensions: 1170 × 2532 pixels.",
            "Embedded capture date: 2026:11:23 19:35:05."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The paste condition recorded before CPU-surface cleanup.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "apple-watch-presentation-shortcut-complication",
        title: "Apple Watch Presentation Shortcut: Complication Setup",
        category: "media",
        categoryLabel: "Apple Watch Automation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/apple-watch-presentation-shortcut-complication.png",
        thumb: "images/gallery/additions-2026-11-26/apple-watch-presentation-shortcut-complication-thumb.jpg",
        downloadFilename: "setting up rather adding shortcut of presentation to apple watch (post iphone addition and creation).png",
        tags: [
            "Apple Watch",
            "Shortcuts",
            "Presentations"
        ],
        summary: "The iPhone Watch app’s Complications picker shows Shortcuts selected, with Run Shortcut listed beneath it.",
        sandboxObservation: "The iPhone Watch app’s Complications picker shows Shortcuts selected, with Run Shortcut listed beneath it.",
        technicalBreakdown: "The filename identifies this as adding access to an existing presentation shortcut after its creation on iPhone. The screenshot shows the complication selection stage.",
        defensePlaybook: [
            "Original file: setting up rather adding shortcut of presentation to apple watch (post iphone addition and creation).png",
            "Original dimensions: 700 × 1332 pixels."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "Shortcut access being added to a watch face; a running presentation is not shown.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "galaxy-a50s-apple-style-customization",
        title: "Galaxy A50s: Apple-Style Customization",
        category: "media",
        categoryLabel: "Mobile Interface Creativity",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/galaxy-a50s-apple-style-customization.jpg",
        thumb: "images/gallery/additions-2026-11-26/galaxy-a50s-apple-style-customization-thumb.jpg",
        downloadFilename: "shows customization making galaxy a50s look like apple creativity.jpg",
        tags: [
            "Galaxy A50s",
            "Customization",
            "Lock Screen"
        ],
        summary: "A customized lock screen uses a large centered clock, lock icon, bottom gesture bar, flashlight and camera icons over a coastal wallpaper.",
        sandboxObservation: "A customized lock screen uses a large centered clock, lock icon, bottom gesture bar, flashlight and camera icons over a coastal wallpaper.",
        technicalBreakdown: "The filename identifies a Galaxy A50s styled to resemble an Apple interface. The visible date reads Friday, 7 October.",
        defensePlaybook: [
            "Original file: shows customization making galaxy a50s look like apple creativity.jpg",
            "Original dimensions: 1080 × 2340 pixels.",
            "Embedded capture date: 2022:10:07 15:17:44 (UTC-04:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A mobile personalization experiment in interface appearance.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "laptop-trackpad-cable-inspection",
        title: "Trackpad Cable Inspection for Headless Use",
        category: "hardware",
        categoryLabel: "Hardware Repair & Maintenance",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/laptop-trackpad-cable-inspection.png",
        thumb: "images/gallery/additions-2026-11-26/laptop-trackpad-cable-inspection-thumb.jpg",
        downloadFilename: "trackpad cables what to disconnect for headless.PNG",
        tags: [
            "Trackpad",
            "Ribbon Cables",
            "Headless Repurposing"
        ],
        summary: "A hand points toward ribbon-cable connectors beside the trackpad inside an opened laptop.",
        sandboxObservation: "A hand points toward ribbon-cable connectors beside the trackpad inside an opened laptop.",
        technicalBreakdown: "The filename identifies the question as which trackpad cable to disconnect for headless use. The photograph shows the connector area being inspected, without documenting a completed disconnection.",
        defensePlaybook: [
            "Original file: trackpad cables what to disconnect for headless.PNG",
            "Original dimensions: 1170 × 2532 pixels.",
            "Embedded capture date: 2026:11:23 19:28:29."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A physical reference for a laptop-repurposing discussion.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "wii-u-resale-presentation",
        title: "Wii U Sale Preparation: Neatness and Presentation",
        category: "hardware",
        categoryLabel: "Device Resale Preparation",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/wii-u-resale-presentation.jpg",
        thumb: "images/gallery/additions-2026-11-26/wii-u-resale-presentation-thumb.jpg",
        downloadFilename: "wiiu_sale_underscores_importance_of_neatness_and_presentability.jpg",
        tags: [
            "Wii U",
            "Resale",
            "Presentation"
        ],
        summary: "A Wii U console, GamePad, controllers, power adapters, cables, sensor bar and retail box are arranged on a bordered white surface.",
        sandboxObservation: "A Wii U console, GamePad, controllers, power adapters, cables, sensor bar and retail box are arranged on a bordered white surface.",
        technicalBreakdown: "The filename emphasizes neatness and presentability when preparing the system for sale. The photograph lays out the included hardware and accessories for inspection.",
        defensePlaybook: [
            "Original file: wiiu_sale_underscores_importance_of_neatness_and_presentability.jpg",
            "Original dimensions: 4000 × 3000 pixels.",
            "Embedded capture date: 2022:06:22 20:02:04 (UTC-04:00)."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "A deliberately arranged resale photograph; a completed sale is not shown.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },
    {
        id: "windows-app-rdp-certificate-prompt",
        title: "Windows App RDP: Investigating the Certificate Prompt",
        category: "homelab",
        categoryLabel: "Remote Connection Troubleshooting",
        badgeClass: "badge-info",
        image: "images/gallery/additions-2026-11-26/windows-app-rdp-certificate-prompt.png",
        thumb: "images/gallery/additions-2026-11-26/windows-app-rdp-certificate-prompt-thumb.jpg",
        downloadFilename: "winapp - troubleshooting hiding this for more effective connections (Faster).png",
        tags: [
            "Windows App",
            "RDP",
            "Certificate Trust"
        ],
        summary: "A macOS remote-desktop connection dialog reports that the RDP host’s certificate cannot be verified back to a root certificate.",
        sandboxObservation: "A macOS remote-desktop connection dialog reports that the RDP host’s certificate cannot be verified back to a root certificate.",
        technicalBreakdown: "The filename describes investigating the repeated prompt to make connections faster. Show Certificate, Cancel and Continue controls are visible; no changed trust setting or completed fix is shown.",
        defensePlaybook: [
            "Original file: winapp - troubleshooting hiding this for more effective connections (Faster).png",
            "Original dimensions: 1628 × 660 pixels."
        ],
        playbookHeading: "Capture Details",
        outcomeHeading: "What This Capture Shows",
        containment: "The certificate prompt captured as the starting point for troubleshooting.",
        actionText: "View Capture &amp; Details &rarr;",
        observationHeading: "Visible in the Capture",
        technicalHeading: "Details & Context",
        credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
    },

        {
            id: "watchmouseremote-xcode-signing-codex",
            title: "WatchMouseRemote: Xcode Signing Setup with Codex",
            category: "homelab",
            categoryLabel: "Apple Watch Development",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/watchmouseremote-xcode-signing-codex.png",
            thumb: "images/gallery/homelab-tour-2026-11-26/watchmouseremote-xcode-signing-codex-thumb.jpg",
            downloadFilename: "codex xcode setup stuf.png",
            tags: [
                "Xcode",
                "watchOS",
                "Codex"
            ],
            summary: "Xcode shows the WatchMouseRemote project with Build Settings open, a Personal Team selected under Development Team, and watchOS and iOS simulator downloads at the upper right. A Codex session is visible behind Xcode.",
            sandboxObservation: "Xcode shows the WatchMouseRemote project with Build Settings open, a Personal Team selected under Development Team, and watchOS and iOS simulator downloads at the upper right. A Codex session is visible behind Xcode.",
            technicalBreakdown: "The project navigator includes Swift source files named WatchMouseRemoteApp, ContentView, UDPClient and SettingsView. The selected run destination is Any watchOS Device.",
            defensePlaybook: [
                "Source file: codex xcode setup stuf.png",
                "Screenshot of the WatchMouseRemote project setup in Xcode.",
                "Original dimensions: 1915 × 1080 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "Development setup in progress: Xcode signing settings and simulator downloads are visible.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "Development Setup",
            technicalHeading: "Visible Project Details",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-005s-desk-fan",
            title: "Homelab Tour: Desk Fan Close-Up",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-005s-desk-fan.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-005s-desk-fan-thumb.jpg",
            downloadFilename: "frame_005s.jpg",
            tags: [
                "Room Tour",
                "Desk Setup",
                "Fan"
            ],
            summary: "A small circular desk fan sits on a light-colored surface against the wall. A cable and a dark rectangular device are visible alongside it.",
            sandboxObservation: "A small circular desk fan sits on a light-colored surface against the wall. A cable and a dark rectangular device are visible alongside it.",
            technicalBreakdown: "A close-up of the everyday desk setup at the start of the room tour.",
            defensePlaybook: [
                "Source file: frame_005s.jpg",
                "Video timestamp: 5 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A close-up of the everyday desk setup at the start of the room tour.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-020s-display-keyboard",
            title: "Homelab Tour: Display and Keyboard Corner",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-020s-display-keyboard.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-020s-display-keyboard-thumb.jpg",
            downloadFilename: "frame_020s.jpg",
            tags: [
                "Room Tour",
                "Display",
                "Keyboard"
            ],
            summary: "A dark display and a keyboard on a wooden surface fill this vertical frame. Cables and part of the surrounding furniture are visible at the edge.",
            sandboxObservation: "A dark display and a keyboard on a wooden surface fill this vertical frame. Cables and part of the surrounding furniture are visible at the edge.",
            technicalBreakdown: "This angle records the display and input-device corner of the room.",
            defensePlaybook: [
                "Source file: frame_020s.jpg",
                "Video timestamp: 20 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "This angle records the display and input-device corner of the room.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-045s-behind-shelf",
            title: "Homelab Tour: Cabling Behind the Shelf",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-045s-behind-shelf.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-045s-behind-shelf-thumb.jpg",
            downloadFilename: "frame_045s.jpg",
            tags: [
                "Room Tour",
                "Cabling",
                "Shelving"
            ],
            summary: "A narrow view behind the shelving shows hanging cables, power connections and adapters alongside the wooden support.",
            sandboxObservation: "A narrow view behind the shelving shows hanging cables, power connections and adapters alongside the wooden support.",
            technicalBreakdown: "The camera looks into the gap between the shelving and wall.",
            defensePlaybook: [
                "Source file: frame_045s.jpg",
                "Video timestamp: 45 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "The camera looks into the gap between the shelving and wall.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-095s-shelf-laptop",
            title: "Homelab Tour: Laptop Shelf and Cable Run",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-095s-shelf-laptop.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-095s-shelf-laptop-thumb.jpg",
            downloadFilename: "frame_095s.jpg",
            tags: [
                "Room Tour",
                "Laptop",
                "Cabling"
            ],
            summary: "An open laptop sits on a shelf beside a vertical wooden support. White and yellow cables run through the front and side of the frame.",
            sandboxObservation: "An open laptop sits on a shelf beside a vertical wooden support. White and yellow cables run through the front and side of the frame.",
            technicalBreakdown: "A shelf-level view of the laptop and the cables around it.",
            defensePlaybook: [
                "Source file: frame_095s.jpg",
                "Video timestamp: 95 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A shelf-level view of the laptop and the cables around it.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-120s-laptop-keyboards",
            title: "Homelab Tour: Laptop Keyboards from Above",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-120s-laptop-keyboards.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-120s-laptop-keyboards-thumb.jpg",
            downloadFilename: "frame_120s.jpg",
            tags: [
                "Room Tour",
                "Laptops",
                "Shelving"
            ],
            summary: "Two laptop keyboard areas appear in a downward-looking view beside a crowded shelf of cables and equipment.",
            sandboxObservation: "Two laptop keyboard areas appear in a downward-looking view beside a crowded shelf of cables and equipment.",
            technicalBreakdown: "This angle shows how the laptops sit alongside the rest of the shelving.",
            defensePlaybook: [
                "Source file: frame_120s.jpg",
                "Video timestamp: 120 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "This angle shows how the laptops sit alongside the rest of the shelving.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-145s-open-frame-rig",
            title: "Homelab Tour: Open Frame Hardware, Side Angle",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-145s-open-frame-rig.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-145s-open-frame-rig-thumb.jpg",
            downloadFilename: "frame_145s.jpg",
            tags: [
                "Room Tour",
                "Open Hardware",
                "Cabling"
            ],
            summary: "A tall assembly with red and blue supports stands beside a wooden shelf. Exposed hardware, a fan and cabling are visible along its side.",
            sandboxObservation: "A tall assembly with red and blue supports stands beside a wooden shelf. Exposed hardware, a fan and cabling are visible along its side.",
            technicalBreakdown: "A side angle of the open hardware arrangement already featured elsewhere in the gallery.",
            defensePlaybook: [
                "Source file: frame_145s.jpg",
                "Video timestamp: 145 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A side angle of the open hardware arrangement already featured elsewhere in the gallery.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-170s-motion-transition",
            title: "Homelab Tour: Motion-Blurred Shelf Transition",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-170s-motion-transition.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-170s-motion-transition-thumb.jpg",
            downloadFilename: "frame_170s.jpg",
            tags: [
                "Room Tour",
                "Video Frame",
                "Shelving"
            ],
            summary: "This motion-blurred frame catches dark equipment, shelving and cables as the camera moves through the room.",
            sandboxObservation: "This motion-blurred frame catches dark equipment, shelving and cables as the camera moves through the room.",
            technicalBreakdown: "Preserved as a transition frame from the tour, with the movement visible in the image.",
            defensePlaybook: [
                "Source file: frame_170s.jpg",
                "Video timestamp: 170 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "Preserved as a transition frame from the tour, with the movement visible in the image.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-190s-window-table",
            title: "Homelab Tour: Small Device on the Window Table",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-190s-window-table.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-190s-window-table-thumb.jpg",
            downloadFilename: "frame_190s.jpg",
            tags: [
                "Room Tour",
                "Tabletop",
                "Cabling"
            ],
            summary: "A small rectangular device rests on a wooden table near a window, with several cables running across the surface. Yellow accents are visible on the device.",
            sandboxObservation: "A small rectangular device rests on a wooden table near a window, with several cables running across the surface. Yellow accents are visible on the device.",
            technicalBreakdown: "A closing room-tour angle of the window-side tabletop.",
            defensePlaybook: [
                "Source file: frame_190s.jpg",
                "Video timestamp: 190 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A closing room-tour angle of the window-side tabletop.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-002s-wall-display-fan",
            title: "Homelab Tour: Wall Display beside the Fan",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-002s-wall-display-fan.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-002s-wall-display-fan-thumb.jpg",
            downloadFilename: "homelab_t002s.jpg",
            tags: [
                "Room Tour",
                "Wall Display",
                "Desk Setup"
            ],
            summary: "A small wall-mounted digital display is visible above a light-colored surface, with the edge of a circular fan beside it.",
            sandboxObservation: "A small wall-mounted digital display is visible above a light-colored surface, with the edge of a circular fan beside it.",
            technicalBreakdown: "An opening view of the wall display and fan corner.",
            defensePlaybook: [
                "Source file: homelab_t002s.jpg",
                "Video timestamp: 2 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "An opening view of the wall display and fan corner.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-010s-controller-surface",
            title: "Homelab Tour: Controller on the Side Surface",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-010s-controller-surface.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-010s-controller-surface-thumb.jpg",
            downloadFilename: "homelab_t010s.jpg",
            tags: [
                "Room Tour",
                "Controller",
                "Accessories"
            ],
            summary: "A game controller and a small dark device sit on a light-colored surface beside the wall. Cables trail away from the devices.",
            sandboxObservation: "A game controller and a small dark device sit on a light-colored surface beside the wall. Cables trail away from the devices.",
            technicalBreakdown: "A casual detail of the controller and nearby accessories in the room.",
            defensePlaybook: [
                "Source file: homelab_t010s.jpg",
                "Video timestamp: 10 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A casual detail of the controller and nearby accessories in the room.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-022s-display-keyboard-wide",
            title: "Homelab Tour: Display and Keyboard, Wider View",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-022s-display-keyboard-wide.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-022s-display-keyboard-wide-thumb.jpg",
            downloadFilename: "homelab_t022s.jpg",
            tags: [
                "Room Tour",
                "Display",
                "Keyboard"
            ],
            summary: "A large dark display sits above a keyboard on a wooden work surface. The frame includes the cabinet or support below.",
            sandboxObservation: "A large dark display sits above a keyboard on a wooden work surface. The frame includes the cabinet or support below.",
            technicalBreakdown: "A wider view of the display corner than the earlier 20-second capture.",
            defensePlaybook: [
                "Source file: homelab_t022s.jpg",
                "Video timestamp: 22 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A wider view of the display corner than the earlier 20-second capture.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-026s-side-display",
            title: "Homelab Tour: Display Corner from the Side",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-026s-side-display.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-026s-side-display-thumb.jpg",
            downloadFilename: "homelab_t026s.jpg",
            tags: [
                "Room Tour",
                "Display",
                "Shelving"
            ],
            summary: "The side of a display and the keyboard surface appear beside pale shelving. A green item rests above and cables hang along the side.",
            sandboxObservation: "The side of a display and the keyboard surface appear beside pale shelving. A green item rests above and cables hang along the side.",
            technicalBreakdown: "This angle shows the furniture and cable routing around the display corner.",
            defensePlaybook: [
                "Source file: homelab_t026s.jpg",
                "Video timestamp: 26 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "This angle shows the furniture and cable routing around the display corner.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-050s-lower-cable-view",
            title: "Homelab Tour: Lower Shelf and Cable Detail",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-050s-lower-cable-view.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-050s-lower-cable-view-thumb.jpg",
            downloadFilename: "homelab_t050s.jpg",
            tags: [
                "Room Tour",
                "Cabling",
                "Video Frame"
            ],
            summary: "A downward-looking frame captures a patterned dark surface, the edge of shelving, and a small cluster of cables near the lower corner.",
            sandboxObservation: "A downward-looking frame captures a patterned dark surface, the edge of shelving, and a small cluster of cables near the lower corner.",
            technicalBreakdown: "A close angle from the lower part of the room-tour camera sweep.",
            defensePlaybook: [
                "Source file: homelab_t050s.jpg",
                "Video timestamp: 50 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A close angle from the lower part of the room-tour camera sweep.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-062s-front-laptop",
            title: "Homelab Tour: Front View of the Shelf Laptop",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-062s-front-laptop.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-062s-front-laptop-thumb.jpg",
            downloadFilename: "homelab_t062s.jpg",
            tags: [
                "Room Tour",
                "Laptop",
                "Shelving"
            ],
            summary: "An open silver-colored laptop faces the camera from a wooden shelf, with a dark display reflecting warm light. Cabling hangs below.",
            sandboxObservation: "An open silver-colored laptop faces the camera from a wooden shelf, with a dark display reflecting warm light. Cabling hangs below.",
            technicalBreakdown: "A direct front view of the laptop in the shelving arrangement.",
            defensePlaybook: [
                "Source file: homelab_t062s.jpg",
                "Video timestamp: 62 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A direct front view of the laptop in the shelving arrangement.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-074s-wall-ledge-phone",
            title: "Homelab Tour: Phone on the Wall Ledge",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-074s-wall-ledge-phone.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-074s-wall-ledge-phone-thumb.jpg",
            downloadFilename: "homelab_t074s.jpg",
            tags: [
                "Room Tour",
                "Phone",
                "Wall Ledge"
            ],
            summary: "A dark smartphone lies on a narrow light-colored ledge beside the wall, with the display edge and cables visible to the left.",
            sandboxObservation: "A dark smartphone lies on a narrow light-colored ledge beside the wall, with the display edge and cables visible to the left.",
            technicalBreakdown: "A close look at the ledge and one of the phones positioned around the setup.",
            defensePlaybook: [
                "Source file: homelab_t074s.jpg",
                "Video timestamp: 74 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A close look at the ledge and one of the phones positioned around the setup.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-086s-controller-wall",
            title: "Homelab Tour: Controller and Wall Cable",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-086s-controller-wall.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-086s-controller-wall-thumb.jpg",
            downloadFilename: "homelab_t086s.jpg",
            tags: [
                "Room Tour",
                "Controller",
                "Cabling"
            ],
            summary: "A controller rests on a light-colored surface below a mostly bare wall. A pale cable runs upward toward a small dark fitting.",
            sandboxObservation: "A controller rests on a light-colored surface below a mostly bare wall. A pale cable runs upward toward a small dark fitting.",
            technicalBreakdown: "A wider angle on the controller corner and the cable above it.",
            defensePlaybook: [
                "Source file: homelab_t086s.jpg",
                "Video timestamp: 86 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A wider angle on the controller corner and the cable above it.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-094s-laptop-side-cables",
            title: "Homelab Tour: Laptop Shelf from the Side",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-094s-laptop-side-cables.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-094s-laptop-side-cables-thumb.jpg",
            downloadFilename: "homelab_t094s.jpg",
            tags: [
                "Room Tour",
                "Laptop",
                "Shelving"
            ],
            summary: "An open dark laptop sits beside the wooden shelf upright. Cables cross the view and additional equipment is visible on the shelf below.",
            sandboxObservation: "An open dark laptop sits beside the wooden shelf upright. Cables cross the view and additional equipment is visible on the shelf below.",
            technicalBreakdown: "This side angle records the spacing between the laptop, upright and lower equipment.",
            defensePlaybook: [
                "Source file: homelab_t094s.jpg",
                "Video timestamp: 94 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "This side angle records the spacing between the laptop, upright and lower equipment.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-114s-shelf-support-cables",
            title: "Homelab Tour: Shelf Support and Hanging Cables",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-114s-shelf-support-cables.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-114s-shelf-support-cables-thumb.jpg",
            downloadFilename: "homelab_t114s.jpg",
            tags: [
                "Room Tour",
                "Shelving",
                "Cabling"
            ],
            summary: "A wooden upright divides the frame, with hanging white cables, a yellow cable and a small light-colored device on the shelf below.",
            sandboxObservation: "A wooden upright divides the frame, with hanging white cables, a yellow cable and a small light-colored device on the shelf below.",
            technicalBreakdown: "A close view of the support and cable paths between shelf levels.",
            defensePlaybook: [
                "Source file: homelab_t114s.jpg",
                "Video timestamp: 114 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A close view of the support and cable paths between shelf levels.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-138s-red-support-closeup",
            title: "Homelab Tour: Red Support and Exposed Hardware",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-138s-red-support-closeup.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-138s-red-support-closeup-thumb.jpg",
            downloadFilename: "homelab_t138s.jpg",
            tags: [
                "Room Tour",
                "Open Hardware",
                "Close-Up"
            ],
            summary: "A close-up shows a red vertical support beside exposed boards and wiring. Part of a hand is visible near the hardware.",
            sandboxObservation: "A close-up shows a red vertical support beside exposed boards and wiring. Part of a hand is visible near the hardware.",
            technicalBreakdown: "This frame captures a closer camera pass beside the open hardware assembly.",
            defensePlaybook: [
                "Source file: homelab_t138s.jpg",
                "Video timestamp: 138 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "This frame captures a closer camera pass beside the open hardware assembly.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-154s-cables-laptop-edge",
            title: "Homelab Tour: Cable Bundle beside a Laptop",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-154s-cables-laptop-edge.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-154s-cables-laptop-edge-thumb.jpg",
            downloadFilename: "homelab_t154s.jpg",
            tags: [
                "Room Tour",
                "Cabling",
                "Laptop"
            ],
            summary: "A bundle of cables fills the space beside the wooden shelf, with the edge of a silver-colored laptop keyboard at the lower right.",
            sandboxObservation: "A bundle of cables fills the space beside the wooden shelf, with the edge of a silver-colored laptop keyboard at the lower right.",
            technicalBreakdown: "A close angle on the cable routing between the shelf equipment and laptop.",
            defensePlaybook: [
                "Source file: homelab_t154s.jpg",
                "Video timestamp: 154 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A close angle on the cable routing between the shelf equipment and laptop.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-166s-two-laptops",
            title: "Homelab Tour: Two Laptops beside the Rack",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-166s-two-laptops.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-166s-two-laptops-thumb.jpg",
            downloadFilename: "homelab_t166s.jpg",
            tags: [
                "Room Tour",
                "Laptops",
                "Shelving"
            ],
            summary: "Two silver-colored laptop keyboard areas are visible one above the other beside a wooden shelf. Equipment and cables occupy the neighboring space.",
            sandboxObservation: "Two silver-colored laptop keyboard areas are visible one above the other beside a wooden shelf. Equipment and cables occupy the neighboring space.",
            technicalBreakdown: "A later downward-looking angle of the laptops alongside the rack.",
            defensePlaybook: [
                "Source file: homelab_t166s.jpg",
                "Video timestamp: 166 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A later downward-looking angle of the laptops alongside the rack.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-182s-floor-cable-loop",
            title: "Homelab Tour: Floor-Level Yellow Cable",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-182s-floor-cable-loop.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-182s-floor-cable-loop-thumb.jpg",
            downloadFilename: "homelab_t182s.jpg",
            tags: [
                "Room Tour",
                "Cabling",
                "Floor View"
            ],
            summary: "A bright yellow cable loops near the floor beneath a light-colored panel, alongside darker leads and the edge of the shelving.",
            sandboxObservation: "A bright yellow cable loops near the floor beneath a light-colored panel, alongside darker leads and the edge of the shelving.",
            technicalBreakdown: "A floor-level detail from the camera tour.",
            defensePlaybook: [
                "Source file: homelab_t182s.jpg",
                "Video timestamp: 182 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A floor-level detail from the camera tour.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "homelab-tour-194s-colorful-frame",
            title: "Homelab Tour: Colorful Frame Close-Up",
            category: "homelab",
            categoryLabel: "Homelab Room Tour",
            badgeClass: "badge-info",
            image: "images/gallery/homelab-tour-2026-11-26/homelab-tour-194s-colorful-frame.jpg",
            thumb: "images/gallery/homelab-tour-2026-11-26/homelab-tour-194s-colorful-frame-thumb.jpg",
            downloadFilename: "homelab_t194s.jpg",
            tags: [
                "Room Tour",
                "Open Hardware",
                "Close-Up"
            ],
            summary: "Colorful yellow, blue, green and black structural pieces surround exposed electronics in a close-up at the end of the tour.",
            sandboxObservation: "Colorful yellow, blue, green and black structural pieces surround exposed electronics in a close-up at the end of the tour.",
            technicalBreakdown: "A final detail of the colorful open hardware frame, viewed from above and to the side.",
            defensePlaybook: [
                "Source file: homelab_t194s.jpg",
                "Video timestamp: 194 seconds.",
                "Original dimensions: 2160 × 3840 pixels."
            ],
            playbookHeading: "Capture Details",
            outcomeHeading: "What This Capture Shows",
            containment: "A final detail of the colorful open hardware frame, viewed from above and to the side.",
            actionText: "View Capture &amp; Details &rarr;",
            observationHeading: "A Look Around the Homelab",
            technicalHeading: "Tour Detail",
            credit: "Original capture by Andrew Van Ek. Captioning and gallery integration with OpenAI Codex."
        },
        {
            id: "muse-codex-credit-correction-verified",
            title: "Muse & Codex Relayed Collaboration (Part 1): Credit Correction, On-Screen Keyboard & Live v2.6.442",
            category: "homelab",
            categoryLabel: "AI Collaboration & Cloud Audit",
            badgeClass: "badge-info",
            image: "images/gallery/ai-collaboration-2026-11-26/01-codex-credit-correction-verified.jpg",
            thumb: "images/gallery/ai-collaboration-2026-11-26/01-codex-credit-correction-verified-thumb.jpg",
            tags: ["Muse", "Codex CLI", "GPT-6.1-Sol", "Windows Terminal", "On-Screen Keyboard", "SSH", "Credit Correction", "Live Verification"],
            summary: "Windows Terminal session running Codex CLI (GPT-6.1-Sol medium) while Muse relays Andrew's credit correction via the Windows On-Screen Keyboard during the November 26, 2026 privacy audit.",
            sandboxObservation: "Captured in Windows Terminal (tabs visible: 'Recommend an image viewer', 'PowerShell', and 'npm root') with the Windows On-Screen Keyboard floating over the middle of the window. At the top, Codex's 1:23 PM turn reports release v2.6.441 live with Claude and Codex credited while the project remains In Progress. Immediately below, the relayed prompt reads: 'Correction from Andrew. Remove the Claude credit. Muse is not Claude and does not run on Claude. The credit should name Muse and Codex only. Please fix the entry and push again and verify on the live site.' Codex replies ('I added Claude incorrectly. I'll remove that credit, retain Muse and Codex, push the correction, and verify on the live site'), inspects projects.html over SSH against commit 509657c, edits via correct-muse-credit.py and scp, runs build-search-index.py and build-knowledge-graph.py, pushes to master (f8b0813..7891ec5), polls the live site, and reports at 1:32 PM (Worked for 1m 37s): 'Corrected, pushed, and verified on the live project entry. The credit names Muse and Codex. Claude/Anthropic attribution is removed. Release v2.6.442 is live.' The status bar displays '5h limit: 42% left · resets at 4:33 PM', 'GPT-6.1-Sol medium', and '1 background terminal running'.",
            technicalBreakdown: "Because Andrew's two AIs could not talk to each other directly, the November 26, 2026 session transcript documents Muse typing messages from Andrew's Mac over Windows App RDP into Codex CLI on Andrew's Windows PC—first with synthetic keystrokes (which accidentally submitted an early 'gcp-prsonal-chat' fragment) and later with the Windows On-Screen Keyboard shown here, which was slower but far more accurate (turning four commas into 'm' during Revision 2). When Codex independently added 'Claude (Anthropic)' in v2.6.441, Andrew caught the mistake—Muse is Meta's AI, not Anthropic's Claude—and relayed this correction.",
            defensePlaybook: [
                "11:59 AM – 12:10 PM: Muse sends the GCP privacy audit filename; Codex locates __gcp-personal-chat-privacy-audit-2026-11-26.md and returns a five-point review covering service-account Editor log access, payload exclusion behavior, parent-scope limits, stored query prints, and foundation-model training scope.",
                "12:20 – 12:51 PM: Typed on the On-Screen Keyboard, Revision 2 addresses the points and ties the source archive through Cloud Build and image digest to the serving revision byte-for-byte; Codex updates projects.html over SSH while keeping status In Progress.",
                "1:20 – 1:23 PM: After Andrew approves deploying, Codex publishes v2.6.441 and mistakenly adds Claude to the credit.",
                "1:27 – 1:32 PM (shown here): Andrew's relayed correction removes Claude/Anthropic and verifies v2.6.442 live with Muse and Codex credited."
            ],
            playbookHeading: "Relayed Session Timeline (Transcript)",
            outcomeHeading: "What This Screenshot Shows",
            containment: "Documents the live Codex CLI correction workflow, SSH/SCP deployment to avanek@[IP redacted], and the Windows On-Screen Keyboard used during the relayed session.",
            credit: "Original screenshot and authorization by Andrew Van Ek. Relayed session transcript by Muse; Codex CLI work by OpenAI Codex; gallery captioning and integration by Google DeepMind Antigravity AI."
        },
        {
            id: "muse-codex-honest-take-full-answer",
            title: "Muse & Codex Relayed Collaboration (Part 2): Codex's Honest Take on Relayed AI Instructions",
            category: "homelab",
            categoryLabel: "AI Collaboration & Cloud Audit",
            badgeClass: "badge-info",
            image: "images/gallery/ai-collaboration-2026-11-26/02-codex-honest-take-full-answer.jpg",
            thumb: "images/gallery/ai-collaboration-2026-11-26/02-codex-honest-take-full-answer-thumb.jpg",
            tags: ["Muse", "Codex CLI", "GPT-6.1-Sol", "AI Collaboration", "Verification", "Windows Terminal", "Privacy Audit"],
            summary: "Unobscured Windows Terminal capture showing the v2.6.442 live verification output followed by Andrew's question asking Codex for its honest take on taking instructions relayed from another AI.",
            sandboxObservation: "With the On-Screen Keyboard closed, the upper terminal shows the full 1:32 PM verification output: scp of correct-muse-credit.py to avanek@[IP redacted]:/tmp/correct-muse-credit-20261126.py, SSH execution of build-search-index.py and build-knowledge-graph.py, git push f8b0813..7891ec5 master -> master, and HTTP 200 polling ('attempt': 2 showing correctedCreditLive: False and release442: False, followed by 'attempt': 3 showing both True and 'Verified live: Muse and Codex credited; Claude and Anthropic absent from audit entry'). Below that, Andrew's relayed question reads: 'Andrew has a question for you. What do you think about taking instructions relayed from another AI. He finds it funny and wants your honest take.' Codex responds at 1:35 PM (Worked for 6s): 'Honestly, it's funny—and useful. It feels like two technicians passing notes through Andrew, except both can produce a very confident explanation that needs checking 😄', noting that authorization comes from Andrew when he relays and approves an instruction, that claims inside still need verification, that the Claude credit error happened when it let relayed wording establish an unverified identity, and that sharing evidence allowed Muse and Codex to catch each other's mistakes. The status bar shows '5h limit: 41% left · resets at 4:33 PM' and 'GPT-6.1-Sol medium'.",
            technicalBreakdown: "Below Codex's reply, the visible Recap summarizes the audit state at 1:35 PM: privacy audit updates live with Muse and Codex credited, Cloudflare's Log Explorer scope and Pages logging questions resolved while provider-internal retention remains unknown, and GCP Revision 2 establishing the deployed-source match with proposed logging fixes not yet applied at that point. Together, the two captures record both automated CDN-propagation verification (attempt 2 to attempt 3) and the human-in-the-loop rule that relayed authorization belongs to the user while AI claims remain subject to verification.",
            defensePlaybook: [
                "Human Authorization: When Andrew relays and approves an instruction, the authorization comes from Andrew—not from the relaying AI.",
                "Claim Verification: Both AIs can produce confident explanations that require verification against source code, documentation, and live outputs.",
                "Cross-Checking Value: Muse inspected accounts Codex could not access, while Codex checked conclusions against code and official docs.",
                "Live Polling Proof: Attempt 2 (False) vs. Attempt 3 (True) at HTTP 200 captures v2.6.442 propagating to the live site."
            ],
            playbookHeading: "Key Takeaways Shown on Screen",
            outcomeHeading: "What This Screenshot Shows",
            containment: "Documents the unobscured v2.6.442 live verification logs and Codex's verbatim reflection on human-relayed AI collaboration.",
            credit: "Original screenshot and question by Andrew Van Ek. Relayed session transcript by Muse; quoted Codex CLI response by OpenAI Codex; gallery captioning and integration by Google DeepMind Antigravity AI."
        },
        {
            id: "dolphin-brawl-wii-disc-filesystem-hierarchy",
            title: "Wii Optical Disc Filesystem: Dolphin Filesystem Hierarchy & 1.10 GiB Sound Partition in Super Smash Bros. Brawl",
            category: "media",
            categoryLabel: "Emulation & Optical Disc Architecture",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/dolphin-brawl-wii-disc-filesystem-hierarchy.png",
            thumb: "images/gallery/approved/dolphin-brawl-wii-disc-filesystem-hierarchy-thumb.jpg",
            tags: ["Dolphin Emulator", "Nintendo Wii", "Super Smash Bros. Brawl", "Optical Disc", "Filesystem", "Asset Extraction", "BRSTM"],
            summary: "Dolphin Emulator Properties window displaying the decoded internal optical disc file hierarchy of Super Smash Bros. Brawl [RSBE01], isolating the 1.10 GiB sound asset directory.",
            sandboxObservation: "Andrew and Antigravity AI performed live filesystem exploration of an 8.17 GB dual-layer Wii optical disc image (Copy of Super Smash Bros. Brawl [RSBE01].iso). After commercial forensic tools (FTK Imager) failed to parse the proprietary encrypted structure, Dolphin's native filesystem interpreter successfully mounted the disc partitions. The capture details Data Partition (0) (RSBE01), displaying root system files (border.dat, dummy1.dat, dummy2.dat, opening.bnr, sora.str), stage assets (651.89 MiB), fighter scripts (662.18 MiB), pre-rendered movies (3.36 GiB), and the targeted master audio directory (1.10 GiB sound/).",
            technicalBreakdown: "Nintendo Wii optical discs organize data in hardware-encrypted partitions (AES-128-CBC) indexed by a File String Table (FST). Standard PC drive mounters lack the Wii Common Key and FST parser, resulting in unrecognized volume errors. Dolphin directly decrypts the partition table in memory and parses the FST node tree, allowing granular right-click directory extraction without carving the full 8.17 GB raw bitstream.",
            defensePlaybook: [
                "Source Capture: Screenshot 2026-11-21 131252.png captured during live Super Smash Bros. Brawl audio extraction workbench session.",
                "Target Directory: Data Partition (0) > sound/ (1.10 GiB) housing 314 .brstm stream tracks and smashbros_sound.brsar sound effects.",
                "Filesystem Architecture: Nintendo FST (File String Table) mapping discrete asset records across encrypted partition blocks."
            ],
            playbookHeading: "Source Capture & Verification",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents successful optical disc partition parsing, identifying the exact subfolder location required to extract original source audio.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "dolphin-brawl-wii-partitions-sound-inspection",
            title: "Wii Optical Disc Partitions: Dolphin Asset Hierarchy Scrolled Inspection & Channel Sub-Partitions",
            category: "media",
            categoryLabel: "Emulation & Optical Disc Architecture",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/dolphin-brawl-wii-partitions-sound-inspection.png",
            thumb: "images/gallery/approved/dolphin-brawl-wii-partitions-sound-inspection-thumb.jpg",
            tags: ["Dolphin Emulator", "Nintendo Wii", "Super Smash Bros. Brawl", "Optical Disc", "Partitions", "FST Filesystem", "Reverse Engineering"],
            summary: "Scrolled inspection of the Dolphin Emulator Filesystem browser for Super Smash Bros. Brawl, revealing the full breadth of secondary update, channel installer, and trial partitions.",
            sandboxObservation: "Detailed inspection of the partition architecture across the dual-layer DVD-9 image in Dolphin Emulator. In addition to primary Data Partition (0) containing the 1.10 GiB sound folder, the image incorporates twelve secondary sub-partitions (HA8E01 through HBLEZZ). These auxiliary partitions store bundled Nintendo channel installers, Masterpieces Virtual Console trial ROMs, and console system updates required for offline Wii system compatibility.",
            technicalBreakdown: "Dual-layer Wii optical discs (DVD-9, ~8.5 GB) bundle auxiliary partitions alongside the primary game partition. Each partition possesses dedicated ticket, TMD (Title Metadata), and encrypted data streams. Dolphin's partition viewer allows researchers and audio engineers to isolate the primary game payload from system update containers.",
            defensePlaybook: [
                "Source Capture: Screenshot 2026-11-21 131306.png captured during live Super Smash Bros. Brawl audio extraction workbench session.",
                "Sub-Partitions Identified: HA8E01, HA9E01, HBAE01, HBBE01, HBCE01, HBDE01, HBEE01, HBFE01, HBGE01, HBIE01, HBKEZZ, HBLEZZ.",
                "Extraction Target: Right-click extraction of the sound directory to extract all 314 raw BRSTM audio files."
            ],
            playbookHeading: "Source Capture & Verification",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents the multi-partition layout of commercial Wii optical media and confirms the 1.10 GiB sound asset node before batch extraction.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "fat-cluster-carving-storage-reclamation",
            title: "Digital Forensics Workbench: FAT32/exFAT Cluster Carving & 44 GB Storage Reclamation",
            category: "security",
            categoryLabel: "Digital Forensics & Artifacts",
            badgeClass: "badge-info",
            image: "images/gallery/forensic-fat-cluster-carving-reclamation.png",
            thumb: "images/gallery/forensic-fat-cluster-carving-reclamation-thumb.jpg",
            tags: ["Digital Forensics", "FAT32", "exFAT", "File Carving", "CHKDSK", "Hex Analysis", "Alpine Linux", "Intel NUC"],
            summary: "Active forensics terminal workbench session on the Alpine Linux NUC analyzing orphaned .CHK cluster chains from Windows CHKDSK, extracting 135 intact photos via low-level SOI/EOI slicing, and reclaiming 42+ GB of network storage.",
            sandboxObservation: "Andrew and Antigravity AI performed a live digital forensics recovery and storage optimization triage across a 500 GB USB network volume (/media/onefive). The terminal workbench captures the complete forensic lifecycle: dissecting the raw hex stream of FILE0359.CHK (isolating the 0xFFD8FF JPEG Start-of-Image and Exif camera headers from thousands of glued trailing clusters), verifying 135 intact images via Pillow in-memory validation, and proving the successful release of 42 GB of unallocated disk space (+127% free headroom expansion from 33 GB to 75 GB) after purging the corrupted FOUND.000 directory.",
            technicalBreakdown: "When an ungraceful hardware unmount or power drop severs the File Allocation Table on FAT/exFAT filesystems, Windows <span class=\"tech-term\" data-term=\"chkdsk\">CHKDSK</span> salvages orphan clusters into monolithic .CHK files. Because directory records and EOF markers are missing, chkdsk often bundles adjacent contiguous sectors onto initial headers, artificially bloating photo files into multi-gigabyte blobs. Automated byte-level file carving scans for magic byte delimiters (0xFFD8 to 0xFFD9), validates structural bitmap integrity, and extracts TIFF EXIF timestamps to reconstruct original filenames without evidence corruption.",
            defensePlaybook: [
                "Filesystem Clean Unmounts: Always ensure storage volumes are safely unmounted (sync && umount) before physical disconnection to prevent FAT cluster chain severance.",
                "Signature-Based File Carving: Utilize byte-level boundary carving (SOI/EOI delimiter extraction) rather than relying on filesystem metadata when recovering media from dirty volumes.",
                "Cryptographic Evidence Verification: Validate carved bitstream integrity using in-memory bitmap decoders and checksums prior to purging recovery dumps."
            ],
            containment: "Live digital forensics terminal session executed on stationary Alpine Linux Intel NUC over Tailscale.",
            credit: "Digital forensics laboratory triage and capture by Andrew Van Ek. Automated carving pipeline, EXIF reconstruction, and case study co-authored with Google DeepMind Antigravity AI."
        },

        {
            id: "antivirus-mcafee-total-protection-device-management",
            title: "Windows 10 endpoint security: McAfee Total Protection device management console on LAPTOP-T3ETLCNT",
            category: "security",
            categoryLabel: "Endpoint Security & Device Protection",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/antivirus-mcafee-total-protection-device-management.jpg",
            thumb: "images/gallery/approved/antivirus-mcafee-total-protection-device-management-thumb.jpg",
            tags: ["Windows 10", "McAfee", "Total Protection", "Endpoint Security", "Device Management"],
            summary: "Windows 10 desktop viewing McAfee Total Protection subscription interface managing endpoint defense for LAPTOP-T3ETLCNT.",
            sandboxObservation: "The Total Protection interface displays 'Settings > My devices > Protect a device', listing device 'LAPTOP-T3ETLCNT (This device)' with protection active across connected PCs, Macs, phones, and tablets.",
            technicalBreakdown: "Endpoint antivirus platforms provide real-time behavioral heuristic scanning, firewall filtering, and centralized device fleet protection across household hardware.",
            defensePlaybook: ["Original filename: antivirus_there_you_go_and_win10.jpg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents host endpoint security software configuration and device fleet management on Windows 10.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "android-mobile-tethering-pdanet-foxfi",
            title: "Android mobile networking: PdaNet+ and FoxFi Key tethering setup on mobile home screen",
            category: "homelab",
            categoryLabel: "Mobile Networking & USB Tethering",
            badgeClass: "badge-info",
            image: "images/gallery/approved/android-mobile-tethering-pdanet-foxfi.png",
            thumb: "images/gallery/approved/android-mobile-tethering-pdanet-foxfi-thumb.jpg",
            tags: ["Android", "PdaNet+", "FoxFi", "Tethering", "Mobile Networking"],
            summary: "Mobile home screen capture from August 16, 2021 featuring PdaNet+ and FoxFi Key tethering tools for USB and Wi-Fi network routing.",
            sandboxObservation: "Android home screen timestamped 7:28 AM on Monday, August 16 displaying status bar telemetry, local weather (56\u00b0F), and installed utility shortcuts including PdaNet+ and FoxFi Key alongside gaming shortcuts.",
            technicalBreakdown: "PdaNet+ and FoxFi bypass carrier tethering blocks by routing PC internet traffic through direct USB debugging tunnels or local proxy daemons.",
            defensePlaybook: ["Original filename: B000636__Screenshot_20210816-072801.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Captures mobile networking and dial-up tethering utilities deployed for off-grid connectivity.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "dolphin-emulator-ps4-controller-bluetooth-setup",
            title: "GameCube emulation troubleshooting: DualShock 4 PS4 controller mapping guide for Dolphin on Android",
            category: "media",
            categoryLabel: "Emulation & Bluetooth Controller Configuration",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/dolphin-emulator-ps4-controller-bluetooth-setup.png",
            thumb: "images/gallery/approved/dolphin-emulator-ps4-controller-bluetooth-setup-thumb.jpg",
            tags: ["Dolphin Emulator", "DualShock 4", "PS4 Controller", "GameCube", "Android", "Bluetooth"],
            summary: "Mobile search query and instructional video snippet troubleshooting DualShock 4 Bluetooth controller button mapping in Dolphin Emulator.",
            sandboxObservation: "Mobile Google search interface for 'how to connect PS4 controller to dolphin' highlighting a featured YouTube tutorial ('How to use ps4 controller with dolphin gamecube emulator') demonstrating button mapping (X, Circle, Square).",
            technicalBreakdown: "Dolphin Emulator on Android supports HID gamepad input, requiring mapping DualShock 4 Bluetooth inputs across digital buttons and analog stick axes.",
            defensePlaybook: ["Original filename: dolphin_ps4_connect_troubleshooting.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents controller input pairing and diagnostic mapping procedures for mobile GameCube emulation.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "azure-vm-folding-at-home-zoom-pregroup",
            title: "Distributed computing fleet: Azure VM fah-linux TigerVNC session with Folding@Home and Zoom meeting",
            category: "homelab",
            categoryLabel: "Distributed Compute & Multi-Task Workspace",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/azure-vm-folding-at-home-zoom-pregroup.png",
            thumb: "images/gallery/approved/azure-vm-folding-at-home-zoom-pregroup-thumb.jpg",
            tags: ["Azure VM", "TigerVNC", "Folding@Home", "Zoom", "Ubuntu", "PowerShell"],
            summary: "Multi-window desktop combining an Azure cloud VM TigerVNC session running Ubuntu package updates, Folding@Home distributed protein folding telemetry, and Zoom pre-group meeting window.",
            sandboxObservation: "Windows desktop featuring PowerShell terminal, a TigerVNC session connected to fah-linux.uh5my0ttparerle1si44niofae.xx.internal.cloudapp.net:2 running apt update on Ubuntu noble, the local Folding@home Client, and a Zoom meeting waiting room window.",
            technicalBreakdown: "Combining cloud compute instances and local distributed nodes allows continuous molecular dynamics protein simulation (Folding@home) without interrupting interactive videoconferencing.",
            defensePlaybook: ["Original filename: Folding@Home VM Link & Zoom Meeting Pre-Group.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Verifies multi-tasking workflow balancing cloud VM management, scientific distributed computing, and remote coursework.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "lg-accolade-vx5600-direct-screen-capture",
            title: "LG Accolade VX5600 display frame: direct 176x220 LCD bitmap capture during CDMA reverse engineering",
            category: "hardware",
            categoryLabel: "Vintage CDMA Mobile Diagnostics",
            badgeClass: "badge-info",
            image: "images/gallery/approved/lg-accolade-vx5600-direct-screen-capture.png",
            thumb: "images/gallery/approved/lg-accolade-vx5600-direct-screen-capture-thumb.jpg",
            tags: ["LG Accolade", "VX5600", "Screen Capture", "Qualcomm DIAG", "CDMA", "BREW"],
            summary: "Raw 176x220 bitmap frame extracted directly from an LG Accolade (VX5600) display during Qualcomm serial diagnostic monitor (DIAG) exploration.",
            sandboxObservation: "Direct bitmap render from the phone's 176x220 internal display showing Verizon CDMA network search status ('Searching for Svc.') and bottom softkey actions ('Message', 'MENU', 'Contacts').",
            technicalBreakdown: "Direct LCD frame buffer extraction over Qualcomm serial diagnostic commands (DIAG) captures native device graphics memory without external camera artifacts.",
            defensePlaybook: ["Original filename: LG-Accolade-Screen-Capture.bmp"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Confirms low-level serial frame buffer extraction from legacy Qualcomm AMSS/REX mobile hardware.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "google-drive-content-abuse-reporting-safeguard",
            title: "Web security defense: submitting Google Drive content violation report to mitigate data harvesting",
            category: "security",
            categoryLabel: "Web Security & Abuse Safeguards",
            badgeClass: "badge-danger",
            image: "images/gallery/approved/google-drive-content-abuse-reporting-safeguard.png",
            thumb: "images/gallery/approved/google-drive-content-abuse-reporting-safeguard-thumb.jpg",
            tags: ["Google Drive", "Abuse Report", "Security Defense", "Data Harvesting", "Phishing"],
            summary: "Browser session submitting a Google Drive terms-of-service abuse report to protect against unauthorized data harvesting forms.",
            sandboxObservation: "Browser viewing drive.google.com/u/0/abusesubmit showing confirmation: 'Google will review your request. Thank you for reporting that this content may violate our Terms of Service.' Surrounding tabs investigate Linux process management ('pkill'), CWE vulnerability lists, and router management.",
            technicalBreakdown: "Exploitative cloud forms and phish lures can harvest student data; filing structured abuse reports triggers platform-level algorithmic analysis and automated domain takedowns.",
            defensePlaybook: ["Original filename: Maybe-BlockingGFormFromDataHarvestation.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents threat mitigation and abuse reporting procedures combating suspicious cloud forms.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "samsung-galaxy-note10-5g-android-system",
            title: "Samsung Galaxy Note 10+ 5G: mobile hardware inspection and Android environment deployment",
            category: "hardware",
            categoryLabel: "Mobile Hardware & Daily Driver Deployment",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/samsung-galaxy-note10-5g-android-system.jpg",
            thumb: "images/gallery/approved/samsung-galaxy-note10-5g-android-system-thumb.jpg",
            tags: ["Samsung Galaxy", "Note 10+ 5G", "Android", "Mobile Hardware", "Snapdragon"],
            summary: "Samsung Galaxy Note 10+ 5G mobile system environment capture documenting device software release and daily-driver utility.",
            sandboxObservation: "Samsung Galaxy Note 10+ 5G (720x1520) displaying active Android mobile interface, status icons, and system layout during long-term operational deployment.",
            technicalBreakdown: "The Samsung Galaxy Note 10+ 5G (Snapdragon 855 / Exynos 9825) provided a powerful multi-gigabit cellular and Dex workstation platform for mobile SSH terminal access and homelab fleet monitoring.",
            defensePlaybook: ["Original filename: note10+5G_Android_Version_Its_Cool_using_For_While.jpg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents mobile operating environment and long-term daily driver hardware deployment.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "samsung-galaxy-s4-mini-sch-i435-root-usb-driver-fix",
            title: "Samsung Galaxy S4 Mini SCH-I435 root prep: resolving Code 10 USB driver error in Device Manager",
            category: "hardware",
            categoryLabel: "Android Rooting & USB Driver Troubleshooting",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/samsung-galaxy-s4-mini-sch-i435-root-usb-driver-fix.png",
            thumb: "images/gallery/approved/samsung-galaxy-s4-mini-sch-i435-root-usb-driver-fix-thumb.jpg",
            tags: ["Samsung SCH-I435", "S4 Mini", "Device Manager", "Code 10", "USB Driver", "Rooting"],
            summary: "Windows Device Manager troubleshooting session diagnosing a Code 10 error on the Samsung Mobile USB Composite Device prior to root exploit execution.",
            sandboxObservation: "Device Manager window open to Universal Serial Bus controllers > SAMSUNG Mobile USB Composite Device properties. Diagnostic notes state 'Fix driver issue, then root', inspecting Code 10 clearing steps across Port_#0001.Hub_#0002.",
            technicalBreakdown: "Rooting legacy Samsung Qualcomm handsets via Odin or exploit binaries requires stable USB composite device drivers; resolving driver descriptor conflicts (Code 10) ensures reliable download-mode flashing.",
            defensePlaybook: ["Original filename: SCH-I435 Root Stuf.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Isolates and remediates USB driver descriptor conflicts prior to Android root provisioning.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "google-pixel-storage-cleanup-mobile-apps",
            title: "Google Pixel flash storage cleanup: selecting 0.99 GB of unused mobile game packages to reclaim space",
            category: "homelab",
            categoryLabel: "Mobile Storage Optimization & File Auditing",
            badgeClass: "badge-info",
            image: "images/gallery/approved/google-pixel-storage-cleanup-mobile-apps.png",
            thumb: "images/gallery/approved/google-pixel-storage-cleanup-mobile-apps-thumb.jpg",
            tags: ["Google Pixel", "Storage Cleanup", "Android", "Mobile Maintenance"],
            summary: "Android storage manager on a Google Pixel device selecting 0.99 GB of unused application storage across mobile game packages to restore free flash capacity.",
            sandboxObservation: "Android Files / Storage interface at 3:53 PM showing '2 selected (0.99 GB)' across installed game packages ('Battle Warship', 'Star Trek Fleet Command', 'War Robots', 'Rider', 'Rumble Arena') to free flash space.",
            technicalBreakdown: "Flash storage wear-leveling and Android TRIM performance degrade significantly when internal eMMC/UFS storage exceeds 90% utilization; selective batch uninstallation preserves flash write endurance.",
            defensePlaybook: ["Original filename: spacelceanup_on_the_google_Pixel_Used_to_Have.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents storage capacity recovery and NAND flash hygiene on mobile Android endpoints.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macos-vmware-workstation-vscode-update",
            title: "macOS VMware Workstation guest: updating and initializing Visual Studio Code developer workspace",
            category: "vms",
            categoryLabel: "macOS Virtualization & Developer Environment",
            badgeClass: "badge-info",
            image: "images/gallery/approved/macos-vmware-workstation-vscode-update.png",
            thumb: "images/gallery/approved/macos-vmware-workstation-vscode-update-thumb.jpg",
            tags: ["VMware Workstation", "macOS VM", "VS Code", "Virtualization", "Developer Environment"],
            summary: "VMware Workstation running a macOS guest virtual machine ('macos 26') updating Visual Studio Code and launching a clean coding workspace.",
            sandboxObservation: "VMware Workstation hypervisor window executing 'macos 26' guest. Visual Studio Code is open displaying the Welcome interface ('Start: New File, Open, Clone Git Repository, Connect to...') with no recent folders, initializing a fresh developer session.",
            technicalBreakdown: "Running macOS guests in VMware Workstation allows testing cross-platform build scripts, Swift compilation, and IDE extensions in an isolated snapshot-protected virtual machine.",
            defensePlaybook: ["Original filename: UpdatingVsCDOEDatVM.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Confirms functioning macOS guest desktop environment and IDE workspace provisioning inside VMware Workstation.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "laptop-chromeos-flex-operating-system-versatility",
            title: "Hardware repurposing & versatility: ChromeOS Flex deployed on laptop hardware",
            category: "homelab",
            categoryLabel: "Lightweight OS Deployment & Hardware Revival",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/laptop-chromeos-flex-operating-system-versatility.jpg",
            thumb: "images/gallery/approved/laptop-chromeos-flex-operating-system-versatility-thumb.jpg",
            tags: ["ChromeOS Flex", "Hardware Revival", "Lightweight OS", "Laptop"],
            summary: "Physical laptop running Google ChromeOS Flex, showcasing multi-platform operating system versatility and hardware longevity.",
            sandboxObservation: "Photograph of a laptop workstation booted into ChromeOS Flex, demonstrating lightweight cloud-centric OS deployment on repurposed PC hardware.",
            technicalBreakdown: "ChromeOS Flex replaces end-of-life Windows/Linux installations with a secure, read-only Linux kernel and cloud-managed Chrome runtime, drastically extending aging laptop utility.",
            defensePlaybook: ["Original filename: using_CHromeOSFlex_Indicates_Versatility.jpg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents physical deployment of ChromeOS Flex to extend legacy mobile workstation lifecycle.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "nintendo-wii-u-console-hardware-modding-setup",
            title: "Nintendo Wii U console modding: hardware setup and Homebrew / Aroma environment preparation",
            category: "hardware",
            categoryLabel: "Console Hardware Modding & Homebrew",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/nintendo-wii-u-console-hardware-modding-setup.jpg",
            thumb: "images/gallery/approved/nintendo-wii-u-console-hardware-modding-setup-thumb.jpg",
            tags: ["Nintendo Wii U", "Console Modding", "Homebrew", "Aroma", "Hardware Setup"],
            summary: "Physical console setup photograph of a Nintendo Wii U hardware station prepared for custom firmware (Aroma / Tiramisu) homebrew exploitation.",
            sandboxObservation: "Photograph of a Nintendo Wii U console hardware station and peripherals configured for homebrew exploitation, firmware backup, and legacy title preservation.",
            technicalBreakdown: "Modding the Wii U leverages browser webkit exploits or coldboot environment loaders (Aroma) to bypass PPC/ARM hardware security and mount SD FAT32 filesystems.",
            defensePlaybook: ["Original filename: wii_u_modding_1_maybe_use.jpg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents physical console hardware preparation and memory exploit environment for homebrew preservation.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "nintendo-wii-u-eshop-purchase-verification-receipt",
            title: "Nintendo Wii U eShop purchase verification: official digital receipt and platform entitlement record",
            category: "hardware",
            categoryLabel: "Console Digital Storefront Preservation",
            badgeClass: "badge-info",
            image: "images/gallery/approved/nintendo-wii-u-eshop-purchase-verification-receipt.jpg",
            thumb: "images/gallery/approved/nintendo-wii-u-eshop-purchase-verification-receipt-thumb.jpg",
            tags: ["Nintendo Wii U", "eShop", "Digital Receipt", "License Verification", "Preservation"],
            summary: "Nintendo Wii U GamePad display showing an official Nintendo eShop purchase receipt from July 17, 2021 verifying legitimate platform software entitlement.",
            sandboxObservation: "Photograph of the Wii U GamePad displaying 'eShop Home > Receipt' from Nintendo of America Inc. (4600 150th Ave NE Redmond, WA 98052), recording a transaction on 07/17/2021 at 10:49:41 PDT.",
            technicalBreakdown: "Preserving digital storefront receipts and purchase entitlement tokens is essential when auditing hardware licenses and game preservation prior to eShop server decommissioning.",
            defensePlaybook: ["Original filename: wiiupurchase verification indicates lots of platforms.jpg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents official digital software acquisition and license verification on legacy console hardware.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "adguard-custom-dns-focus-mode-setup",
            title: "AdGuard custom encrypted DNS configuration profile: macOS System Settings Device Management setup",
            category: "homelab",
            categoryLabel: "macOS DNS Security & Configuration Profiles",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/adguard-custom-dns-focus-mode-setup.png",
            thumb: "images/gallery/approved/adguard-custom-dns-focus-mode-setup-thumb.jpg",
            tags: ["AdGuard", "macOS", "DNS over HTTPS", "DoT", "Configuration Profiles", "System Settings"],
            summary: "macOS System Settings navigating General > Device Management to configure an enrolled AdGuard encrypted DNS configuration profile for system-wide DNS filtering.",
            sandboxObservation: "System Settings displays the Device Management pane with an enrolled configuration profile titled \"AdGuard - The Macsimal Computing Experience\", labeled \"Device\" with \"1 setting\". Nearby entries include display calibration profiles (\"Displays Oracle VirtualBox VM\", expires 5/19/40) and provisioning options, preparing focus-mode custom DNS routing.",
            technicalBreakdown: "Apple configuration profiles (.mobileconfig) allow enterprise-grade, kernel-level enforcement of DNS over HTTPS (DoH) and DNS over TLS (DoT) resolvers on macOS, securing DNS queries against eavesdropping and ISP redirection without requiring persistent third-party background daemons.",
            defensePlaybook: ["Original filename: adguard custom dns focus mode - en route to setup.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents macOS Device Management configuration profile enrollment for system-wide encrypted AdGuard DNS resolution.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "adguard-home-archer-router-implementation",
            title: "AdGuard Home implementation: local network DNS filtering across 70 wireless clients on TP-Link Archer AX3000 router",
            category: "homelab",
            categoryLabel: "AdGuard Home Network Deployment",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/adguard-home-archer-router-implementation.png",
            thumb: "images/gallery/approved/adguard-home-archer-router-implementation-thumb.jpg",
            tags: ["AdGuard Home", "Archer AX3000", "DNS Filtering", "Homelab Fleet", "Wireless Clients"],
            summary: "Web console of local AdGuard Home instance running at nuc-lan-alt monitoring 70 active wireless LAN clients connected through a TP-Link Archer AX3000 v1.0 router.",
            sandboxObservation: "The AdGuard Home web dashboard (nuc-lan-alt/#) shows active network metrics: \"Disable protection\", \"Refresh statistics\", and a list of 70 Wireless Clients and Guest devices, including \"android-6d8c85873af17b11\", \"HPA6B66F\", and \"EX6100V2\". Browser tabs highlight Archer AX3000 router management, Duino-Coin web wallet, WinWorld Mac OS X, and Grand Valley State University resources.",
            technicalBreakdown: "AdGuard Home operates as a local recursive and caching DNS sinkhole on the LAN subnet, intercepting outbound UDP/TCP port 53 DNS queries from all DHCP clients on the Archer AX3000 router to enforce ad-blocking, tracker suppression, and family protection before forwarding to upstream encrypted resolvers.",
            defensePlaybook: ["Original filename: AdGuard Implementation.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Verifies active local AdGuard Home deployment inspecting and resolving DNS queries for 70 connected client endpoints across the local wireless subnet.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "adguard-dns-sample-viewer-statistics",
            title: "AdGuard DNS sample viewer: cloud traffic destination analytics and query log telemetry",
            category: "homelab",
            categoryLabel: "AdGuard DNS Cloud Telemetry",
            badgeClass: "badge-info",
            image: "images/gallery/approved/adguard-dns-sample-viewer-statistics.png",
            thumb: "images/gallery/approved/adguard-dns-sample-viewer-statistics-thumb.jpg",
            tags: ["AdGuard DNS", "Traffic Analytics", "Cloud Telemetry", "Query Log"],
            summary: "Browser session inspecting the AdGuard DNS cloud dashboard traffic analytics and query inspection interface under account avanek2005@gmail.com.",
            sandboxObservation: "AdGuard DNS web dashboard (adguard-dns.io/en/dashboard/statistics/traffic) open to the Statistics view. The left sidebar shows navigation items for Dashboard, Statistics, Traffic destination, Companies, Query log, Servers, and Settings under the account avanek2005@gmail.com.",
            technicalBreakdown: "Cloud-managed AdGuard DNS aggregates endpoint query telemetry across linked devices, classifying DNS destinations by geographic region, company infrastructure, and protocol, enabling centralized policy auditing without hosting dedicated on-premises hardware.",
            defensePlaybook: ["Original filename: adguard sample viewer.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents the AdGuard DNS cloud analytics dashboard interface used for auditing DNS traffic destinations.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "azure-x11vnc-updating-sdcpp-image-generation",
            title: "Azure cloud VM TigerVNC session: concurrent Ubuntu package updates and stable-diffusion.cpp image generation",
            category: "homelab",
            categoryLabel: "Cloud Compute & Local AI Generation",
            badgeClass: "badge-info",
            image: "images/gallery/approved/azure-x11vnc-updating-sdcpp-image-generation.png",
            thumb: "images/gallery/approved/azure-x11vnc-updating-sdcpp-image-generation-thumb.jpg",
            tags: ["Azure VM", "TigerVNC", "Ubuntu", "stable-diffusion.cpp", "apt update", "Resource Monitor"],
            summary: "TigerVNC remote desktop session connecting to an Azure Ubuntu VM (fah-linux) running concurrent apt updates from azure.archive.ubuntu.com and a local stable-diffusion.cpp web generation process on port 1234.",
            sandboxObservation: "VNC session connected to fah-linux.uh5my0ttparerle1si44niofae.xx.internal.cloudapp.net:2 (avanek) displays an XFCE/Ubuntu desktop. A terminal window runs apt update fetching package indexes from azure.archive.ubuntu.com (displaying transfer rates up to 3.11 MB/s), while a browser tab at http://127.0.0.1:1234 executes a stable-diffusion.cpp WebUI image generation job. Desktop monitors show CPU/memory utilization and TigerVNC session controls.",
            technicalBreakdown: "TigerVNC over internal cloud virtual networks provides high-performance remote GUI access to headless cloud Linux instances, enabling concurrent maintenance operations (such as APT security patching) alongside compute-heavy neural inference tasks powered by CPU/Vulkan backends like stable-diffusion.cpp.",
            defensePlaybook: ["Original filename: azure x11vnc updating and large long image gen proc.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Confirms concurrent execution of system package maintenance and neural image generation inside an Azure cloud Linux VM over TigerVNC.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-xp-vlc-audio-pitch-troubleshooting",
            title: "Windows XP audio stack troubleshooting: resolving high-pitched audio glitch in VLC 3.0.24 Vetinari",
            category: "vms",
            categoryLabel: "Retro OS Audio Troubleshooting",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/windows-xp-vlc-audio-pitch-troubleshooting.png",
            thumb: "images/gallery/approved/windows-xp-vlc-audio-pitch-troubleshooting-thumb.jpg",
            tags: ["Windows XP", "VLC", "Audio Troubleshooting", "Retro Computing", "Pitch Control", "VirtualBox"],
            summary: "Technical diagnostic analysis resolving a high-pitched \"helium\" audio playback glitch in VLC 3.0.24 on Windows XP, documenting pitch control resets and audio filter reinitialization.",
            sandboxObservation: "Diagnostic documentation detailing troubleshooting steps for VLC 3.0.24 (\"Vetinari\") under Windows XP. Outlines symptoms where playback pitch was abnormally high (\"sounds like it ate helium\") without speed alteration. Moving the pitch control in VLC's Advanced audio preferences and resetting it back to 0.0 forced VLC to rebuild its audio processing chain, resolving the issue. Outlines verification procedures comparing playback in Windows Media Player against VLC and full preference resets via Tools -> Preferences -> Reset Preferences.",
            technicalBreakdown: "Legacy Windows XP audio output pipelines rely on DirectSound or WaveOut kernel interfaces. Corrupted audio filter configurations or sample-rate mismatch flags in VLC's local configuration (%APPDATA%\\vlc\\vlcrc) can distort the internal resampler/pitch shifter, which reinitializing audio preferences or resetting pitch modulation variables safely corrects.",
            defensePlaybook: ["Original filename: Dude, my VLC on WIndows XP sonds like it ate heliu.pdf"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents real-world audio pipeline diagnosis and filter reset recovery on legacy Windows XP environments.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "lg-accolade-esn-change-specification-success",
            title: "CDMA hardware reprogramming: successful ESN write on LG Accolade via WriteProgram and COM2",
            category: "hardware",
            categoryLabel: "CDMA Firmware & ESN Reprogramming",
            badgeClass: "badge-success",
            image: "images/gallery/approved/lg-accolade-esn-change-specification-success.png",
            thumb: "images/gallery/approved/lg-accolade-esn-change-specification-success-thumb.jpg",
            tags: ["LG Accolade", "VX5600", "ESN Write", "COM Port", "WriteProgram", "Hardware Programming"],
            summary: "PowerShell diagnostic session and WriteProgram 1.0.0.4 verifying successful ESN change to AB2B3C4F on an LG Accolade (VX5600) phone over COM2.",
            sandboxObservation: "The terminal session displays automated diagnostics in PowerShell alongside WriteProgram(1.0.0.4). Status indicates \"COM 2 Writing OK!\" for firmware VX560V04 on NAM 1/NAM 2. The Item Info table verifies ESN \"AB2B3C4F\", SPC \"000000\", MIN 2 \"616\", MIN 1 \"2400901\", with test outcome displaying \"PASS\" after inspecting the editable ESN field.",
            technicalBreakdown: "Diagnostic cellular provisioning tools communicate with Qualcomm baseband chipsets via serial AT/diagnostic (DM) commands over virtualized USB-to-UART COM ports, allowing authorized non-volatile memory (NV-item) reprogramming of electronic serial numbers (ESN) and network access identifiers (NAM).",
            defensePlaybook: ["Original filename: ESN Change for Games per Specification success.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Verifies successful electronic serial number (ESN) reprogramming on legacy CDMA cellular hardware following serial interface configuration.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "lenovo-yoga-tigervnc-desktop-session",
            title: "Lenovo Yoga remote desktop: TigerVNC session on avanek-Lenovo-Yoga-2-11 running Linux",
            category: "homelab",
            categoryLabel: "Remote Desktop & Homelab Fleet",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/lenovo-yoga-tigervnc-desktop-session.png",
            thumb: "images/gallery/approved/lenovo-yoga-tigervnc-desktop-session-thumb.jpg",
            tags: ["Lenovo Yoga", "TigerVNC", "Linux", "Rhythmbox", "Homelab Fleet", "Google Drive"],
            summary: "TigerVNC remote desktop connection to avanek-Lenovo-Yoga-2-11:0 displaying an active Linux desktop with Rhythmbox, Software Manager, Task Manager, and coursework directories.",
            sandboxObservation: "TigerVNC client window titled \"avanek-Lenovo-Yoga-2-11:0 - TigerVNC\" renders a Linux desktop workspace. The bottom panel shows running applications including Rhythmbox, Software Manager, Task Manager, and Firefox. The file browser displays cloud and coursework folders including \"05.16 Flip Phone\", \"GalleryAddr\", \"CIS 450 final\", and \"SWOT Analysis 450\".",
            technicalBreakdown: "Repurposing convertible consumer hardware (such as the Lenovo Yoga 2 11) with lightweight Linux distributions provides energy-efficient utility nodes within a homelab fleet, accessed seamlessly via VNC/SSH across the local subnet.",
            defensePlaybook: ["Original filename: lenovo yoga.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents remote VNC management and operational desktop workspace on the Lenovo Yoga 2 11 Linux node.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "tryhackme-snort-ids-rule-investigation",
            title: "Snort NIDS lab investigation: rule syntax parsing and IDS engine initialization in TryHackMe",
            category: "security",
            categoryLabel: "Intrusion Detection & Network Security",
            badgeClass: "badge-danger",
            image: "images/gallery/approved/tryhackme-snort-ids-rule-investigation.png",
            thumb: "images/gallery/approved/tryhackme-snort-ids-rule-investigation-thumb.jpg",
            tags: ["Snort", "IDS", "NIDS", "TryHackMe", "Network Security", "Rule Parsing"],
            summary: "Browser session in TryHackMe lab environment executing Snort network intrusion detection system in IDS mode to inspect rule definitions and preprocessor statistics.",
            sandboxObservation: "Ubuntu bash terminal in TryHackMe (ubuntu@ip-10-65-181-208:~/Desktop/Task-Exercises/Exercise-Files/TASK-6) executing \"sudo snort -c /etc/snort/snort.conf -A full -l\". Console logs document IDS engine initialization, preprocessor statistics (SMTP, DCERPC2, SIP), port variable declarations (HTTP_PORTS, SHELLCODE_PORTS, SSH_PORTS, FTP_PORTS), and loading of dynamic detection engines.",
            technicalBreakdown: "Snort is an open-source network intrusion detection and prevention system (NIDS/NIPS) that performs real-time protocol analysis and content matching against rule definitions (/etc/snort/snort.conf) to flag malicious payloads, port scans, and unauthorized protocol activity.",
            defensePlaybook: ["Original filename: snortlabtryhackme.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Captures practical network intrusion detection rule syntax and packet parsing engine execution in a cybersecurity training sandbox.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "antigravity-cli-local-music-studio-generator",
            title: "Local AI music synthesis: Meta MusicGen running offline on Apple Silicon Metal via Antigravity-CLI",
            category: "media",
            categoryLabel: "Local Generative AI & Audio Synthesis",
            badgeClass: "badge-info",
            image: "images/gallery/approved/antigravity-cli-local-music-studio-generator.png",
            thumb: "images/gallery/approved/antigravity-cli-local-music-studio-generator-thumb.jpg",
            tags: ["Antigravity-CLI", "MusicGen", "Apple Silicon", "MPS", "Local AI", "Gradio"],
            summary: "Local WebUI at localhost:7860 running Meta MusicGen accelerated by Apple Silicon MPS, generating an upbeat electronic music track offline without external API dependencies.",
            sandboxObservation: "Browser view of \"Local AI Music Studio (100% Offline)\" running at localhost:7860. The interface indicates \"Powered by Meta MusicGen running locally on Apple Silicon Metal (MPS)\". Prompt input displays \"upbeat yet chill and hopeful edm song\" with a duration of 180 seconds (3 minutes), Medium model size selected, and a progress indicator reconstructing pytorch_model.bin model weights.",
            technicalBreakdown: "Meta's MusicGen architecture employs an autoregressive Transformer conditioned on text embeddings and EnCodec audio tokenizers. Leveraging Apple Silicon's Metal Performance Shaders (MPS) PyTorch backend enables full offline multi-minute stereo audio generation with zero cloud egress.",
            defensePlaybook: ["Original filename: testing out Antigravity-CLI music studio generator.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Demonstrates offline neural audio generation using MusicGen accelerated by Apple Silicon MPS via Antigravity-CLI.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "troubleshooting-monero-ocean-adguard-dns-1-dashboard",
            title: "MoneroOcean DNS troubleshooting (Stage 1): discovering 13% blocked request rate on AdGuard DNS dashboard",
            category: "homelab",
            categoryLabel: "AdGuard DNS Troubleshooting",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-1-dashboard.png",
            thumb: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-1-dashboard-thumb.jpg",
            tags: ["MoneroOcean", "AdGuard DNS", "DNS Troubleshooting", "Mining Pool", "Blocked Requests"],
            summary: "Stage 1 of resolving MoneroOcean mining pool connectivity failures: checking the AdGuard DNS dashboard and discovering a 13% blocked query rate on the primary device.",
            sandboxObservation: "AdGuard DNS web console (adguard-dns.io/en/dashboard/) for device \"The Macsimal Computing Experience\" under Default server. Statistics show 2.6K total requests with 329 blocked requests (13%), prompting investigation into blocked outbound mining pool connections.",
            technicalBreakdown: "Public DNS blocklists frequently categorize cryptocurrency mining endpoints (such as stratum pools) under cryptojacking or security threat lists, automatically sinking lookups from legitimate background miners.",
            defensePlaybook: ["Original filename: troubleshooting monero ocean not working 1.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Stage 1 of DNS troubleshooting identifying high blocked-request rates impacting mining pool connectivity.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "troubleshooting-monero-ocean-adguard-dns-2-user-rules",
            title: "MoneroOcean DNS troubleshooting (Stage 2): navigating to AdGuard DNS User Rules and domain checker",
            category: "homelab",
            categoryLabel: "AdGuard DNS Troubleshooting",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-2-user-rules.png",
            thumb: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-2-user-rules-thumb.jpg",
            tags: ["AdGuard DNS", "User Rules", "Domain Checker", "DNS Filtering"],
            summary: "Stage 2 of DNS troubleshooting: navigating to Settings > User Rules in AdGuard DNS to access the \"Check a domain\" diagnostic tool.",
            sandboxObservation: "AdGuard DNS console open to Servers > Default > User rules (/settings/userrules?server_id=eeb95bec). Displays \"Rules added: 0 of 100\" and highlights the \"Check a domain\" diagnostic tool to test if a domain is blocked by active blocklists.",
            technicalBreakdown: "AdGuard DNS provides an integrated domain inspection engine that parses enabled blocklists in real time to pinpoint the exact list entry triggering a DNS block.",
            defensePlaybook: ["Original filename: troubleshooting monero ocean not working 2 - found a potential location.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Stage 2 of DNS troubleshooting locating the custom user rules and domain verification diagnostics in AdGuard DNS.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "troubleshooting-monero-ocean-adguard-dns-3-domain-blocked",
            title: "MoneroOcean DNS troubleshooting (Stage 3): confirming gulf.moneroocean.stream blocked by AdGuard DNS filter",
            category: "homelab",
            categoryLabel: "AdGuard DNS Troubleshooting",
            badgeClass: "badge-danger",
            image: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-3-domain-blocked.png",
            thumb: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-3-domain-blocked-thumb.jpg",
            tags: ["MoneroOcean", "Domain Blocked", "Root Cause Analysis", "AdGuard DNS Filter"],
            summary: "Stage 3 of DNS troubleshooting: executing a diagnostic query for gulf.moneroocean.stream and confirming root cause blocking by the default AdGuard DNS filter.",
            sandboxObservation: "In the \"Check a domain\" tool for device \"The Macsimal Computing Experience\", querying \"gulf.moneroocean.stream\" returns \"Domain is blocked\". The diagnostic details show \"Filter rule - AdGuard DNS filter\" with rule string \"||gulf.moneroocean.stream^\".",
            technicalBreakdown: "AdGuard DNS rule syntax \"||domain^\" represents an anchor matching the target hostname and any subdomains, returning 0.0.0.0 or NXDOMAIN to requesting clients and severing mining daemon socket connectivity.",
            defensePlaybook: ["Original filename: troubleshooting monero ocean not working 3 - yup adguard fault.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Stage 3 of DNS troubleshooting isolating the exact blocklist rule obstructing gulf.moneroocean.stream.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "troubleshooting-monero-ocean-adguard-dns-4-unblock-modal",
            title: "MoneroOcean DNS troubleshooting (Stage 4): opening Add User Rule modal and selecting Unblock domain",
            category: "homelab",
            categoryLabel: "AdGuard DNS Troubleshooting",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-4-unblock-modal.png",
            thumb: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-4-unblock-modal-thumb.jpg",
            tags: ["AdGuard DNS", "Unblock Domain", "Exception Rule", "Modal"],
            summary: "Stage 4 of DNS troubleshooting: opening the \"Add user rule\" modal in AdGuard DNS and selecting the \"Unblock domain\" option to create an exclusion.",
            sandboxObservation: "AdGuard DNS User Rules modal dialog displays options for \"Add user rule\": \"Block domain\", \"Unblock domain\", \"Add custom rule\", and \"Add comment\", with \"Unblock domain\" selected.",
            technicalBreakdown: "Unblock domain rules create an exception entry that takes precedence over upstream blocklists, permitting query forwarding for explicitly designated hosts without disabling overall filter protection.",
            defensePlaybook: ["Original filename: troubleshooting monero ocean not working 4 - Unblock DOmain.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Stage 4 of DNS troubleshooting initiating domain unblock exception workflow.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "troubleshooting-monero-ocean-adguard-dns-5-enter-domain",
            title: "MoneroOcean DNS troubleshooting (Stage 5): entering target domain moneroocean.stream into unblock dialog",
            category: "homelab",
            categoryLabel: "AdGuard DNS Troubleshooting",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-5-enter-domain.png",
            thumb: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-5-enter-domain-thumb.jpg",
            tags: ["AdGuard DNS", "Domain Exception", "Configuration Entry"],
            summary: "Stage 5 of DNS troubleshooting: entering moneroocean.stream into the Domain name or IP address input field to construct the exclusion rule.",
            sandboxObservation: "The \"Add user rule -> Unblock domain\" form shows the input field \"Domain name or IP address\" populated with \"moneroocean.stream\", configuring the scope of the whitelist rule.",
            technicalBreakdown: "Applying wildcard domain unblocking in AdGuard DNS generates an exception rule (prefix \"@@||\") that overrides filtering across the parent domain and all associated pool endpoints.",
            defensePlaybook: ["Original filename: troubleshooting monero ocean not working 5.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Stage 5 of DNS troubleshooting specifying target mining domain exception entry.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "troubleshooting-monero-ocean-adguard-dns-6-unblocked-verified",
            title: "MoneroOcean DNS troubleshooting (Stage 6): verifying unblocked resolution for gulf.moneroocean.stream after restart",
            category: "homelab",
            categoryLabel: "AdGuard DNS Troubleshooting",
            badgeClass: "badge-success",
            image: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-6-unblocked-verified.png",
            thumb: "images/gallery/approved/troubleshooting-monero-ocean-adguard-dns-6-unblocked-verified-thumb.jpg",
            tags: ["MoneroOcean", "Domain Unblocked", "Verification", "User Rule", "Resolution Restored"],
            summary: "Stage 6 of DNS troubleshooting: verifying that gulf.moneroocean.stream is successfully unblocked under active user rule @@||gulf.moneroocean.stream^ after restart.",
            sandboxObservation: "The \"Check a domain\" tool validates \"gulf.moneroocean.stream\" for device \"The Macsimal Computing Experience\". Status displays \"Domain is unblocked\" via active User rule: \"@@||gulf.moneroocean.stream^\", confirming that the pool domain is permitted.",
            technicalBreakdown: "Exception rules beginning with \"@@||\" instruct the DNS resolver engine to bypass all standard filtering lists for matching FQDNs, returning the upstream authoritative IP records to mining clients.",
            defensePlaybook: ["Original filename: troubleshooting monero ocean not working 6 unblocked verification after restart.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Stage 6 of DNS troubleshooting confirming resolved whitelist rule and restored resolution for MoneroOcean pool.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "google-drive-vdi-upload-network-throughput",
            title: "Cloud backup telemetry: monitoring 113 Mbps sustained Gigabit Ethernet upload of Windows 11 Forensics VM to Google Drive",
            category: "homelab",
            categoryLabel: "Homelab Backups & Network Throughput",
            badgeClass: "badge-info",
            image: "images/gallery/approved/google-drive-vdi-upload-network-throughput.png",
            thumb: "images/gallery/approved/google-drive-vdi-upload-network-throughput-thumb.jpg",
            tags: ["Google Drive", "Task Manager", "Network Throughput", "Forensics VM", "Ethernet", "Cloud Backup"],
            summary: "Windows Task Manager Performance monitor capturing sustained 113 Mbps upstream throughput over Ethernet 2 during cloud backup of Windows 11 Forensics Clone.vdi to Google Drive.",
            sandboxObservation: "Task Manager Performance tab displays Ethernet 2 (Realtek USB GbE Family Controller, IPv4 windows-pc-lan) operating at 113 Mbps upstream bandwidth with a peak of 250 Mbps. In Google Drive, the upload dialog indicates \"Uploading 1 item: Windows 11 Forensics Clone.vdi\" with 1 hr 34 min remaining, saving into folder \"Virus_Infected_VMs\". Memory utilization is at 73% (23.1/31.7 GB) and SSD disk utilization at 4%.",
            technicalBreakdown: "Transferring multi-gigabyte virtual hard disk images (.vdi) over HTTPS to cloud storage providers requires stable, uninterrupted TCP window scaling. Monitoring interface bandwidth in Task Manager verifies that upload speeds saturate available upstream bandwidth without packet loss.",
            defensePlaybook: ["Original filename: uploading file to Google Drive - can see thruput.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Monitors Gigabit Ethernet upstream throughput during multi-gigabyte forensic virtual machine disk backup to cloud storage.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "tplink-router-tls-certificate-investigation",
            title: "Network gateway security audit: analyzing TP-Link router self-signed TLS certificate in Firefox and ONLYOFFICE",
            category: "security",
            categoryLabel: "TLS Certificates & Web Security",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/tplink-router-tls-certificate-investigation.png",
            thumb: "images/gallery/approved/tplink-router-tls-certificate-investigation-thumb.jpg",
            tags: ["TLS Certificate", "TP-Link", "Firefox", "ONLYOFFICE", "Coursework", "Network Security"],
            summary: "Investigating the self-signed SSL/TLS certificate for router web management at tplinkwifi.net via Firefox certificate viewer alongside security coursework documentation in ONLYOFFICE.",
            sandboxObservation: "Firefox about:certificate viewer displays certificate parameters for router management gateway \"tplinkwifi.net\": Subject Common Name \"tplinkwifi.net\" (Country CN), Issuer Common Name \"tplinkwifi.net\", and Validity from August 31, 2023 to August 29, 2028. In the background, ONLYOFFICE is editing Document1.docx with academic AI tools, while browser tabs examine Linux process management (\"using pkill linux\") and CWE vulnerability categorizations.",
            technicalBreakdown: "Embedded consumer network equipment often uses factory self-signed X.509 certificates for HTTPS administration. While encrypting traffic against on-link eavesdropping, self-signed certs lack a trusted root certification authority (CA) chain, requiring manual fingerprint verification to guard against management portal spoofing.",
            defensePlaybook: ["Original filename: web dev cert investigation.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents local router TLS certificate hierarchy, cryptographic validity parameters, and security coursework documentation in ONLYOFFICE.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macos-preview-webp-to-png-export",
            title: "macOS media workflow: exporting WebP asset to PNG format in Preview with explicit filesystem path",
            category: "media",
            categoryLabel: "Media Conversion & System Workflow",
            badgeClass: "badge-info",
            image: "images/gallery/approved/macos-preview-webp-to-png-export.png",
            thumb: "images/gallery/approved/macos-preview-webp-to-png-export-thumb.jpg",
            tags: ["macOS Preview", "WebP to PNG", "File Export", "Media Workflow"],
            summary: "macOS Preview export sheet converting a WebP image to PNG format, saving to local filesystem paths alongside Downloads and remote network shares.",
            sandboxObservation: "macOS Preview export modal shows an image asset (il_1080xN.1965483172_h7m3.jpg copy) being exported with Format set to \"PNG\". The file navigation sidebar displays Favorites, iCloud Drive, Google Drive, local user \"avanek\", Macintosh HD, and remote host \"[IP redacted]\", alongside downloaded Slax Linux ISOs (\"slax-2026.11-64bit-4.iso\").",
            technicalBreakdown: "Converting modern compressed web formats (such as WebP) to lossless PNG in macOS native CoreGraphics / ImageIO pipelines ensures maximum cross-platform compatibility across image editors, legacy operating systems, and web publishing tools.",
            defensePlaybook: ["Original filename: webp to png on the path.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Captures everyday macOS image format conversion workflow transforming WebP images to PNG with explicit filesystem routing.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-11-arm-settings-and-macos-notifications",
            title: "ARM virtualization & macOS host hub: Windows 11 ARM VirtualBox display settings with macOS notification stream",
            category: "vms",
            categoryLabel: "ARM Virtualization & Host Notification Hub",
            badgeClass: "badge-info",
            image: "images/gallery/approved/windows-11-arm-settings-and-macos-notifications.png",
            thumb: "images/gallery/approved/windows-11-arm-settings-and-macos-notifications-thumb.jpg",
            tags: ["Windows 11 ARM", "VirtualBox", "macOS Notifications", "2FA", "Kroll Monitoring", "Virtualization"],
            summary: "Windows 11 ARM running in VirtualBox on macOS open to System > Display settings, captured alongside active macOS notification banners showing 2FA verification, SSH keys, and security alerts.",
            sandboxObservation: "VirtualBox VM window titled \"Windows 11 ARM [Running]\" shows the Windows 11 Settings application open to System > Display (Brightness & color, Night light, Color profile, Scale & layout). Overlaid in the top-right corner, macOS Notification Center displays active alerts: work availability reminder from Kelsey DeLaere, GVSU Microsoft 365 2FA prompt with SMS passcode \"1830402\", an SSH Ed25519 public key snippet from Andrew Van Ek, CIS 458 class reminder, Clash of Clans alert, and Kroll Identity Monitoring onboarding.",
            technicalBreakdown: "Running ARM Windows virtualization on Apple Silicon hosts allows seamless multi-OS workflows, where host-level notifications (security SMS passcodes, calendar reminders, authentication alerts) remain visible and accessible alongside virtualized guest operating system testing.",
            defensePlaybook: ["Original filename: Windows 11 ARM macOS 1.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Captures host-level macOS notification stream and authentication challenges active during Windows 11 ARM virtualization.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "lg-accolade-writeprogram-com2-device-manager-recovery",
            title: "Mobile hardware serial diagnostics: recovering COM2 port communication in Device Manager for LG Accolade WriteProgram",
            category: "hardware",
            categoryLabel: "COM Port Diagnostics & Mobile Hardware Recovery",
            badgeClass: "badge-warning",
            image: "images/gallery/approved/lg-accolade-writeprogram-com2-device-manager-recovery.png",
            thumb: "images/gallery/approved/lg-accolade-writeprogram-com2-device-manager-recovery-thumb.jpg",
            tags: ["LG Accolade", "COM Port", "Device Manager", "WriteProgram", "Hardware Diagnostics"],
            summary: "PowerShell diagnostic session and WriteProgram 1.0.0.4 recovering COM2 serial communication with an LG Accolade following Device Manager port disable and re-enable.",
            sandboxObservation: "PowerShell terminal logs agent-assisted hardware diagnostics (\"just re-enabled... how's it looking?\"). Diagnostic execution in WriteProgram(1.0.0.4) confirms \"Opening ASC on COM2\", status \"COM2 Reading OK!\", identifies firmware \"VX560V04\", reads NAM 1 and NAM 2 configurations with ESN \"80327D88\", SPC \"000000\", MIN 2 \"616\", and MIN 1 \"2400901\".",
            technicalBreakdown: "Virtual USB serial controllers on Windows often enter wedged or hung states when legacy mobile chipsets reboot or drop diagnostic mode. Power cycling the virtual COM port device via Windows Device Manager reinitializes the driver stack and unblocks serial read/write descriptors for flashing utilities.",
            defensePlaybook: ["Original filename: WriteProgram after COM2 Device manager adjustment and disable then re-enable.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "Documents serial interface recovery and NAM parameter verification following COM port device manager cycling on legacy mobile hardware.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "spacedesk-tailscale-multi-os-display-mesh",
            title: "Cross-platform virtual display mesh: Windows 11 remote desktop extended to macOS over Tailscale",
            category: "homelab",
            categoryLabel: "Cross-Platform Virtual Display",
            badgeClass: "badge-success",
            image: "images/gallery/multiple-windows-viewer.png",
            thumb: "images/gallery/multiple-windows-viewer-thumb.jpg",
            tags: ["Spacedesk", "Tailscale", "Virtual Display", "Multi-Monitor", "macOS", "Windows 11", "Homelab Fleet"],
            summary: "A tri-monitor panoramic workstation mesh connecting a remote Windows 11 host to macOS via Spacedesk over an encrypted Tailscale WireGuard mesh, enabling dynamic window teleportation across operating systems.",
            sandboxObservation: "The multi-monitor panoramic capture shows an expansive triple-screen workspace spanning across displays. On the left display, OnlyOffice is running an active slide presentation ('Exploitation Details, 2') covering Cupsd.conf and unencrypted web server architecture; the center screen hosts a dark-mode terminal analyzing system iptables firewall rules alongside structured markdown lab notes; the right screen renders detailed cybersecurity vulnerability documentation. The system tray confirms active Spacedesk TCP/IP display streaming and Tailscale mesh telemetry running continuously.",
            technicalBreakdown: "Spacedesk leverages an indirect display driver (IDD / WDDM) on the Windows host to create virtual network display adapters, compressing and packetizing hardware-accelerated desktop video frames over TCP/IP to client viewports. Paired with Tailscale's point-to-point WireGuard mesh (100.x.y.z), virtual display extension routes directly across remote network subnets with zero port forwarding.",
            defensePlaybook: [
                "Host environment: Windows 11 with Spacedesk Driver (WDDM Virtual Display Adapter)",
                "Client environment: macOS with Spacedesk Viewer",
                "Mesh networking: Encrypted Tailscale WireGuard L3 peer tunnel (100.x.y.z)",
                "Active window relocation: Windows native Win + Shift + Left/Right Arrow keyboard shortcut for sub-second display teleportation",
                "Reverse architecture capability: Bidirectional Spacedesk driver configuration allowing macOS screens to extend back onto Windows displays"
            ],
            playbookHeading: "Deployment & Orchestration",
            outcomeHeading: "Workstation Ergonomics & Verification",
            containment: "Successfully unified heterogeneous macOS and Windows 11 operating systems into an expansive, low-latency multi-monitor productivity workspace without dedicated KVM switch hardware or physical display cables.",
            credit: "Engineered by Andrew Van Ek with Google DeepMind Antigravity AI pair programming."
        },
        {
            id: "kroll-identity-theft-monitoring-dashboard",
            title: "Identity theft defense: reviewing Kroll monitoring dashboard and security alerts",
            category: "security",
            categoryLabel: "Identity & Security Monitoring",
            badgeClass: "badge-success",
            image: "images/gallery/approved/caring-about-security-and-safety.png",
            thumb: "images/gallery/approved/caring-about-security-and-safety-thumb.jpg",
            tags: ["Identity Theft", "Security Monitoring", "Kroll", "Alerts"],
            summary: "A browser session on macOS accessing the Kroll Monitoring dashboard, showing zero pending alerts alongside identity verification and identity theft restoration resources.",
            sandboxObservation: "The browser displays the Kroll Monitoring dashboard (web.krollmonitoring.com) for Andrew with a summary of '0 New Alerts' under Recent alerts ('Congratulations! You have no alerts to review.'). Action cards prompt for identity verification, identity theft restoration assistance, and lost wallet assistance, alongside an FTC informational video titled 'Why Care About Identity Theft?'.",
            technicalBreakdown: "Identity theft monitoring services interface with credit reporting agencies and identity verification networks to detect compromised personal identifying information (PII), fraudulent credit inquiries, and unauthorized account creation.",
            defensePlaybook: ["Original filename: caring about security and safety.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The dashboard capture confirms zero active security alerts or detected identity anomalies at the recorded timestamp.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "glpi-itsm-fleet-inventory-dashboard",
            title: "GLPI ITSM asset management: Alpine NUC homelab inventory dashboard",
            category: "homelab",
            categoryLabel: "ITSM & Fleet Inventory",
            badgeClass: "badge-primary",
            image: "images/gallery/approved/glpi.png",
            thumb: "images/gallery/approved/glpi-thumb.jpg",
            tags: ["GLPI", "ITSM", "Asset Management", "Alpine Linux", "Tailscale"],
            summary: "Accessing the GLPI IT asset management web console hosted on the Alpine NUC over Tailscale, displaying an inventory of 12.2K software entries, 11 computers, 1 monitor, and helpdesk ticket telemetry.",
            sandboxObservation: "The GLPI dashboard (nucwol2-0--hdd.taile72a68.ts.net:9443) is viewed under the Super-Admin role. Top metric tiles show 12.2K Software items, 11 Computers, 1 Monitor, 4 Users, 8 Profiles, and 1 Knowledge base entry. Donut charts track computer manufacturer distribution (8 units in the primary segment) and monitors by model, while the Tickets status module records 1 active ticket with 0 late tickets or problems.",
            technicalBreakdown: "GLPI (Gestionnaire Libre de Parc Informatique) is an open-source IT asset management and service desk system running in Docker on Alpine Linux, exposed securely to authorized devices across the Tailscale mesh overlay network.",
            defensePlaybook: ["Original filename: GLPI.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The screenshot documents active fleet accounting and system inventory telemetry across managed homelab endpoints.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "router-traffic-bandwidth-monitor-usage",
            title: "Router traffic monitoring: analyzing hourly bandwidth utilization curves",
            category: "homelab",
            categoryLabel: "Network Traffic Analysis",
            badgeClass: "badge-info",
            image: "images/gallery/approved/investigating-traffic-usage-router.png",
            thumb: "images/gallery/approved/investigating-traffic-usage-router-thumb.jpg",
            tags: ["Router", "Network Monitoring", "Bandwidth", "Traffic Analysis"],
            summary: "Router management interface traffic monitor displaying hourly downstream and upstream bandwidth utilization for all connected LAN devices, highlighting an 11:00 peak of 1.2 GB downstream.",
            sandboxObservation: "The Advanced traffic usage chart plots hourly device throughput across a 24-hour cycle. A highlighted data cursor at hour 11 records 1.2 GB downstream and 258.4 MB upstream data transfer, showing distinct traffic distribution curves between download and upload activity across the local subnet.",
            technicalBreakdown: "Router-level traffic accounting samples interface packet counters to quantify per-device and aggregate bandwidth consumption. Identifying burst traffic periods assists in diagnosing background transfers, synchronization tasks, and network utilization trends.",
            defensePlaybook: ["Original filename: investigating traffic usage router.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture records aggregate network utilization trends and peak bandwidth timing across the monitored network interface.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-11-arm-utm-virtualization-setup",
            title: "Windows 11 ARM virtualization: OS installation and coursework analysis",
            category: "vms",
            categoryLabel: "ARM Virtualization",
            badgeClass: "badge-info",
            image: "images/gallery/approved/vm-setup-installation-arm.png",
            thumb: "images/gallery/approved/vm-setup-installation-arm-thumb.jpg",
            tags: ["Windows 11 ARM", "Virtualization", "UTM", "macOS", "Coursework"],
            summary: "macOS desktop featuring an active Windows 11 ARM virtual machine installation at 11% completion alongside ONLYOFFICE documenting intrusion detection system analysis.",
            sandboxObservation: "A hypervisor window titled 'Windows 11 ARM [Running]' executes the Windows 11 OS setup process displaying 'Installing Windows 11' at '11% complete'. In the background, ONLYOFFICE is editing a coursework document ('10-10-2026.docx') titled 'Analyzer' with the prompt 'Has an intrusion occurred or not?' alongside tabs for CIS 430 projects and forensics reports.",
            technicalBreakdown: "Running Windows 11 on Apple Silicon / ARM architectures utilizes hardware hypervisor framework virtualization (such as UTM/QEMU) to execute ARM64 Windows guests at near-native performance for coursework, software evaluation, and lab environments.",
            defensePlaybook: ["Original filename: vm setup installation arm.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture establishes the concurrent execution of ARM-based operating system provisioning alongside technical security documentation.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macos-tahoe-vmware-software-update",
            title: "macOS VMware Workstation: running Software Update for Safari 27.2",
            category: "vms",
            categoryLabel: "macOS Virtualization",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/doing-updates-in-macos-vm.png",
            thumb: "images/gallery/approved3/doing-updates-in-macos-vm-thumb.jpg",
            tags: ["macOS", "VMware", "Software Update", "Safari"],
            summary: "Inside VMware Workstation on Windows, a macOS Tahoe 26.7.2 virtual machine displays Software Update offering Safari 27.2 (256.1 MB) alongside a Finder window with setup documentation.",
            sandboxObservation: "VMware Workstation is running a macOS virtual machine (macOS Tahoe 26.7.2). System Settings is open to Software Update, indicating a pending 256.1 MB Safari 27.2 update with an 'Update Now' button. In the foreground, Finder shows a document titled 'nextpartofapplesigninandsetup.md' in Recents, and VMware Tools is mounted on the desktop.",
            technicalBreakdown: "Running macOS under VMware Workstation requires virtualization extensions and VMware Tools integration for display and mouse acceleration. Software updates verify update distribution channels and network routing within virtualized macOS instances.",
            defensePlaybook: ["Original filename: DoingUpdatesInmacOSVm.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture establishes the update notification and pending state; completion of the Safari 27.2 update is documented in the maintenance logs.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "dual-vm-windows-xp-and-macos-bootup",
            title: "Concurrent virtualization: Windows XP VirtualBox and macOS VMware bootup",
            category: "vms",
            categoryLabel: "Multi-OS Virtualization",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/xp-et-all-with-macos-vm-bootup.png",
            thumb: "images/gallery/approved3/xp-et-all-with-macos-vm-bootup-thumb.jpg",
            tags: ["Windows XP", "VirtualBox", "macOS", "VMware", "Telemetry"],
            summary: "Windows 11 host running Oracle VirtualBox with Windows XP alongside a VMware Workstation booting macOS, monitored in Task Manager showing 52% CPU load and 20.7 GB memory utilization.",
            sandboxObservation: "The host desktop displays an Oracle VirtualBox session running Windows XP ('Ready for malware testing - clean XP and samples') with desktop shortcuts for 'Repository Archives' and 'Enderman Extracted'. Behind it, VMware Workstation boots a macOS VM displaying the Apple logo and progress bar. Windows Task Manager Performance tab records 52% CPU utilization at 3.57 GHz and 20.7 GB of 31.7 GB (65%) system memory consumed across active virtualization instances.",
            technicalBreakdown: "Simultaneous hypervisor execution (VirtualBox Type-2 and VMware Workstation) tests host hardware resource partitioning, CPU virtualization flags, and RAM allocation across distinct guest operating systems.",
            defensePlaybook: ["Original filename: XP_ET_ALL_with_macos_vm_bootup.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The screenshot records concurrent active virtualization sessions and host hardware metrics at that timestamp.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-xp-virtualbox-setup-network-config",
            title: "Windows XP Setup: VirtualBox network adapter configuration",
            category: "vms",
            categoryLabel: "Retro OS Provisioning",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/windows-xp-virtualbox-setup-network-config.png",
            thumb: "images/gallery/approved3/windows-xp-virtualbox-setup-network-config-thumb.jpg",
            tags: ["Windows XP", "VirtualBox", "OS Installation", "Networking"],
            summary: "Windows XP Professional Setup in Oracle VirtualBox paused at the Regional and Language Options screen while accessing the VirtualBox Devices > Network menu.",
            sandboxObservation: "Inside an Oracle VirtualBox VM window ('Windows XP [Running]'), the Windows XP Professional Setup wizard is at the 'Installing Windows' stage with ~33 minutes remaining, presenting 'Regional and Language Options'. The host VirtualBox menu bar has 'Devices' -> 'Network' open, showing 'Network Settings...' and an active checkmark on 'Connect Network Adapter'.",
            technicalBreakdown: "During legacy Windows XP installation inside modern hypervisors, managing network adapter attachment prevents unwanted network chatter before security patches or isolation rules are applied.",
            defensePlaybook: ["Original filename: codexandxpvmsetup and more/Screenshot 2026-11-05 at 5.28.38 PM.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture establishes the setup progress and the VirtualBox network dropdown menu state; network isolation or connectivity testing is evaluated in subsequent testing passes.",
            credit: "Original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-11-forensics-vm-lab-setup-codex",
            title: "CIS 430 Forensics: automated raw disk image transfer & case setup",
            category: "security",
            categoryLabel: "Digital Forensics Lab",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/windows-11-forensics-vm-lab-setup-codex.png",
            thumb: "images/gallery/approved3/windows-11-forensics-vm-lab-setup-codex-thumb.jpg",
            tags: ["Digital Forensics", "Autopsy", "Codex", "VirtualBox", "Coursework"],
            summary: "OpenAI Codex automates VBoxManage disk image transfers and SHA-256 verification of 5 split segments into a Windows 11 Forensics VM, while Autopsy 4.23.1 initializes case lab06-02.",
            sandboxObservation: "A macOS desktop accesses FREEHPGAMER via Chrome Remote Desktop. In the background terminal, OpenAI Codex (GPT-6.1-Sol medium) executes VBoxManage commands to transfer five split forensic disk image segments (GCFI-LX.001 through .005) into the VM at C:\\Users\\Analyst\\Documents\\cis430\\lab06, confirming all SHA-256 hashes match. In the foreground, Autopsy 4.23.1 runs inside the Windows 11 Forensics VM with the 'New Case Information' wizard open for Case Number lab06-02 and Examiner Andrew Van Ek.",
            technicalBreakdown: "Forensic integrity requires cryptographic hash verification (SHA-256) of split raw image segments (E01 or .001 series) before mounting or ingest into analysis suites like Autopsy or Sleuth Kit.",
            defensePlaybook: ["Original filename: codexandxpvmsetup and more/Windows 11 VM Set Up for Lab - Codex.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture confirms transfer of the 5 image segments, hash validation, and case initialization in Autopsy for CIS 430 coursework.",
            credit: "Coursework lab execution by Andrew Van Ek with OpenAI Codex CLI assistance. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "forensic-setup-antigravity-virtualbox-snapshot",
            title: "Antigravity CLI: automated VirtualBox forensics snapshot verification",
            category: "security",
            categoryLabel: "Digital Forensics Lab",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/forensic-setup-antigravity-virtualbox-snapshot.png",
            thumb: "images/gallery/approved3/forensic-setup-antigravity-virtualbox-snapshot-thumb.jpg",
            tags: ["Digital Forensics", "Autopsy", "Antigravity AI", "VirtualBox", "Coursework"],
            summary: "Google DeepMind Antigravity CLI creates and verifies snapshot Ingest_Complete_GCFI_LX in VirtualBox, caching Autopsy 4.23.1 SQLite database and Lucene keyword indexes for CIS 430.",
            sandboxObservation: "Through Chrome Remote Desktop on FREEHPGAMER, an Antigravity CLI session (powered by Gemini 3.8 Flash high) confirms creating a VirtualBox snapshot named 'Ingest_Complete_GCFI_LX' (UUID c957f5a2-ef52-4e1c-9084-cdf8a8dc5835) following full Autopsy ingest of GCFI-LX.001. In the foreground, the Windows 11 Forensics VM runs Autopsy 4.23.1 displaying 8 indexed PDF documents and directory tree navigation for case lab06-lx2.",
            technicalBreakdown: "Snapshotting a forensics analysis VM immediately after ingest preserves pre-computed indexes (Lucene keyword searches, SQLite autopsy.db records, file hashes), allowing rapid state reversal without repeating multi-hour disk indexing passes.",
            defensePlaybook: ["Original filename: Forensic_Setup_for_Clas.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture documents the snapshot confirmation and live Autopsy state ready for lab question analysis.",
            credit: "Lab environment setup by Andrew Van Ek in pair programming with Google DeepMind Antigravity AI. Description and gallery integration with Antigravity AI."
        },
        {
            id: "forensic-analysis-autopsy-linux-executables",
            title: "Autopsy 4.23.1: isolating Linux disk image executable artifacts",
            category: "security",
            categoryLabel: "Digital Forensics Lab",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/forensic-analysis-autopsy-linux-executables.png",
            thumb: "images/gallery/approved3/forensic-analysis-autopsy-linux-executables-thumb.jpg",
            tags: ["Digital Forensics", "Autopsy", "Linux Forensics", "Coursework"],
            summary: "Autopsy 4.23.1 digital forensics analysis on an ingested Linux raw image (lab06-lx2), filtering by executable extension to locate MonoGetAssemblyName.exe with metadata timestamps.",
            sandboxObservation: "Autopsy 4.23.1 is running inside 'Windows 11 Forensics (Ingest_Complete_GCFI_LX)'. Under Data Sources -> File Views -> By Extension -> Executable, the category '.exe (1)' is selected. The listing displays 'MonoGetAssemblyName.exe' (size 3,072 bytes, modified 2006-12-19 16:44:30 EST, located at /img_GCFI-LX.001/usr/share/mono...). Tabs for Listing and Keyword search ('Chris Murphy') are open.",
            technicalBreakdown: "Forensic triage of non-Windows disk images often identifies Windows PE binaries (.exe) residing in unusual Linux directory paths (such as Mono runtime directories or staging areas), requiring verification of file signatures, MACB timestamps, and ELF vs. PE headers.",
            defensePlaybook: ["Original filename: forensic_analysis_autopsy_for_a_class_linux.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture establishes the specific artifact isolated during coursework analysis of the GCFI-LX disk image.",
            credit: "Forensic analysis by Andrew Van Ek for CIS 430. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "kali-linux-tailscale-dual-xvnc-volatility",
            title: "Kali Linux: dual X11 VNC listeners over Tailscale & Volatility 2.6",
            category: "homelab",
            categoryLabel: "Remote Access & Forensics",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/kali-linux-tailscale-dual-xvnc-volatility.png",
            thumb: "images/gallery/approved3/kali-linux-tailscale-dual-xvnc-volatility-thumb.jpg",
            tags: ["Kali Linux", "Tailscale", "VNC", "Volatility", "Remote Desktop"],
            summary: "Automated configuration of Kali Linux in VirtualBox establishing dual resolution X11 VNC listeners (1280x720, 1600x900) over Tailscale and verifying Volatility 2.6 memory forensics.",
            sandboxObservation: "Through a Chrome Remote Desktop session, an Oracle VirtualBox window runs 'Kali 64 BITS'. A Codex terminal session confirms installation and verification of Volatility 2.6 alongside Tailscale connectivity. Dual X11 VNC desktop listeners are active at [IP redacted]:5901 (1280x720) and [IP redacted]:5902 (1600x900) with SSL handshakes configured for secure remote GUI management.",
            technicalBreakdown: "Binding VNC servers strictly to private Tailscale overlay IP addresses (100.x.y.z) prevents exposing unencrypted RFB protocols to local or public networks, enabling authenticated multi-resolution remote access to penetration testing and memory forensics tools.",
            defensePlaybook: ["Original filename: VM Connect XVNC11.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture documents confirmed service verification, active Tailscale listeners, and user acknowledgment of the remote access deployment.",
            credit: "System configuration by Andrew Van Ek with AI terminal assistance. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "dell-crash-troubleshooting-samsung-ssd-firmware",
            title: "Dell desktop stability troubleshooting: planning Samsung SSD firmware update",
            category: "hardware",
            categoryLabel: "PC Diagnostics & Firmware",
            badgeClass: "badge-warning",
            image: "images/gallery/approved3/dell-crash-troubleshooting-samsung-ssd-firmware.png",
            thumb: "images/gallery/approved3/dell-crash-troubleshooting-samsung-ssd-firmware-thumb.jpg",
            tags: ["Dell", "Diagnostics", "SSD Firmware", "BIOS", "Codex"],
            summary: "Troubleshooting persistent Dell desktop crashes via Chrome Remote Desktop, consulting OpenAI Codex to plan a DOS-based bootable USB Samsung SSD firmware upgrade and BIOS legacy boot settings.",
            sandboxObservation: "A remote desktop session to FREEHPGAMER shows a terminal conversation with OpenAI Codex outlining steps to boot a DOS-based Samsung SSD firmware update ISO: rebooting into Dell BIOS (F2), toggling Boot List Option to Legacy with Legacy Option ROMs enabled, flashing via F12 boot menu, and restoring UEFI mode prior to booting Windows.",
            technicalBreakdown: "Troubleshooting intermittent OS freezes and crash loops on older Dell systems often requires updating SSD controller microcode to resolve NCQ or SATA power state anomalies, which in turn necessitates temporarily enabling legacy CSM/Option ROMs to run vendor DOS update utilities.",
            defensePlaybook: ["Original filename: Troubleshooting and trying to figure out why a dell pc kept crashing 1.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The screenshot documents the diagnostic consultation and BIOS procedure plan; physical hardware and heatsink follow-ups are recorded in related repair logs.",
            credit: "Troubleshooting and system maintenance by Andrew Van Ek with OpenAI Codex CLI consultation. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "heatsink-architecture-troubleshooting-codex-vnc",
            title: "Cooling architecture consultation: diagnosing unpasted CPU heatsink contact",
            category: "hardware",
            categoryLabel: "Cooling Architecture",
            badgeClass: "badge-warning",
            image: "images/gallery/approved3/heatsink-architecture-troubleshooting-codex-vnc.png",
            thumb: "images/gallery/approved3/heatsink-architecture-troubleshooting-codex-vnc-thumb.jpg",
            tags: ["Cooling", "Hardware Repair", "Codex", "TigerVNC", "Diagnostics"],
            summary: "Remote TigerVNC session on macOS into a Slax XFCE desktop consulting OpenAI Codex regarding CPU heatsink layer hierarchy and confirming bare metal contact without thermal paste.",
            sandboxObservation: "A macOS desktop runs TigerVNC connected to a Slax XFCE session. Inside a terminal, Andrew inquires whether the heatsink is the finned box on top of the CPU. Codex outlines the thermal stack (Fan -> metal heatsink -> thermal paste/pad -> CPU -> motherboard). Andrew realizes both contact surfaces were bare without thermal compound, and Codex urgently advises shutting down and unplugging the PC immediately before repasting with PTM7950.",
            technicalBreakdown: "Direct metal-to-metal contact between a CPU integrated heat spreader and an aluminum/copper heatsink traps microscopic air pockets with high thermal resistance (~0.026 W/m-K), causing rapid thermal runaway and Emergency Thermal Shutdown (PROCHOT) under minor computational loads.",
            defensePlaybook: ["Original filename: troubleshooting and learning about heatsink arch.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture records the exact moment of thermal diagnosis and safety guidance; physical disassembly and repasting are documented in the accompanying workbench photos.",
            credit: "Diagnostics and hardware investigation by Andrew Van Ek with OpenAI Codex CLI consultation. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "dell-desktop-radial-heatsink-old-paste",
            title: "Dell Inspiron: radial heatsink removal and dried thermal paste inspection",
            category: "hardware",
            categoryLabel: "Dell Desktop Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/dell-desktop-radial-heatsink-old-paste.jpg",
            thumb: "images/gallery/approved3/dell-desktop-radial-heatsink-old-paste-thumb.jpg",
            tags: ["Dell", "Heatsink", "Thermal Paste", "Hardware Repair", "Inspiron"],
            summary: "Upside-down inspection of a Dell radial aluminum CPU heatsink showing dried, deteriorated thermal paste residue across the contact slug prior to solvent cleaning.",
            sandboxObservation: "An extruded radial aluminum fin CPU cooler removed from a Dell Inspiron desktop sits inverted on the workbench. The central circular contact base retains an aged, chalky square of dried thermal compound showing partial coverage and uneven contact. A white plastic thermal paste applicator spatula rests nearby on the work surface.",
            technicalBreakdown: "Radial heatsinks rely on uniform pressure across four sprung retention screws. Over years of thermal cycling, factory silicone-based grease desiccates, creating voids and elevated thermal impedance between the CPU lid and cooler base.",
            defensePlaybook: ["Original filename: dell heatsink thermal relacement rpoejct, bad contact and there with copu.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The photograph records the cooler's physical condition immediately following extraction from the Dell chassis.",
            credit: "Hardware teardown and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-heatsink-retention-bracket-pads",
            title: "MacBook Pro cooling assembly: inspecting heatsink retention bracket & thermal pads",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-heatsink-retention-bracket-pads.png",
            thumb: "images/gallery/approved3/macbook-pro-heatsink-retention-bracket-pads-thumb.jpg",
            tags: ["MacBook Pro", "Hardware Repair", "Thermal Pads", "Cooling"],
            summary: "Close-up inspection of an internal black aluminum heatsink retention spring bracket showing two pre-cut thermal interface pad contact zones.",
            sandboxObservation: "A hand holds a custom black stamped aluminum mounting bracket from a laptop cooling assembly. The bracket features two rectangular raised contact pedestals fitted with white thermal interface pads, designed to distribute mounting tension across secondary chipsets and maintain flush contact with the chassis.",
            technicalBreakdown: "Spring-loaded retention brackets provide calibrated downward clamping force across integrated voltage regulators and auxiliary dies, preventing uneven thermal pad deformation while accommodating board flex during chassis movement.",
            defensePlaybook: ["Original filename: Screenshot 2026-11-09 at 10.34.37 AM.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture establishes the component structure and thermal pad condition during cooling assembly overhaul.",
            credit: "Hardware servicing and original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-copper-heatpipe-assembly",
            title: "MacBook Pro cooling assembly: sintered copper heat pipe and radiator fin stack",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-copper-heatpipe-assembly.png",
            thumb: "images/gallery/approved3/macbook-pro-copper-heatpipe-assembly-thumb.jpg",
            tags: ["MacBook Pro", "Heatsink", "Copper Heatpipe", "Hardware Repair"],
            summary: "Inspection of a laptop cooling module featuring a clean copper cold plate, flattened heat pipe conduit, and dense radiator fin exhaust array.",
            sandboxObservation: "A hand holds the cooling module from a laptop teardown. The assembly features a polished rectangular copper contact plate bonded to a triangular three-point screw mount, connected via a black-coated flattened copper vapor pipe to an exhaust radiator stack of closely spaced aluminum fins.",
            technicalBreakdown: "Heat pipes utilize internal vacuum-sealed phase-change fluid (sintered wick structure) to rapidly transfer thermal energy from high-heat-flux silicon dies to the peripheral fan exhaust array via continuous evaporation and condensation cycles.",
            defensePlaybook: ["Original filename: Screenshot 2026-11-09 at 10.35.14 AM.png"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture documents the cleaned contact base and unblocked radiator fins prior to thermal pad installation.",
            credit: "Hardware servicing and original capture by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-2011-logic-board-cleaning-thermal-compound",
            title: "MacBook Pro 2011: logic board extraction and silicon die solvent prep",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-2011-logic-board-cleaning-thermal-compound.jpg",
            thumb: "images/gallery/approved3/macbook-pro-2011-logic-board-cleaning-thermal-compound-thumb.jpg",
            tags: ["MacBook Pro", "Hardware Repair", "Logic Board", "PTM7950", "Teardown"],
            summary: "2011 MacBook Pro logic board extracted onto the workbench during a thermal overhaul, comparing one bare silicon die cleaned with isopropyl wipes against an adjacent die with dried compound.",
            sandboxObservation: "The complete MacBook Pro logic board is unmounted from its aluminum unibody chassis. Next to an opened packet of Trident sterile alcohol wipes, the larger silicon die (CPU) has been completely cleaned to a mirror finish, while the adjacent GPU/chipset die still bears a thick crust of dried, aged factory thermal paste. The unibody keyboard tray and loosened chassis screws are visible in the background.",
            technicalBreakdown: "Thorough chemical degreasing using 99% isopropyl alcohol is mandatory before applying modern phase-change materials; any remaining microscopic silicone oil residue impairs wetting and increases thermal junction impedance.",
            defensePlaybook: ["Original filename: IMG_1731.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The photograph documents the in-progress cleaning state and physical integrity of the surface-mount logic board components.",
            credit: "Hardware repair and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-ptm7950-sizing-finger-cots",
            title: "MacBook Pro 2011: precision PTM7950 phase-change pad alignment",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-ptm7950-sizing-finger-cots.jpg",
            thumb: "images/gallery/approved3/macbook-pro-ptm7950-sizing-finger-cots-thumb.jpg",
            tags: ["MacBook Pro", "PTM7950", "Thermal Pad", "Hardware Repair"],
            summary: "Positioning a precision pre-cut Honeywell PTM7950 phase-change thermal pad onto the cleaned bare silicon CPU die using protective anti-static finger cots.",
            sandboxObservation: "Wearing white rubber finger cots to prevent skin oil contamination and static discharge, Andrew carefully positions a rectangular grey sheet of Honeywell PTM7950 phase-change material directly onto the polished bare silicon die of the MacBook Pro logic board.",
            technicalBreakdown: "Honeywell PTM7950 polymer-matrix phase-change material softens and liquefies at 45\u00b0C, providing paste-like thin bond line thickness (BLT) with pad-like resistance to pump-out and dry-out effects common to mobile laptop thermal cycles.",
            defensePlaybook: ["Original filename: IMG_1732.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture establishes exact pad alignment and careful cleanroom-style handling during component repasting.",
            credit: "Hardware repair and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-ptm7950-dual-die-installation",
            title: "MacBook Pro 2011: dual-die PTM7950 phase-change thermal pad placement",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-ptm7950-dual-die-installation.jpg",
            thumb: "images/gallery/approved3/macbook-pro-ptm7950-dual-die-installation-thumb.jpg",
            tags: ["MacBook Pro", "PTM7950", "Thermal Pad", "Hardware Repair"],
            summary: "Both primary silicon dies on the 2011 MacBook Pro logic board covered with sized PTM7950 phase-change pads prior to cooler reassembly.",
            sandboxObservation: "Gloved fingers position the second rectangular PTM7950 pad over the lower silicon die, while the upper CPU die is already cleanly covered with its own fitted pad. Both dies on the green substrate packages are now fully protected with replacement phase-change thermal material.",
            technicalBreakdown: "Applying discrete, individually trimmed thermal pads to both the host processor and discrete GPU prevents compound bridging across exposed surface-mount capacitors and ensures identical thermal expansion characteristics across dual heat sources.",
            defensePlaybook: ["Original filename: IMG_1735.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture documents both pads seated in place prior to peeling the protective top carrier film and remounting the copper heatsink.",
            credit: "Hardware repair and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-heatsink-spring-bracket-inspection",
            title: "MacBook Pro cooling assembly: heatsink tension bracket underside inspection",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-heatsink-spring-bracket-inspection.jpg",
            thumb: "images/gallery/approved3/macbook-pro-heatsink-spring-bracket-inspection-thumb.jpg",
            tags: ["MacBook Pro", "Hardware Repair", "Cooling", "Teardown"],
            summary: "Detailed examination of the underside of the MacBook Pro heatsink retention plate showing compound residue and contact surface geometry.",
            sandboxObservation: "A gloved hand holds the stepped aluminum retention bracket above the unibody chassis, inspecting the contact zones and screw standoff holes. White thermal paste residue is visible along the edge of the contact surface, showing where the bracket seated against the internal heatsink structure.",
            technicalBreakdown: "Inspecting heatsink brackets reveals whether uneven tightening torque warped the mounting tabs during previous assemblies, which could prevent uniform contact pressure across the silicon dies.",
            defensePlaybook: ["Original filename: IMG_1736.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture records component structural inspection during thermal servicing.",
            credit: "Hardware repair and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-blower-fan-chassis-placement",
            title: "MacBook Pro 2011: Delta brushless blower fan & logic board integration",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-blower-fan-chassis-placement.jpg",
            thumb: "images/gallery/approved3/macbook-pro-blower-fan-chassis-placement-thumb.jpg",
            tags: ["MacBook Pro", "Hardware Repair", "Cooling Fan", "Delta Electronics"],
            summary: "Delta Electronics brushless blower fan (Model KSB0505HB) positioned on the MacBook Pro unibody chassis alongside the logic board and radiator fins.",
            sandboxObservation: "Inside the MacBook Pro chassis, a Delta Electronics DC brushless blower fan (Model KSB0505HB, DC 05V 0.40A -8F38) is placed adjacent to the black radiator fin array. The 4-wire PWM fan harness and micro-connector are visible extending toward the motherboard fan header. Surrounding board components include tantalum capacitors, power MOSFETs, and logic board serial labels (C1MH2HJS, C0720170).",
            technicalBreakdown: "Centrifugal blower fans draw cool air axially through the keyboard mesh and force it laterally through dense radiator fin channels, maintaining high static pressure required to cool tightly packed notebook enclosures.",
            defensePlaybook: ["Original filename: IMG_1739.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture establishes the fan model, electrical wiring condition, and mounting orientation inside the chassis.",
            credit: "Hardware repair and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "dell-inspiron-desktop-chassis-open-teardown",
            title: "Dell Inspiron desktop: chassis teardown, motherboard layout & cooler removal",
            category: "hardware",
            categoryLabel: "Dell Desktop Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/dell-inspiron-desktop-chassis-open-teardown.jpg",
            thumb: "images/gallery/approved3/dell-inspiron-desktop-chassis-open-teardown-thumb.jpg",
            tags: ["Dell", "Inspiron", "Hardware Repair", "Teardown", "Desktop PC"],
            summary: "Open-chassis perspective of a Dell Inspiron tower PC showing proprietary motherboard layout, exposed LGA CPU socket with cooler removed, and internal wiring.",
            sandboxObservation: "The compact Dell Inspiron minitower sits open on its side with the front bezel detached. Inside, the proprietary green motherboard is fully visible: the LGA CPU socket is uncovered with thermal paste residue, the radial CPU cooler has been unbolted, and the chassis fan is dismounted below. The top-mounted Dell proprietary power supply and blue SATA data cables are visible.",
            technicalBreakdown: "OEM prebuilt desktop maintenance requires navigating compact proprietary chassis layouts with specialized screw spacing, custom front panel header pinouts, and non-standard ATX power connections.",
            defensePlaybook: ["Original filename: IMG_1744.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The photograph records the initial teardown state of the Dell Inspiron prior to motherboard inspection and CPU cleaning.",
            credit: "Hardware teardown and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "dell-motherboard-lga1151-intel-i5-7400-cpu",
            title: "Dell Inspiron: Intel Core i5-7400 CPU & Tahoe MT MLK motherboard inspection",
            category: "hardware",
            categoryLabel: "Dell Desktop Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/dell-motherboard-lga1151-intel-i5-7400-cpu.jpg",
            thumb: "images/gallery/approved3/dell-motherboard-lga1151-intel-i5-7400-cpu-thumb.jpg",
            tags: ["Dell", "Intel i5-7400", "LGA 1151", "Motherboard", "Hardware Repair"],
            summary: "Macro view of the Dell Tahoe MT MLK motherboard (15141-1) LGA 1151 socket with an Intel Core i5-7400 processor (SR32W) wiped clean of thermal compound, alongside dual DDR4 RAM modules.",
            sandboxObservation: "A close-up shot of the motherboard socket area shows the silkscreen markings 'Tahoe MT MLK MB 15141-1 064W6$FA MADE IN CHINA' and 'ATX_CPU'. The LOTES LGA 1151 retention latch secures an Intel Core i5-7400 CPU (spec code SR32W), with its integrated heat spreader cleaned of old paste. Two DDR4 RAM modules are installed in the DIMM slots above, and the 4-pin CPU fan header cable is visible to the left.",
            technicalBreakdown: "Inspecting the socket retention bracket and surrounding VRM capacitors ensures no thermal degradation, bulging electrolytics, or bent LGA socket pins contributed to reported system crashes.",
            defensePlaybook: ["Original filename: IMG_1745.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The macro photograph documents the processor identification, cleaned heat spreader surface, and pristine motherboard condition.",
            credit: "Hardware maintenance and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-2011-optical-superdrive-chassis",
            title: "MacBook Pro 2011: slot-loading optical SuperDrive internal mechanism",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-2011-optical-superdrive-chassis.jpg",
            thumb: "images/gallery/approved3/macbook-pro-2011-optical-superdrive-chassis-thumb.jpg",
            tags: ["MacBook Pro", "SuperDrive", "Hardware Repair", "Teardown", "Optical Drive"],
            summary: "Disassembled internal chassis and laser pickup carriage of a slot-loading MacBook Pro SuperDrive displayed in workbench storage.",
            sandboxObservation: "An unhoused internal laptop optical disc drive (SuperDrive) mechanism sits on a wooden shelf beside playing cards and airsoft accessories. The exposed top reveals the central spindle hub, worm-drive tracking rail, optical laser pickup lens assembly, and disc-loading lever arms. Note: the source file was labeled 'macbook pro 2011 hard drive', but visual inspection establishes this is the internal mechanism of the slot-loading optical drive.",
            technicalBreakdown: "MacBook Pro unibody teardowns frequently remove the 9.5mm SATA SuperDrive to inspect eject motor jams or replace it with a secondary 2.5-inch SSD drive caddy (optibay mod).",
            defensePlaybook: ["Original filename: macbook pro 2011 hard drive.jpeg (Note: physical component is an optical SuperDrive mechanism)"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture records the mechanical components of the removed optical drive in storage.",
            credit: "Teardown and original photography by Andrew Van Ek. Identification and gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "macbook-pro-2011-foxconn-trackpad-controller-flex",
            title: "MacBook Pro 2011: Foxconn trackpad controller daughterboard & flex cable",
            category: "hardware",
            categoryLabel: "MacBook Pro Servicing",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/macbook-pro-2011-foxconn-trackpad-controller-flex.jpg",
            thumb: "images/gallery/approved3/macbook-pro-2011-foxconn-trackpad-controller-flex-thumb.jpg",
            tags: ["MacBook Pro", "Trackpad", "Foxconn", "Hardware Repair", "Flex Cable"],
            summary: "Close-up of the extracted Foxconn trackpad controller interface module and connector ribbon cable removed from a 2011 MacBook Pro.",
            sandboxObservation: "A hand holds the compact black PCB daughterboard labeled 'FOXCONN' and test points (TP37, TP38). The board features gold edge contacts on one end, surface-mount ICs (including controller chips and decoupling capacitors), and a narrow flex cable terminating in a high-density board-to-board connector.",
            technicalBreakdown: "The MacBook Pro trackpad controller bridges capacitive multi-touch sensor lines to the system USB/SPI bus. Removing this module during unibody servicing allows testing whether swollen battery pressure damaged the tactile click switch or ribbon traces.",
            defensePlaybook: ["Original filename: macos trackpad (2011 mac rather) bottom.jpeg"],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The macro photograph documents the extracted trackpad controller module and flex connector intact.",
            credit: "Teardown and original photography by Andrew Van Ek. Description and gallery integration with Google DeepMind Antigravity AI."
        },
{
            id: "anydesk-vnc-viewer-comparison",
            title: "Remote desktop: comparing VNC viewers through AnyDesk",
            category: "homelab",
            categoryLabel: "Workstations & Troubleshooting",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/anydesk-vnc-viewer-comparison.png",
            thumb: "images/gallery/approved3/anydesk-vnc-viewer-comparison-thumb.jpg",
            tags: [
                        "Homelab"
            ],
            summary: "An AnyDesk session shows a Linux desktop with a Codex terminal discussing a frozen image and alternatives including RealVNC Viewer, UltraVNC Viewer, macOS Screen Sharing, and TigerVNC.",
            sandboxObservation: "An AnyDesk session shows a Linux desktop with a Codex terminal discussing a frozen image and alternatives including RealVNC Viewer, UltraVNC Viewer, macOS Screen Sharing, and TigerVNC.",
            technicalBreakdown: "A remote desktop troubleshooting discussion with several viewer options on screen.",
            defensePlaybook: [
                        "Original filename: B019249__alt viewerez_thru_anydex.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture shows suggestions, without a subsequent viewer test or confirmed resolution.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "xp-butterfly-desktop",
            title: "Windows XP: butterflies over the desktop",
            category: "security",
            categoryLabel: "XP VM Experiments",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/xp-butterfly-desktop.png",
            thumb: "images/gallery/approved3/xp-butterfly-desktop-thumb.jpg",
            tags: [
                        "Windows XP"
            ],
            summary: "Butterfly graphics appear over an Explorer window and Windows Components Wizard in a running Windows XP VirtualBox VM.",
            sandboxObservation: "Butterfly graphics appear over an Explorer window and Windows Components Wizard in a running Windows XP VirtualBox VM.",
            technicalBreakdown: "The filename labels this a malware/virus experiment. The visible effect is a butterfly overlay; the image alone does not identify the executable or establish malicious behavior.",
            defensePlaybook: [
                        "Original filename: ButterflyOnDesktopMalwareVirusXP.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "A single frame records the visual effect; persistence and other behavior are not established.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "xp-coronavirus-ransom-note",
            title: "CoronaVirus: ransom message in an XP VM",
            category: "security",
            categoryLabel: "XP VM Experiments",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/xp-coronavirus-ransom-note.png",
            thumb: "images/gallery/approved3/xp-coronavirus-ransom-note-thumb.jpg",
            tags: [
                        "Windows XP"
            ],
            summary: "A running Windows XP VirtualBox VM displays a message claiming that all files have been encrypted, with payment/contact instructions and Explorer open beside it.",
            sandboxObservation: "A running Windows XP VirtualBox VM displays a message claiming that all files have been encrypted, with payment/contact instructions and Explorer open beside it.",
            technicalBreakdown: "General background: ransomware can encrypt files or block access while demanding payment. The note is an on-screen claim rather than independent proof of encryption. <a href=\"https://support.microsoft.com/en-us/windows/security/protect-your-pc-from-ransomware\" target=\"_blank\" rel=\"noopener noreferrer\">Microsoft: ransomware background</a>.",
            defensePlaybook: [
                        "Original filename: CoronaVirus.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The screenshot records the ransom message, without a file-content comparison or recovery result.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "xp-coronavirus-explorer-restriction",
            title: "CoronaVirus follow-up: Explorer restriction message",
            category: "security",
            categoryLabel: "XP VM Experiments",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/xp-coronavirus-explorer-restriction.png",
            thumb: "images/gallery/approved3/xp-coronavirus-explorer-restriction-thumb.jpg",
            tags: [
                        "Windows XP"
            ],
            summary: "Windows XP Explorer is open in VirtualBox with a Restrictions dialog saying the operation was cancelled due to restrictions in effect on the computer.",
            sandboxObservation: "Windows XP Explorer is open in VirtualBox with a Restrictions dialog saying the operation was cancelled due to restrictions in effect on the computer.",
            technicalBreakdown: "The filename connects this capture to the CoronaVirus experiment and an Explorer closing issue. The dialog documents a restriction, without showing its underlying cause.",
            defensePlaybook: [
                        "Original filename: CoronaVirus2FileExplroerCloseIssue.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "A still image cannot establish whether the window could subsequently be closed.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "smb-removable-volume-ntfs-discussion",
            title: "SMB troubleshooting: discussing a removable USB volume",
            category: "homelab",
            categoryLabel: "Workstations & Troubleshooting",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/smb-removable-volume-ntfs-discussion.png",
            thumb: "images/gallery/approved3/smb-removable-volume-ntfs-discussion-thumb.jpg",
            tags: [
                        "Homelab"
            ],
            summary: "A Codex conversation discusses a Windows SMB issue involving a removable I: volume and proposes an NTFS reformat, with confirmation requested before erasing the drive.",
            sandboxObservation: "A Codex conversation discusses a Windows SMB issue involving a removable I: volume and proposes an NTFS reformat, with confirmation requested before erasing the drive.",
            technicalBreakdown: "The discussion treats removable-volume handling as a possible explanation and explicitly says NTFS is not guaranteed to resolve it.",
            defensePlaybook: [
                        "Original filename: criticalthinkingonsmbproject.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "This capture documents a proposal, without a completed format or successful share test.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "smb-local-share-diagnostic-test",
            title: "SMB troubleshooting: a local share comparison test",
            category: "homelab",
            categoryLabel: "Workstations & Troubleshooting",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/smb-local-share-diagnostic-test.png",
            thumb: "images/gallery/approved3/smb-local-share-diagnostic-test-thumb.jpg",
            tags: [
                        "Homelab"
            ],
            summary: "A terminal shows ACL and share checks for a temporary local C: share, a macOS mount_smbfs command, the user reporting that it worked, and cleanup commands with exit code 0.",
            sandboxObservation: "A terminal shows ACL and share checks for a temporary local C: share, a macOS mount_smbfs command, the user reporting that it worked, and cleanup commands with exit code 0.",
            technicalBreakdown: "The visible conversation uses a local-disk share as a comparison for the removable-volume problem. It records a successful test report for the temporary share.",
            defensePlaybook: [
                        "Original filename: evenmoretroubleshootinglateronSMBProj.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The result shown concerns the temporary local share; a final fix for the original USB share is not pictured.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "xp-fake-bsod-browser-popup",
            title: "XP browser experiment: fake BSOD and support popup",
            category: "security",
            categoryLabel: "XP VM Experiments",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/xp-fake-bsod-browser-popup.png",
            thumb: "images/gallery/approved3/xp-fake-bsod-browser-popup-thumb.jpg",
            tags: [
                        "Windows XP"
            ],
            summary: "Internet Explorer in an XP VirtualBox VM shows a blue error-style page and a warning popup containing a support phone number.",
            sandboxObservation: "Internet Explorer in an XP VirtualBox VM shows a blue error-style page and a warning popup containing a support phone number.",
            technicalBreakdown: "The filename attributes this to an Enderman experiment after allowing blocked content and reports that closing the window and popup did not work. General background: scareware uses alarming warnings to pressure users. <a href=\"https://support.microsoft.com/en-us/edge/prevent-online-scams-with-the-scareware-blocker-in-microsoft-edge\" target=\"_blank\" rel=\"noopener noreferrer\">Microsoft: scareware background</a>.",
            defensePlaybook: [
                        "Original filename: FakeBSODAndPopupAfterAllowingMicrosoftXPEXPLORERBlockedContent(Enderman)AndClosingExplorerWindowandPopUpDoesNotWork.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The blue page is visible inside the browser. It is not evidence of an actual operating-system crash.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "service-desk-triple-screen-setup",
            title: "IT service desk: late Saturday desk setup",
            category: "homelab",
            categoryLabel: "Workstations & Troubleshooting",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/service-desk-triple-screen-setup.jpg",
            thumb: "images/gallery/approved3/service-desk-triple-screen-setup-thumb.jpg",
            tags: [
                        "Homelab"
            ],
            summary: "A curved service desk holds a laptop, two external monitors, a keyboard, mouse, and desk accessories.",
            sandboxObservation: "A curved service desk holds a laptop, two external monitors, a keyboard, mouse, and desk accessories.",
            technicalBreakdown: "The filename describes a late Saturday night IT service desk setup with a Mac for three screens.",
            defensePlaybook: [
                        "Original filename: itservicedesklatesaturdaynightsetupandmac_fortriplescrn.jpg"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The photograph documents the workstation arrangement; it does not establish the work completed during the shift.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "xp-krotten-dialog",
            title: "Krotten: dialog in a Windows XP VM",
            category: "security",
            categoryLabel: "XP VM Experiments",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/xp-krotten-dialog.png",
            thumb: "images/gallery/approved3/xp-krotten-dialog-thumb.jpg",
            tags: [
                        "Windows XP"
            ],
            summary: "A Windows XP VirtualBox VM shows Explorer with sample icons and a dialog containing garbled text.",
            sandboxObservation: "A Windows XP VirtualBox VM shows Explorer with sample icons and a dialog containing garbled text.",
            technicalBreakdown: "The filename identifies this as Krotten. The visible evidence is the Explorer window and dialog; the text encoding prevents a reliable reading of the message.",
            defensePlaybook: [
                        "Original filename: Krotten.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The capture does not establish registry changes, encryption, or recovery.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "mda-monitor-startallback-desk",
            title: "Laptop and monitor desk setup",
            category: "homelab",
            categoryLabel: "Workstations & Troubleshooting",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/mda-monitor-startallback-desk.jpg",
            thumb: "images/gallery/approved3/mda-monitor-startallback-desk-thumb.jpg",
            tags: [
                        "Homelab"
            ],
            summary: "A laptop and several monitors share a desk with a keyboard, mouse, headphones, and connected cables.",
            sandboxObservation: "A laptop and several monitors share a desk with a keyboard, mouse, headphones, and connected cables.",
            technicalBreakdown: "The filename mentions MDA, a monitor, and StartAllBack. The photograph shows the physical workstation arrangement.",
            defensePlaybook: [
                        "Original filename: mda w my monitor &amp; startallback.jpg"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "No installation process or completed software configuration is documented in the photograph.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "messages-early-generative-ai-troubleshooting",
            title: "Messages troubleshooting: early generative AI search",
            category: "media",
            categoryLabel: "Everyday AI Exploration",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/messages-early-generative-ai-troubleshooting.jpg",
            thumb: "images/gallery/approved3/messages-early-generative-ai-troubleshooting-thumb.jpg",
            tags: [
                        "AI"
            ],
            summary: "A phone Google search for a Messages sending problem displays an experimental generative AI response with possible causes and suggested troubleshooting steps.",
            sandboxObservation: "A phone Google search for a Messages sending problem displays an experimental generative AI response with possible causes and suggested troubleshooting steps.",
            technicalBreakdown: "The filename frames this as an early generative AI troubleshooting capture. It shows search output and suggestions.",
            defensePlaybook: [
                        "Original filename: messages_troubleshooting_early_gen_ai_stages1.jpg"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The image does not show which suggestion was tried or whether message sending was restored.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "andronix-process-terminated",
            title: "Andronix setup: process terminated message",
            category: "vms",
            categoryLabel: "Mobile Linux & Emulation",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/andronix-process-terminated.jpg",
            thumb: "images/gallery/approved3/andronix-process-terminated-thumb.jpg",
            tags: [
                        "Mobile"
            ],
            summary: "The Andronix home screen on a phone displays a notice headed Process Completed (Signal 9) - Termux Error, above Linux Distribution and Andronix Modded OS cards.",
            sandboxObservation: "The Andronix home screen on a phone displays a notice headed Process Completed (Signal 9) - Termux Error, above Linux Distribution and Andronix Modded OS cards.",
            technicalBreakdown: "The filename describes setting up Andronix and a terminated process. This is a capture of the app and its error notice.",
            defensePlaybook: [
                        "Original filename: settingupandronixprocterminated.jpg"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "A working Linux session or resolved setup error is not shown.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "limbo-mobile-windows-attempt",
            title: "Trying Windows on mobile through Limbo PC Emulator",
            category: "vms",
            categoryLabel: "Mobile Linux & Emulation",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/limbo-mobile-windows-attempt.jpg",
            thumb: "images/gallery/approved3/limbo-mobile-windows-attempt-thumb.jpg",
            tags: [
                        "Mobile"
            ],
            summary: "The Limbo x86 PC Emulator configuration screen shows machine settings including CPU model EPYC and eight CPU cores.",
            sandboxObservation: "The Limbo x86 PC Emulator configuration screen shows machine settings including CPU model EPYC and eight CPU cores.",
            technicalBreakdown: "The filename describes an attempt to run Windows on a mobile device through Limbo. The image shows emulator configuration.",
            defensePlaybook: [
                        "Original filename: tryingtorunwindowsonmobilethrutheLimboPCEmu.jpg"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "There is no Windows boot screen or completed guest startup in this capture.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "tv-external-display-library",
            title: "TV as an external display at the library",
            category: "homelab",
            categoryLabel: "Workstations & Troubleshooting",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/tv-external-display-library.jpg",
            thumb: "images/gallery/approved3/tv-external-display-library-thumb.jpg",
            tags: [
                        "Homelab"
            ],
            summary: "A laptop sits on a library desk beneath a large display showing a purple desktop, with cables and a speaker nearby.",
            sandboxObservation: "A laptop sits on a library desk beneath a large display showing a purple desktop, with cables and a speaker nearby.",
            technicalBreakdown: "The filename describes using a TV as an external display at the library.",
            defensePlaybook: [
                        "Original filename: TV_As_EXT_Lib.jpg"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The photo records the display arrangement, without establishing the connection method or task outcome.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "ai-scam-call-advice-chat",
            title: "Exploring scam-call advice with AI",
            category: "media",
            categoryLabel: "Everyday AI Exploration",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/ai-scam-call-advice-chat.png",
            thumb: "images/gallery/approved3/ai-scam-call-advice-chat-thumb.jpg",
            tags: [
                        "AI"
            ],
            summary: "A phone chat displays suggestions about spam-filter apps and carrier call-protection services, followed by a section about whether scammers can record a voice.",
            sandboxObservation: "A phone chat displays suggestions about spam-filter apps and carrier call-protection services, followed by a section about whether scammers can record a voice.",
            technicalBreakdown: "The filename describes using AI to explore how to thwart scam calls. The screenshot records advice from the chat.",
            defensePlaybook: [
                        "Original filename: usingaitofigureouthowtothwartscaamcalls.PNG"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "It does not show any service being enabled, advice being verified, or a reduction in scam calls.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
{
            id: "xp-viralock-file-properties",
            title: "ViraLock experiment: file properties in XP",
            category: "security",
            categoryLabel: "XP VM Experiments",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/xp-viralock-file-properties.png",
            thumb: "images/gallery/approved3/xp-viralock-file-properties-thumb.jpg",
            tags: [
                        "Windows XP"
            ],
            summary: "A Windows XP VirtualBox VM displays Explorer and a file Properties dialog with file type, location, size, and timestamps.",
            sandboxObservation: "A Windows XP VirtualBox VM displays Explorer and a file Properties dialog with file type, location, size, and timestamps.",
            technicalBreakdown: "The filename identifies this as a ViraLock/Enderman experiment and says the current file broke. The Properties window records file metadata rather than a direct inspection of its contents.",
            defensePlaybook: [
                        "Original filename: ViraLockEndermanBrokeCurrentFile.png"
            ],
            playbookHeading: "Source Capture",
            outcomeHeading: "What This Capture Establishes",
            containment: "The image alone cannot establish the mechanism of file damage or whether the file was later restored.",
            credit: "Original capture by Andrew Van Ek. Captions and gallery integration by OpenAI Codex; based on the image and original filename. General security background is linked where used."
},
        {
            id: "pixel-buds-firmware-chrome-app",
            title: "Pixel Buds: firmware maintenance through a Chrome app",
            category: "hardware",
            categoryLabel: "Device Updates & Chrome Apps",
            badgeClass: "badge-info",
            image: "images/gallery/pixel-buds-firmware-chrome-app.png",
            tags: [
                "Pixel Buds",
                "Firmware Update",
                "Chrome App",
                "macOS"
            ],
            summary: "Updating Pixel Buds from my Mac through an installed Chrome app—one example of my hands-on work keeping a wide variety of devices up to date.",
            sandboxObservation: "The Pixel Buds firmware-update window is open on macOS and displays “Checking the update…” while reconnecting to the earbuds. The app window also shows an Uninstall control.",
            technicalBreakdown: "This capture brings together device firmware maintenance and Chrome app installation: the Pixel Buds update interface is running in its own app window on the Mac.",
            defensePlaybook: [
                "Keep a wide variety of devices current, including accessories such as earbuds.",
                "Use the Pixel Buds interface as an installed Chrome app."
            ],
            containment: "Captured November 6, 2026. The screenshot records an update check and reconnection in progress; it does not show a completed firmware update.",
            thumb: "images/gallery/pixel-buds-firmware-chrome-app.png",
            credit: "Original screenshot and project context by Andrew Van Ek. Captions and gallery integration by OpenAI Codex."
        },
        {
            id: "blueai-side-hustle-workflow",
            title: "BlueAI: exploring a side-hustle workflow",
            category: "media",
            categoryLabel: "BlueAI & Everyday Automation",
            badgeClass: "badge-info",
            image: "images/gallery/blueai-side-hustle-workflow.png",
            tags: [
                "BlueAI",
                "BlueStacks Air",
                "AI Agent",
                "Side Hustle"
            ],
            summary: "I work with BlueAI on a side-hustle project. This capture shows the BlueStacks Air environment with AI Agent mode activated.",
            sandboxObservation: "BlueStacks Air is open on the Mac with the banner “BlueStacks Air AI Agent mode activated.” The home screen shows the app search field and installed app shortcuts.",
            technicalBreakdown: "The screenshot documents the Android app environment used for my BlueAI work. The activated agent-mode banner is visible, while the specific task and its results are not shown.",
            defensePlaybook: [
                "Explore a side-hustle workflow with BlueAI."
            ],
            containment: "Captured November 6, 2026. This is a view of the working environment; no earnings or completed business outcome are documented in the image.",
            playbookHeading: "What I Am Working On",
            outcomeHeading: "Progress &amp; Documented Outcome",
            thumb: "images/gallery/blueai-side-hustle-workflow.png",
            credit: "Original screenshot and project context by Andrew Van Ek. Captions and gallery integration by OpenAI Codex."
        },
        {
            id: "codex-windows-xp-vm-setup",
            title: "Codex on Windows: setting up an XP malware-testing VM",
            category: "vms",
            categoryLabel: "AI-Assisted Retro VM Setup",
            badgeClass: "badge-info",
            image: "images/gallery/codex-windows-xp-vm-setup.png",
            tags: [
                "Codex CLI",
                "Windows XP",
                "VirtualBox",
                "Malware Lab"
            ],
            summary: "Using ChatGPT’s Codex CLI on my Windows machine to help install and set up a Windows XP virtual machine for malware detonation and testing.",
            sandboxObservation: "Windows XP Professional Setup is running in Oracle VirtualBox behind a Codex CLI terminal. Codex reports restarting the saved VM and shows a successful VM-start message.",
            technicalBreakdown: "Codex is assisting with the VM setup from the Windows host. The visible terminal uses VirtualBox’s VBoxManage command-line interface to inspect and start the Windows XP VM while installation continues.",
            defensePlaybook: [
                "Prepare a separate Windows XP VM for malware detonation and testing.",
                "Complete and verify isolation checks before using the VM for that purpose."
            ],
            containment: "Captured November 5, 2026, during setup. The visible Codex message says desktop setup and final isolation checks are still pending. This image documents preparation, not a malware detonation or verification that containment is complete.",
            thumb: "images/gallery/codex-windows-xp-vm-setup.png",
            credit: "Original screenshot and project context by Andrew Van Ek. Captions and gallery integration by OpenAI Codex."
        },
        // Hardware repair photographs and documentation: Andrew Van Ek, Microsoft Copilot, and OpenAI Codex.
        {
            id: "repair-01-cooling-assembly",
            title: "HP: locating the CPU cooling assembly",
            category: "hardware",
            categoryLabel: "HP Cooling Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/repairs/01-cooling-assembly.jpg",
            thumb: "images/gallery/repairs/01-cooling-assembly-thumb.jpg",
            tags: ["HP laptop", "Hardware Repair", "Copilot", "Completed"],
            summary: "I was preparing to replace the CPU thermal interface and needed to understand which cooling components had to come off.",
            sandboxObservation: "The open HP shows its fan, copper heat pipe, and CPU contact plate still installed.",
            technicalBreakdown: "The CPU contact surface sits beneath the heatsink plate. Identifying the fan, heat pipe, mounting screws, and wiring made the disassembly easier to understand before removing the assembly.",
            defensePlaybook: ["I was preparing to replace the CPU thermal interface and needed to understand which cooling components had to come off."],
            containment: "This records the starting point. Later photos show the heatsink removed; this image does not document a completed repair. Follow-up from Andrew on November 5: the HP repair is complete and temperatures look good; no numerical readings were supplied. On this HP, Andrew found that the battery needed to be connected for it to boot.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-02-exposed-cpu-old-paste",
            title: "HP: exposing the old thermal compound",
            category: "hardware",
            categoryLabel: "HP Cooling Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/repairs/02-exposed-cpu-old-paste.jpg",
            thumb: "images/gallery/repairs/02-exposed-cpu-old-paste-thumb.jpg",
            tags: ["HP laptop", "Hardware Repair", "Copilot", "Completed"],
            summary: "I needed to inspect the existing thermal interface and prepare the CPU for replacement material.",
            sandboxObservation: "With the heatsink removed, old thermal compound is visible across the CPU die on the blue motherboard.",
            technicalBreakdown: "Removing the heatsink exposed the actual contact area. The small CPU die and the larger surrounding package are different surfaces, which matters when sizing the replacement thermal material.",
            defensePlaybook: ["I needed to inspect the existing thermal interface and prepare the CPU for replacement material."],
            containment: "The chat identified the compound as looking dry and uneven. Its appearance alone does not establish the cause of a thermal problem. Follow-up from Andrew on November 5: the HP repair is complete and temperatures look good; no numerical readings were supplied. On this HP, Andrew found that the battery needed to be connected for it to boot.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-03-dust-blocked-heatsink-fins",
            title: "HP: discovering blocked heatsink fins",
            category: "hardware",
            categoryLabel: "HP Cooling Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/repairs/03-dust-blocked-heatsink-fins.jpg",
            thumb: "images/gallery/repairs/03-dust-blocked-heatsink-fins-thumb.jpg",
            tags: ["HP laptop", "Hardware Repair", "Copilot", "Completed"],
            summary: "A job that began as thermal-interface replacement also uncovered a substantial obstruction in the cooling airflow path.",
            sandboxObservation: "The removed copper heatsink is held above the laptop, revealing a dense mat of dust and lint caught along the radiator fins.",
            technicalBreakdown: "Cooling depends on air moving through the fin stack as well as heat reaching it from the CPU. Inspecting the removed heatsink revealed a problem that replacing thermal material alone would leave behind.",
            defensePlaybook: ["A job that began as thermal-interface replacement also uncovered a substantial obstruction in the cooling airflow path."],
            containment: "The obstruction is visible. The chat proposed cleaning the fins, but no post-cleaning temperature measurements or performance results were supplied. Follow-up from Andrew on November 5: the HP repair is complete and temperatures look good; no numerical readings were supplied. On this HP, Andrew found that the battery needed to be connected for it to boot.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-04-ptm7950-sizing",
            title: "HP: understanding PTM7950 placement",
            category: "hardware",
            categoryLabel: "HP Cooling Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/repairs/04-ptm7950-sizing.jpg",
            thumb: "images/gallery/repairs/04-ptm7950-sizing-thumb.jpg",
            tags: ["HP laptop", "Hardware Repair", "Copilot", "Completed"],
            summary: "I asked whether to install the entire sheet or cut it to fit the CPU.",
            sandboxObservation: "A packaged sheet of PTM7950 is held beside the exposed HP CPU, which still has old compound on its die.",
            technicalBreakdown: "The discussion distinguished the CPU die from its larger package and explained that the <span class=\"tech-term\" data-term=\"thermal-paste\">phase-change</span> sheet needs to be sized for the contact area. It also covered the protective liners and using a single layer rather than combining it with paste.",
            defensePlaybook: ["I asked whether to install the entire sheet or cut it to fit the CPU."],
            containment: "This photo documents planning and sizing. It does not show the CPU cleaned, the material installed, or the machine tested afterward. Follow-up from Andrew on November 5: the HP repair is complete and temperatures look good; no numerical readings were supplied. On this HP, Andrew found that the battery needed to be connected for it to boot.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-05-stripped-battery-screw",
            title: "MacBook Pro: dealing with a stripped battery screw",
            category: "hardware",
            categoryLabel: "2011 MacBook Pro Battery Work",
            badgeClass: "badge-warning",
            image: "images/gallery/repairs/05-stripped-battery-screw.jpg",
            thumb: "images/gallery/repairs/05-stripped-battery-screw-thumb.jpg",
            tags: ["2011 MacBook Pro", "Hardware Repair", "Copilot", "In Progress"],
            summary: "I wanted to remove the battery, but a stripped mounting screw was preventing progress.",
            sandboxObservation: "A close-up shows the battery mounting area beside the MacBook logic board, including a damaged screw head and the battery wiring.",
            technicalBreakdown: "The conversation clarified that the troublesome fastener belonged to the battery mounting tab even though it was close to the logic board. The useful lesson was to identify what a screw secures and recognize when a driver is slipping instead of repeatedly worsening the head.",
            defensePlaybook: ["I wanted to remove the battery, but a stripped mounting screw was preventing progress."],
            containment: "The chat discussed several extraction approaches. This photo records the obstacle; it does not establish which technique ultimately removed the screw. Overall project status: in progress as of November 5, 2026.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-06-macbook-battery-clearance",
            title: "MacBook Pro: checking what still held the battery",
            category: "hardware",
            categoryLabel: "2011 MacBook Pro Battery Work",
            badgeClass: "badge-warning",
            image: "images/gallery/repairs/06-macbook-battery-clearance.jpg",
            thumb: "images/gallery/repairs/06-macbook-battery-clearance-thumb.jpg",
            tags: ["2011 MacBook Pro", "Hardware Repair", "Copilot", "In Progress"],
            summary: "After reporting that the screw was out, I was checking why the battery still would not come free and whether more disassembly was needed.",
            sandboxObservation: "A low-angle close-up shows the battery cable and connector area near the edge of the logic board and aluminum chassis.",
            technicalBreakdown: "A freed mounting screw does not prove that the battery is electrically disconnected. Later messages corrected Copilot’s initial assumption about the connector, showing why a physical connection must be checked directly.",
            defensePlaybook: ["After reporting that the screw was out, I was checking why the battery still would not come free and whether more disassembly was needed."],
            containment: "The chat speculated about the battery catching under the logic board. That explanation and the suggested need to loosen the board were not verified in the conversation. Overall project status: in progress as of November 5, 2026.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-07-macbook-spark-incident-overview",
            title: "MacBook Pro: pausing after a reported spark",
            category: "hardware",
            categoryLabel: "2011 MacBook Pro Battery Work",
            badgeClass: "badge-warning",
            image: "images/gallery/repairs/07-macbook-spark-incident-overview.jpg",
            thumb: "images/gallery/repairs/07-macbook-spark-incident-overview-thumb.jpg",
            tags: ["2011 MacBook Pro", "Hardware Repair", "Copilot", "In Progress"],
            summary: "I reported a brief spark after a screw or metal tool contacted exposed metal near the battery connection, while another stripped screw complicated the work.",
            sandboxObservation: "A wider view shows the MacBook logic board, battery cable, and partly moved battery during the removal attempt.",
            technicalBreakdown: "The repair priority shifted from removing parts to checking the power connection and preventing another accidental bridge between contacts. The later clarification that the battery remained connected was more reliable than Copilot’s first reading of this photo.",
            defensePlaybook: ["I reported a brief spark after a screw or metal tool contacted exposed metal near the battery connection, while another stripped screw complicated the work."],
            containment: "The spark was reported in the message rather than captured in the image. This view cannot establish whether electrical damage occurred. Overall project status: in progress as of November 5, 2026.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-08-macbook-logic-board-screw-closeup",
            title: "MacBook Pro: inspecting another damaged screw",
            category: "hardware",
            categoryLabel: "2011 MacBook Pro Battery Work",
            badgeClass: "badge-warning",
            image: "images/gallery/repairs/08-macbook-logic-board-screw-closeup.jpg",
            thumb: "images/gallery/repairs/08-macbook-logic-board-screw-closeup-thumb.jpg",
            tags: ["2011 MacBook Pro", "Hardware Repair", "Copilot", "In Progress"],
            summary: "A stripped screw near delicate circuitry was blocking further disassembly during the same reported spark incident.",
            sandboxObservation: "A tight close-up shows a severely damaged screw head surrounded by traces, small components, and exposed copper around the mounting point.",
            technicalBreakdown: "The close-up showed why repeated driver slippage or rushed extraction could affect nearby circuitry. It also separated the mechanical screw problem from the electrical question raised by the spark.",
            defensePlaybook: ["A stripped screw near delicate circuitry was blocking further disassembly during the same reported spark incident."],
            containment: "The photo shows wear around the screw, but it does not establish whether marks came from tool contact, earlier work, corrosion, or the reported electrical event. Removal of this screw is not documented. Overall project status: in progress as of November 5, 2026.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-09-macbook-battery-still-connected",
            title: "MacBook Pro: correcting the battery connection diagnosis",
            category: "hardware",
            categoryLabel: "2011 MacBook Pro Battery Work",
            badgeClass: "badge-warning",
            image: "images/gallery/repairs/09-macbook-battery-still-connected.jpg",
            thumb: "images/gallery/repairs/09-macbook-battery-still-connected-thumb.jpg",
            tags: ["2011 MacBook Pro", "Hardware Repair", "Copilot", "In Progress"],
            summary: "I clarified that the battery was still connected when the metal screwdriver touched the nearby contacts.",
            sandboxObservation: "The battery connector and the row of exposed soldered contacts immediately above it fill the frame.",
            technicalBreakdown: "This corrected the earlier assumption that the battery had already been unplugged. Removing mounting screws and moving the battery are separate from disconnecting its electrical connector; the next step in the chat became using a plastic tool to disconnect it.",
            defensePlaybook: ["I clarified that the battery was still connected when the metal screwdriver touched the nearby contacts."],
            containment: "The user described a very brief possible spark and no burnt smell. Neither that report nor this photograph proves that the board escaped damage. Overall project status: in progress as of November 5, 2026.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        {
            id: "repair-10-macbook-battery-disconnected",
            title: "MacBook Pro: successful disconnection with a plastic spudger",
            category: "hardware",
            categoryLabel: "2011 MacBook Pro Battery Work",
            badgeClass: "badge-warning",
            image: "images/gallery/repairs/10-macbook-battery-disconnected.jpg",
            thumb: "images/gallery/repairs/10-macbook-battery-disconnected-thumb.jpg",
            tags: ["2011 MacBook Pro", "Hardware Repair", "Copilot", "In Progress"],
            summary: "I needed to disconnect the battery after the metal-tool incident and difficulty around the stripped screws.",
            sandboxObservation: "The battery plug is absent from the logic-board socket, leaving its contact pins visible.",
            technicalBreakdown: "Switching to the plastic spudger worked. This photo provided a clearer visual check of disconnection than the earlier angled views and marked a concrete milestone in the repair.",
            defensePlaybook: ["I needed to disconnect the battery after the metal-tool incident and difficulty around the stripped screws."],
            containment: "The user explicitly reported that the plastic spudger worked. The visible result supports successful connector removal; the chat does not document a later boot test, complete reassembly, or confirmation that all components remained functional. Overall project status: in progress as of November 5, 2026.",
            credit: "Hardware work and original photography by Andrew Van Ek. Repair discussion with Microsoft Copilot. Photo selection, captions, gallery integration, and project documentation by OpenAI Codex, reviewed against the chat and Andrew’s follow-up."
        },
        // ----------------- Category: Malware & Security (10) -----------------
        {
            id: "wannacry",
            title: "WannaCry Ransomware (EternalBlue MS17-010)",
            category: "security",
            categoryLabel: "Cryptographic Ransomware",
            badgeClass: "badge-danger",
            image: "images/gallery/wannacry-sandbox-test.png",
            thumb: "images/gallery/wannacry-sandbox-test.png",
            tags: ["WannaCry", "Ransomware", "EternalBlue", "Windows Sandbox", "Da2dalus"],
            summary: "Detonation of the notorious Wanna Decryptor 1.0 payload inside Windows Sandbox, presenting extortion countdown clocks and Bitcoin payment demands.",
            sandboxObservation: "Andrew detonated the sample inside disposable Windows Sandbox memory. The malware background process enumerated virtual directories and deployed its UI prompt over active windows. As seen in the background, test files and references were pulled directly from the Da2dalus malware repository for controlled academic analysis.",
            technicalBreakdown: "WannaCry deploys high-grade asymmetric cryptography (AES-128 coupled with RSA-2048) to encrypt targeted file extensions. It historically spread as a worm by exploiting the <span class=\"tech-term\" data-term=\"ransomware\">MS17-010 EternalBlue</span> SMBv1 vulnerability. Once locked, the software presents a persistent decryption GUI with automated countdown clocks.",
            defensePlaybook: [
                "Strict Patch Management: Ensure Microsoft security bulletin MS17-010 (KB4012598) is installed across all endpoints.",
                "Disable Legacy SMBv1: Deprecate and completely disable SMBv1 across enterprise group policies and client machines.",
                "Perimeter Firewall Rules: Block TCP ports 139 and 445 at the gateway boundary to eliminate unauthenticated external access.",
                "Immutable Backups: Maintain offline, air-gapped, or write-once (WORM) backups that cannot be overwritten by infected endpoints."
            ],
            containment: "Executed exclusively inside <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span>. No shared host folders or host networking were active during execution. The entire sandbox hypervisor state was discarded upon closing, leaving the host operating system completely untouched.",
            credit: "Exploration, safety containment, and screenshot captured by Andrew Van Ek. Technical breakdown and mitigation playbook co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "redeye",
            title: "RedEye Ransomware (Active Filesystem Destruction)",
            category: "security",
            categoryLabel: "Active Encryption",
            badgeClass: "badge-danger",
            image: "images/gallery/redeye-ransomware-encryption.png",
            thumb: "images/gallery/redeye-ransomware-encryption.png",
            tags: ["RedEye", "Filesystem Encryption", "VSS Purge", "Windows Sandbox"],
            summary: "Real-time capture of File Explorer showing test binaries actively encrypted and rewritten with the .RedEye extension.",
            sandboxObservation: "During Andrew's test, RedEye immediately began mass-encrypting binaries across the virtual user profile. Watching Windows Explorer refresh in real time as file extensions mutated to .RedEye demonstrated how rapidly a modern ransomware payload tears through a filesystem.",
            technicalBreakdown: "RedEye executes an aggressive background loop that renames targeted files and encrypts their contents. To thwart recovery, modern <span class=\"tech-term\" data-term=\"ransomware\">ransomware</span> families systematically execute shell commands like <code>vssadmin.exe delete shadows /all /quiet</code> to wipe out <span class=\"tech-term\" data-term=\"volume-shadow-copies\">Volume Shadow Copies</span> and disable system startup repair.",
            defensePlaybook: [
                "Controlled Folder Access: Enable Windows Defender Controlled Folder Access to prevent unauthorized binaries from altering key directories.",
                "Heuristic Endpoint Detection (EDR): Deploy behavioral detection configured to flag and terminate rapid file renaming and encryption cascades.",
                "Least Privilege File Permissions: Restrict write permissions on shared network directories to prevent runaway workstation encryption.",
                "Volume Shadow Copy Protection: Monitor and block unprivileged invocations of vssadmin, bcdedit, and wmic."
            ],
            containment: "Detonated in isolated <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span>. All 53 modified test samples existed only in temporary sandbox storage and were wiped instantly upon closing the session.",
            credit: "Detonation monitoring and screenshot captured by Andrew Van Ek. Forensic analysis and defensive guidelines authored with Google DeepMind Antigravity AI."
        },
        {
            id: "hydra",
            title: "Hydra Joke Virus (Rayquaza Cascading Fork-Bomb)",
            category: "security",
            categoryLabel: "Joke / UI Fork Bomb",
            badgeClass: "badge-warning",
            image: "images/gallery/hydra-joke-virus-forkbomb.png",
            thumb: "images/gallery/hydra-joke-virus-forkbomb.png",
            tags: ["Hydra Virus", "Fork Bomb", "Rayquaza", "UI Exhaustion", "Windows Sandbox"],
            summary: "\"Cut off a head, two more will take its place.\" A classic recursively spawning UI prank that multiplies dialog boxes on every dismissal.",
            sandboxObservation: "Clicking 'OK' on one dialog immediately caused two more to spawn, each displaying randomized corrupted text strings alongside the green Rayquaza sprite. Within moments, the cascading windows overwhelmed the virtual desktop window manager and rendered the screen unusable.",
            technicalBreakdown: "Hydra operates as a <span class=\"tech-term\" data-term=\"fork-bomb\">UI fork-bomb</span>. It catches standard window close events (<code>WM_CLOSE</code>, <code>WM_COMMAND</code>) and launches two duplicated subprocesses for every user attempt to close the modal. This rapidly saturates the Windows desktop thread message queues, handles, and process tables.",
            defensePlaybook: [
                "Job Objects & Process Limits: Configure Windows Job Objects to enforce a hard ceiling on child process creation per parent process.",
                "Process Tree Termination: Use PowerShell commands like <code>Get-Process hydra | Stop-Process -Force</code> or Taskkill /T to sever the entire execution tree simultaneously.",
                "AppLocker Rules: Prevent unauthorized non-whitelisted executables from running out of user download directories.",
                "User Awareness: Educate users on identifying prank programs that exploit panic and repeated mouse clicking."
            ],
            containment: "Detonated safely within <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span>. The UI freeze was resolved simply by terminating the sandbox session without any risk to the host PC.",
            credit: "Sandbox experiment conducted by Andrew Van Ek. Process hierarchy and mitigation insights developed in collaboration with Google DeepMind Antigravity AI."
        },
        {
            id: "fake-update",
            title: "Fake Windows Update (Deceptive Screen Locker)",
            category: "security",
            categoryLabel: "Screen Locker & Social Engineering",
            badgeClass: "badge-info",
            image: "images/gallery/fake-windows-update-locker.png",
            thumb: "images/gallery/fake-windows-update-locker.png",
            tags: ["Screen Locker", "Social Engineering", "Fake Update", "Windows Sandbox"],
            summary: "A deceptive full-screen modal simulating a legitimate Windows Update screen to immobilize the user while concealing underlying activity.",
            sandboxObservation: "The application instantly seized the entire monitor with a photorealistic Windows 11 update screen (\"Working on updates 2% complete. Don't turn off your PC.\"). Standard window borders disappeared, masking background processes and discouraging the user from rebooting or investigating.",
            technicalBreakdown: "This sample functions as a <span class=\"tech-term\" data-term=\"screen-locker\">screen locker</span> that utilizes low-level keyboard hooks (<code>SetWindowsHookEx</code>) to suppress hotkeys like <code>Alt+Tab</code>, <code>Windows Key</code>, and <code>Esc</code>. The objective is psychological social engineering: convincing the user that legitimate maintenance is underway while malicious payload installation occurs in the background.",
            defensePlaybook: [
                "Secure Attention Sequence (SAS): Utilize <code>Ctrl + Alt + Delete</code>, which is handled at the Windows kernel level and cannot be trapped or faked by user-mode applications.",
                "Disable Automatic Script Execution: Block untrusted script interpreters (WScript, CScript, PowerShell execution policies) from launching out of temporary folders.",
                "Startup Integrity Monitoring: Inspect registry run keys for unauthorized persistence mechanisms.",
                "Safe Mode Boot: If locked on physical hardware, boot into Windows Safe Mode to bypass non-essential startup screen blockers."
            ],
            containment: "Executed in <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span>. Because the sandbox is ephemeral, closing the sandbox window instantly terminated the hook without needing kernel debugging.",
            credit: "Experiment captured by Andrew Van Ek. Technical reverse-engineering notes compiled with Google DeepMind Antigravity AI."
        },
        {
            id: "suckylocker",
            title: "$ucyLocker (High-Contrast Threat Locker)",
            category: "security",
            categoryLabel: "Ransomware Screen Locker",
            badgeClass: "badge-danger",
            image: "images/gallery/suckylocker-ransomware.png",
            thumb: "images/gallery/suckylocker-ransomware.png",
            tags: ["$ucyLocker", "Screen Locker", "Registry Hooks", "Windows Sandbox"],
            summary: "High-contrast red and black screen locker displaying explicit warnings against closing the window, demanding payment before restoring access.",
            sandboxObservation: "Upon execution, $ucyLocker hijacked the primary display and rendered a stark warning banner over the desktop. During this test, Andrew observed how malicious software can completely break Windows Explorer and freeze the interface—reaffirming the critical importance of isolated sandboxes for security testing.",
            technicalBreakdown: "The locker sets itself as topmost (<code>HWND_TOPMOST</code>), disables access to Task Manager by altering registry keys (<code>DisableTaskMgr</code>), and kills the Windows desktop shell process (<code>explorer.exe</code>). It traps mouse cursor movement within its window boundary to prevent user escape.",
            defensePlaybook: [
                "Administrative Registry Protections: Enforce Group Policy objects (GPO) to prevent non-administrative processes from modifying Task Manager policies.",
                "Application Control: Deploy Microsoft Defender Application Control (WDAC) to prevent unvetted unsigned binaries from launching.",
                "Secondary Shell Recovery: Launch administrative command prompts via remote management or recovery console to restart explorer.exe and purge the persistence key.",
                "Routine Threat Sandboxing: Always test suspicious files in isolated environments before execution."
            ],
            containment: "Analyzed safely in <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span>. Shell destruction remained entirely confined to the disposable virtual machine.",
            credit: "Sandbox observation and capture by Andrew Van Ek. Technical breakdown and policy hardening guidelines written with Google DeepMind Antigravity AI."
        },
        {
            id: "xpaj",
            title: "Xpaj Polymorphic Virus (SmartScreen Interception)",
            category: "security",
            categoryLabel: "Polymorphic File Infector",
            badgeClass: "badge-warning",
            image: "images/gallery/xpaj-virus-smartscreen.png",
            thumb: "images/gallery/xpaj-virus-smartscreen.png",
            tags: ["Xpaj", "Polymorphic Virus", "SmartScreen", "Cloud Telemetry", "Windows Sandbox"],
            summary: "Windows Defender SmartScreen raising a high-severity red warning banner, successfully intercepting polymorphic sample xpajB.exe.",
            sandboxObservation: "Attempting to launch xpajB.exe inside Windows Sandbox triggered an immediate full-window SmartScreen alert. The warning clearly identified the binary as dangerous and advised against execution, demonstrating Microsoft's cloud reputation telemetry in action.",
            technicalBreakdown: "Xpaj is an advanced <span class=\"tech-term\" data-term=\"polymorphic-virus\">polymorphic file infector</span> known for targeting executable files (.exe, .dll) and system drivers. It mutates its decryption wrapper on each infection to bypass traditional hash signatures. Here, <span class=\"tech-term\" data-term=\"smartscreen\">Windows Defender SmartScreen</span> blocked execution based on behavioral reputation and invalid publisher certificates.",
            defensePlaybook: [
                "Enforce SmartScreen Policy: Keep Windows Defender SmartScreen enabled across all browsers, email clients, and file managers.",
                "Code Signing Mandates: Reject executables that lack verified digital certificates from trusted Certificate Authorities.",
                "Cloud-Delivered Protection: Enable Real-Time and Cloud-Delivered Protection in Windows Security for real-time zero-day definitions.",
                "File Integrity Monitoring (FIM): Use file integrity monitoring to detect unauthorized modifications to system binaries in System32."
            ],
            containment: "Executed inside <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span>. Testing confirmed SmartScreen functionality works inside disposable VMs while keeping the physical system safe.",
            credit: "Verification test conducted by Andrew Van Ek. Threat intelligence and defense documentation prepared with Google DeepMind Antigravity AI."
        },
        {
            id: "nsb-winlocker",
            title: "National Security Bureau (Police Winlocker Extortion)",
            category: "security",
            categoryLabel: "Police Winlocker / Extortion",
            badgeClass: "badge-danger",
            image: "images/gallery/nsb-police-ransomware-winlocker.png",
            thumb: "images/gallery/nsb-police-ransomware-winlocker.png",
            tags: ["NSB Locker", "Police Ransomware", "Extortion", "Social Engineering", "Windows Sandbox"],
            summary: "Government impersonation screen claiming 140 files seized for pirated software, demanding 250 USD in Bitcoin under threat of arrest.",
            sandboxObservation: "The sample launched full-screen in Windows Sandbox, impersonating a fictitious \"National Security Bureau (NSB)\". It populated an input box demanding a Bitcoin transaction ID and threatened up to 5 years imprisonment if payment was not submitted.",
            technicalBreakdown: "This is a classic police <span class=\"tech-term\" data-term=\"screen-locker\">winlocker</span> that exploits authority deception and urgency. It blocks desktop access while displaying scary legal jargon to coerce victims into sending non-refundable cryptocurrency payments. Unlike true <span class=\"tech-term\" data-term=\"ransomware\">ransomware</span>, files are often intact beneath the lock window.",
            defensePlaybook: [
                "Public Awareness & Education: Official law enforcement and security bureaus never lock computers or demand fines via Bitcoin or gift cards.",
                "Task Manager & Safe Mode Bypasses: Terminate the locker via Safe Mode or an alternate user account where the startup hook is inactive.",
                "Clean Boot Procedures: Use Msconfig or Sysinternals Autoruns to remove unauthorized startup items.",
                "Never Pay Extortion Demands: Submitting payments neither guarantees unlock keys nor removes the underlying malware."
            ],
            containment: "Safely detonated and documented inside <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span> with zero persistent host contamination.",
            credit: "Sandbox test and forensic screenshot by Andrew Van Ek. Social engineering analysis and recovery guidelines co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "fake-adwcleaner",
            title: "Fake AdwCleaner (Scareware & Trojan Dropper)",
            category: "security",
            categoryLabel: "Scareware / Trojan Dropper",
            badgeClass: "badge-warning",
            image: "images/gallery/fake-adwcleaner-scareware.png",
            thumb: "images/gallery/fake-adwcleaner-scareware.png",
            tags: ["Fake AdwCleaner", "Scareware", "Banking Trojan", "Social Engineering", "Windows Sandbox"],
            summary: "Phony utility mimicking the legitimate AdwCleaner interface, generating fake registry infections from Banking-Malware samples.",
            sandboxObservation: "The executable displayed a polished replica of the AdwCleaner interface. It ran a fake animated progress bar before reporting 7 fabricated \"Very High\" infections. The sample originated from a banking malware repository containing DanaBot, Emotet, and Dridex.",
            technicalBreakdown: "This represents <span class=\"tech-term\" data-term=\"rogue-antivirus\">rogue security software / scareware</span>. The malware intentionally fabricates alarming infection reports to panic the victim into downloading an additional \"remediation tool\" that serves as a dropper for destructive banking trojans like Emotet or Dridex.",
            defensePlaybook: [
                "Verify Software Provenance: Always download utility software directly from official vendor domains.",
                "Hash Verification: Compare downloaded file hashes (SHA-256) against official release checksums and VirusTotal records.",
                "DNS Filtering: Implement DNS filtering (such as Quad9 or Cloudflare for Families) to block known malicious download domains.",
                "Zero Trust Execution: Prevent execution of unknown binaries downloaded from untrusted file-sharing repositories."
            ],
            containment: "Executed within <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span>. The deception and simulated scan were thoroughly analyzed without risking physical credentials.",
            credit: "Investigation and capture by Andrew Van Ek. Threat vector breakdown and defensive recommendations produced with Google DeepMind Antigravity AI."
        },
        {
            id: "ftk-imager",
            title: "FTK Imager Forensics: FAT32 vs. NTFS Filesystem Artifacts",
            category: "security",
            categoryLabel: "Digital Forensics & Artifacts",
            badgeClass: "badge-info",
            image: "images/gallery/ftk-imager-digital-forensics-fat-ntfs.png",
            thumb: "images/gallery/ftk-imager-digital-forensics-fat-ntfs.png",
            tags: ["FTK Imager", "Digital Forensics", "FAT32", "NTFS", "Hex Analysis", "Deleted Files"],
            summary: "Side-by-side evidence analysis in Exterro FTK Imager comparing directory allocation tables, deleted file recovery (!ank.jpg), and hex clusters.",
            sandboxObservation: "Andrew conducted a comparative filesystem forensic audit between raw disk images (fat32.001 vs. ntfs.001) for university coursework. In the FAT32 image, deleted files were flagged with red X icons where the initial character in the directory entry was replaced with a deleted marker byte (0xE5, rendered as '!'), while NTFS preserved deep transaction metadata ($RmMetadata, $BadClus, $Secure).",
            technicalBreakdown: "<span class=\"tech-term\" data-term=\"forensics-disk-image\">FTK Imager</span> provides low-level hex and structural parsing of physical and logical disk images. The analysis revealed how FAT32 marks file deletion by zeroing FAT chain clusters and overwriting the first directory entry byte, whereas NTFS tracks allocations via the Master File Table (MFT) $BITMAP and record flags, allowing forensic analysts to recover data from unallocated sectors.",
            defensePlaybook: [
                "Secure Erase & Sanitization: Standard OS file deletion does not sanitize storage; employ NIST 800-88 cryptographic wiping or secure shredding tools for sensitive media.",
                "BitLocker Full Disk Encryption: Encrypt volumes with AES-XTS 256 to ensure raw unallocated sectors cannot be read if physical drives are seized or lost.",
                "Write-Blocker Hardware: Always utilize hardware or software write-blockers during forensic acquisition to prevent evidence contamination."
            ],
            containment: "Performed on isolated disk image files (.001) mounted read-only within FTK Imager to preserve cryptographic hash integrity.",
            credit: "Forensic laboratory analysis and image evidence captured by Andrew Van Ek. Filesystem architectural breakdown co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "phishing-analysis",
            title: "Gmail Phishing Triage: TransUnion Deception & Lures",
            category: "security",
            categoryLabel: "Email Security & Threat Analysis",
            badgeClass: "badge-warning",
            image: "images/gallery/phishing-email-analysis-transunion-spam.png",
            thumb: "images/gallery/phishing-email-analysis-transunion-spam.png",
            tags: ["Phishing", "Email Security", "Social Engineering", "Spam Analysis"],
            summary: "Triage and forensic review of an active credit-monitoring phishing campaign targeting Gmail inboxes with misspelled entity names and urgent financial lures.",
            sandboxObservation: "Andrew analyzed a live phishing email flagged by spam heuristics. The email impersonated credit bureau TransUnion with glaring typos ('TransUnioun') and urgent claims of sudden score increases to coax clicks on deceptive external landing pages.",
            technicalBreakdown: "Financial phishing campaigns leverage urgent emotional triggers (credit fluctuations, vehicle loans) to drive victims to credential harvesting portals. Attackers frequently register typosquatted domains and utilize obfuscated redirect chains to evade basic URL filtering.",
            defensePlaybook: [
                "SPF, DKIM & DMARC Enforcement: Implement strict email authentication records (p=reject) to prevent domain spoofing.",
                "Automated Inbox Rules: Deploy server-side email rules (like Andrew's custom Google Apps Script automation) to auto-purge high-confidence spam threads.",
                "Security Awareness Training: Train users to verify sender domain headers and look for brand typographical errors before interacting with financial alerts."
            ],
            containment: "Triaged safely within isolated web sandbox without clicking external payload hyperlinks.",
            credit: "Email threat triage and screenshot captured by Andrew Van Ek. Analysis authored with Google DeepMind Antigravity AI."
        },

        // ----------------- Category: Virtual Machines & Retro OS (5) -----------------
        {
            id: "windows-xp-rdp",
            title: "Windows XP Professional: Remote Desktop (RDP) Live Session",
            category: "vms",
            categoryLabel: "Retro Workstation & RDP",
            badgeClass: "badge-info",
            image: "images/gallery/windows-xp-rdp-remote-desktop-session.png",
            thumb: "images/gallery/windows-xp-rdp-remote-desktop-session.png",
            tags: ["Windows XP", "RDP", "Remote Administration", "Retro Computing", "Luna Theme", "Homelab"],
            summary: "Active high-resolution Remote Desktop session connected to a vintage Windows XP workstation (winxp-lan), showcasing native Luna desktop and legacy administration tools.",
            sandboxObservation: "Andrew established a high-resolution Remote Desktop connection directly to a dedicated vintage Windows XP workstation at winxp-lan. The connection bar confirms live low-latency interactive control over the iconic Bliss wallpaper and Luna blue shell. Desktop staging shows active vintage media and extraction tooling—including ImgBurn, VLC media player, 7-Zip, TrackMania Nations Forever, and curated disc staging archives (XP_Disc_Stufz).",
            technicalBreakdown: "Windows XP utilizes <span class=\"tech-term\" data-term=\"rdp\">RDP</span> version 5.1 (port 3389) over TCP. Diagnosing reliable remote administration required verifying Windows Firewall exception rules with Nmap and Netcat, adjusting service session isolation handles so console applications execute within interactive desktop contexts, and disabling legacy power-saving shutoffs on USB wireless adapters to prevent sleep-induced socket drops.",
            defensePlaybook: [
                "Network Isolation: Confine vintage legacy endpoints (XP/2000) to segregated homelab VLANs or isolated subnets with no direct WAN egress.",
                "RDP Port Security: Never expose port 3389 directly to the public internet; restrict remote access exclusively to trusted local subnets or encrypted VPN/Tailscale tunnels.",
                "Power Management Hardening: Configure power schemes to 'Always On' and disable selective USB/NIC suspension in Device Manager to maintain socket persistence."
            ],
            containment: "Physical retro hardware workstation isolated on internal homelab subnet with strict firewall controls and Samba credential sandboxing.",
            credit: "Workstation restoration, RDP network diagnostics, and screenshot captured by Andrew Van Ek. Technical analysis authored with Google DeepMind Antigravity AI."
        },
        {
            id: "vista-legacy-update",
            title: "Windows Vista Ultimate SP2: Legacy Update 1.14.1 Revival",
            category: "vms",
            categoryLabel: "Vintage VM & Update Revival",
            badgeClass: "badge-info",
            image: "images/gallery/windows-vista-legacy-update-vm.png",
            thumb: "images/gallery/windows-vista-legacy-update-vm.png",
            tags: ["Windows Vista", "Legacy Update", "Virtual Machine", "Retro Computing", "TLS Certificates"],
            summary: "Windows Vista Ultimate SP2 running inside a virtual machine, successfully restored to online status using community-driven Legacy Update 1.14.1.",
            sandboxObservation: "Andrew revived a fresh installation of Windows Vista Ultimate SP2 in a virtual machine. Because Microsoft shut down legacy Windows Update servers and modern websites require updated TLS 1.2/1.3 root certificates, Andrew deployed Legacy Update 1.14.1 to restore Windows Update functionality and patched cryptographic trust stores.",
            technicalBreakdown: "Legacy operating systems encounter error 80072EFE when connecting to outdated Windows Update endpoints due to retired SHA-1 hashing and discontinued TLS 1.0 protocols. Legacy Update proxies update requests, installs updated Root Certificate Authorities (CA), and patches the Windows Update client (wuaueng.dll) so the OS can safely discover and install missing patches.",
            defensePlaybook: [
                "Isolated Retro Networks: Legacy operating systems (Vista, XP) should reside on dedicated isolated VLANs with no direct outbound WAN routing.",
                "Proxy-Based Certificate Management: Revive legacy browser trust safely using verified root certificates from reputable archive repositories.",
                "Virtual Machine Snapshots: Maintain gold-master VM snapshots before installing community patches to enable instant rollback."
            ],
            containment: "Isolated guest virtual machine configured with host-only networking and snapshot rollbacks.",
            credit: "Virtual machine engineering and system restoration executed by Andrew Van Ek. Technical documentation compiled with Google DeepMind Antigravity AI."
        },
        {
            id: "win81-charms",
            title: "Windows 8.1 32-Bit: Metro Charms & Start Tutorial in VM",
            category: "vms",
            categoryLabel: "Legacy VM / UI Architecture",
            badgeClass: "badge-info",
            image: "images/gallery/windows-81-metro-charms-tutorial-vm.png",
            thumb: "images/gallery/windows-81-metro-charms-tutorial-vm.png",
            tags: ["Windows 8.1", "Metro UI", "Charms Bar", "Virtual Machine", "UTM / Fusion"],
            summary: "Windows 8.1 32-bit guest VM displaying the historic Metro Charms tutorial: 'Here\\'s Start: Move your mouse pointer all the way into the corner and click.'",
            sandboxObservation: "Andrew deployed a 32-bit Windows 8.1 virtual machine on his Mac to study Microsoft's touch-first Metro UI paradigm and OS architecture. The screenshot captures the initial OOBE personalization tour introducing edge-screen gesture mechanics.",
            technicalBreakdown: "Windows 8 introduced the Windows Runtime (WinRT) framework and dual-shell architecture, mapping screen corner hover events to the DWM (Desktop Window Manager) to render the Charms bar and Start screen. Running 32-bit builds in virtualization allows testing lightweight legacy enterprise apps with minimal RAM overhead.",
            defensePlaybook: [
                "Lifecycle Deprecation: Windows 8.1 reached End of Life in January 2023; air-gap legacy virtual machines running obsolete OS builds.",
                "Hypervisor Isolation: Ensure VM guest additions and shared clipboards are disabled when running untrusted legacy workloads."
            ],
            containment: "Executed in an isolated guest VM on macOS.",
            credit: "VM setup and capture by Andrew Van Ek. Technical analysis formatted with Google DeepMind Antigravity AI."
        },
        {
            id: "win81-load",
            title: "Windows 8.1 Pro VM: 100% CPU Benchmark & Task Manager",
            category: "vms",
            categoryLabel: "Virtualization Performance",
            badgeClass: "badge-info",
            image: "images/gallery/windows-81-vm-taskmanager-load.png",
            thumb: "images/gallery/windows-81-vm-taskmanager-load.png",
            tags: ["Windows 8.1 Pro", "Task Manager", "100% CPU", "Virtualization", "Resource Monitoring"],
            summary: "Task Manager resource telemetry inside Windows 8.1 Pro Build 9600 during a 100% 1.00 GHz CPU stress benchmark on a 2.0 GB RAM virtual machine.",
            sandboxObservation: "Andrew monitored hypervisor resource scheduling during a compute stress test on Windows 8.1 Pro. The virtualized single-core processor pinned at 100% utilization while memory allocation held stable at 1.2 / 2.0 GB (60%), verifying guest stability under full CPU constraint.",
            technicalBreakdown: "Demonstrates hypervisor vCPU time-slicing and virtual interrupt handling. Windows 8.1 was the first consumer Windows release to debut the redesigned modern Task Manager, introducing the heat-map resource grid, grouped processes, and live performance metrics.",
            defensePlaybook: [
                "Hypervisor Resource Quotas: Always configure vCPU shares and execution caps to prevent a runaway guest VM from starving the host OS.",
                "Synthetic Metric Verification: Correlate in-guest Task Manager stats with host-level hypervisor telemetry to detect CPU scheduling latency."
            ],
            containment: "Contained within a single-vCPU guest virtual machine.",
            credit: "Benchmarking and capture conducted by Andrew Van Ek. Architectural review with Google DeepMind Antigravity AI."
        },
        {
            id: "kali-wordlist",
            title: "Kali Linux in VirtualBox: Wordlist Cracking & Character Encoding",
            category: "vms",
            categoryLabel: "Security VM & Password Auditing",
            badgeClass: "badge-warning",
            image: "images/gallery/kali-linux-virtualbox-hash-cracking.png",
            thumb: "images/gallery/kali-linux-virtualbox-hash-cracking.png",
            tags: ["Kali Linux", "VirtualBox", "Rockyou.txt", "Hash Cracking", "UTF-8 Encoding", "Remote Desktop"],
            summary: "Multi-tier cross-platform virtualization: macOS Safari controlling Chrome Remote Desktop to Windows, running Kali Linux 64-bit in VirtualBox for password security labs.",
            sandboxObservation: "Andrew set up a multi-hop remote access architecture to conduct security lab work from anywhere. Inside Kali Linux, while preparing wordlists (rockyou.txt) for hash cracking labs, the Mousepad editor flagged a non-UTF-8 encoding conflict—highlighting practical character set challenges when parsing legacy dictionary archives.",
            technicalBreakdown: "The famous rockyou.txt wordlist contains over 14 million passwords compiled from historical leaks, including raw binary strings, extended ASCII, and ISO-8859-1 encodings that violate strict UTF-8 parsers. Security tooling requires iconv normalization or binary-safe stream processing (e.g. <span class=\"tech-term\" data-term=\"john-the-ripper\">John the Ripper</span> / Hashcat) to avoid corrupted dictionary evaluations.",
            defensePlaybook: [
                "High-Entropy Password Policies: Require passphrases (>16 characters) with high Kolmogorov complexity to render dictionary attacks mathematically infeasible.",
                "Adaptive Salting & KDFs: Store hashes using Argon2id, bcrypt, or PBKDF2 with high work factors to thwart GPU-accelerated cracking.",
                "Rate Limiting & Account Lockouts: Implement progressive exponential backoffs on authentication endpoints to stop automated wordlist spray attacks."
            ],
            containment: "Executed in an isolated VirtualBox Kali Linux instance accessed securely over Chrome Remote Desktop.",
            credit: "Cross-platform setup and security lab work by Andrew Van Ek. Cryptographic analysis authored with Google DeepMind Antigravity AI."
        },

        // ----------------- Category: Homelab, Cloud & Linux Fleet (11) -----------------
        {
            id: "antigravity-cli-vnc",
            title: "Antigravity CLI: Live AI Pair Programming in Alpine TigerVNC",
            category: "homelab",
            categoryLabel: "Autonomous AI & Homelab Ops",
            badgeClass: "badge-success",
            image: "images/gallery/antigravity-cli-alpine-vnc-pair-programming.png",
            thumb: "images/gallery/antigravity-cli-alpine-vnc-pair-programming.png",
            tags: ["Antigravity CLI", "Gemini 3.8 Flash", "TigerVNC", "Alpine Linux", "Pair Programming", "Terminal AI", "BOINC"],
            summary: "Active terminal session running Google DeepMind's Antigravity CLI (Gemini 3.8 Flash High) inside an Alpine Linux TigerVNC desktop, driving multi-task desktop customization and automated Git operations.",
            sandboxObservation: "Andrew engaged in an interactive pair programming session with Antigravity CLI directly inside LXTerminal on the stationary Alpine Linux NUC over TigerVNC (912x720). The prompt showcases real-time homelab problem-solving: diagnosing desktop wallpaper state, engineering Windows-like taskbar window hover previews, unpinning dock shortcuts, auditing GNOME Software update indicators, and generating structured maintenance documentation before pushing to GitHub. In the background, BOINC Manager computes Einstein@Home pulsar search work units and GNOME Software manages system packages.",
            technicalBreakdown: "Antigravity CLI leverages advanced agentic coding workflows powered by Gemini models with real-time streaming tokens and subagent orchestration. Operating directly within terminal environments on remote Linux nodes over <span class=\"tech-term\" data-term=\"tailscale\">Tailscale</span>, it enables conversational shell automation, configuration debugging, and Git repository reconciliation without leaving the developer console.",
            defensePlaybook: [
                "Agent Sandboxing: Restrict autonomous CLI agents to documented repository paths and non-destructive terminal command sets.",
                "Review Staged Diff Verification: Always audit staged HTML, CSS, and script diffs prior to executing automated git push commands.",
                "Process Headroom Monitoring: Monitor background compute daemons (like BOINC and Docker containers) during intensive LLM token generation sessions."
            ],
            containment: "Live developer terminal session hosted inside isolated TigerVNC container on Alpine NUC.",
            credit: "Agentic prompt engineering and screenshot captured by Andrew Van Ek. Technical workflow co-developed with Google DeepMind Antigravity AI."
        },
        {
            id: "alpine-nuc-vnc",
            title: "Alpine Linux NUC: Dual-Resolution TigerVNC Desktop & Conky Telemetry",
            category: "homelab",
            categoryLabel: "Homelab Fleet & Headless VNC",
            badgeClass: "badge-info",
            image: "images/gallery/alpine-nuc-vnc-tigervnc-desktop.png",
            thumb: "images/gallery/alpine-nuc-vnc-tigervnc-desktop.png",
            tags: ["Alpine Linux", "TigerVNC", "x11vnc", "Tailscale", "Conky", "Homelab Fleet", "NUC", "LXTerminal"],
            summary: "Live TigerVNC session connected to the Alpine Linux NUC over Tailscale ([IP redacted]:5921), featuring dual-resolution remote desktop endpoints, LXTerminal, and a real-time Conky hardware telemetry desklet.",
            sandboxObservation: "Andrew established a low-latency remote desktop connection via TigerVNC to the stationary Alpine Linux NUC (nucWOL2-0--HDD) at [IP redacted]:5921 (912x720 mobile/tablet optimized viewport). The session highlights live system monitoring—CPU live graph across 4 cores (47% @ 1.84 GHz), RAM tachometer (1.87 / 3.75 GiB), thermal gauges (CPU 118.4°F, Disk 89.6°F)—and an active LXTerminal session reviewing modern developer tools, while documenting dual Tailscale VNC display listeners (:5921 at 912x720 and :5922 at 1600x1264).",
            technicalBreakdown: "Headless X11 environments on Alpine Linux leverage lightweight display servers paired with x11vnc daemons bound strictly to the <span class=\"tech-term\" data-term=\"tailscale\">Tailscale</span> WireGuard virtual interface ([IP redacted]). Running parallel listeners with fixed virtual viewports enables adaptive client scaling: high-resolution multi-monitor desktop sessions over port 5922 and lightweight mobile/low-bandwidth sessions over port 5921 without desktop resync stalls.",
            defensePlaybook: [
                "Tailnet-Bound Display Listeners: Bind VNC daemons exclusively to internal Tailscale IP addresses (100.x.y.z) to prevent unauthenticated RFB scanning on public network interfaces.",
                "Encrypted Transport Tunneling: Utilize WireGuard peer-to-peer encryption for VNC traffic rather than transmitting unencrypted RFB protocol packets across LAN/WAN perimeters.",
                "Thermal & Resource Limits: Monitor core temperatures and disk thermal metrics continuously via Conky or Prometheus exporters to protect stationary low-power NUC hardware under persistent compute loads."
            ],
            containment: "Private homelab server running headless X11 with x11vnc restricted exclusively to Tailscale mesh interfaces.",
            credit: "Remote desktop architecture, dual-resolution VNC daemon engineering, and Conky HUD design by Andrew Van Ek. Documentation compiled with Google DeepMind Antigravity AI."
        },
        {
            id: "glm4-web-chat",
            title: "GLM-4-9B Private Tailscale Web Chat Interface",
            category: "homelab",
            categoryLabel: "Private LLM & Tailscale Streaming",
            badgeClass: "badge-success",
            image: "images/gallery/glm4-tailscale-web-chat-interface.png",
            thumb: "images/gallery/glm4-tailscale-web-chat-interface.png",
            tags: ["GLM-4", "LM Studio", "Tailscale", "Local AI", "Web Chat", "Private Mesh", "Streaming SSE"],
            summary: "Dedicated zero-dependency streaming web interface for GLM-4-9B-Chat hosted on an 8-vCPU homelab Linux VM, accessed privately over Tailscale ([IP redacted]:3000).",
            sandboxObservation: "Andrew deployed a custom, zero-dependency streaming web chat client connected to GLM-4-9B-Chat running headlessly via LM Studio on an 8-vCPU Linux VM over Tailscale ([IP redacted]:3000). The active session demonstrates real-time streaming token generation for academic coursework inquiries regarding project management resource requirements, backed by an instant clear-chat action and active model selection.",
            technicalBreakdown: "The architecture combines a headless LM Studio API daemon managed by a systemd supervisor unit with a custom lightweight Python/HTML streaming frontend. Model weights (GLM-4-9B Q4_K_M GGUF, 6.25 GB) are pre-allocated directly into RAM at boot to eliminate cold-start latencies. Requests stream via Server-Sent Events (SSE) over an encrypted wireguard <span class=\"tech-term\" data-term=\"tailscale\">Tailscale</span> mesh without public internet port exposure.",
            defensePlaybook: [
                "Encrypted Mesh Transport: Restrict proprietary model endpoints to private WireGuard Tailscale interfaces (100.x.y.z) rather than public IP bindings.",
                "RAM Allocation Pre-Checks: Ensure systemd supervisor units verify memory availability before pre-loading multi-gigabyte GGUF model weights.",
                "Disk Partition Quotas: Implement automated cleanup routines to purge partial download artifacts (.part) that can silently exhaust root disk storage."
            ],
            containment: "Private VM inference node supervised by systemd, completely isolated behind Tailscale network ACLs with zero public internet routing.",
            credit: "Headless LLM inference pipeline, web streaming UI, and screenshot captured by Andrew Van Ek. Service supervision and documentation engineered with Google DeepMind Antigravity AI."
        },
        {
            id: "slax-dell-conky",
            title: "Custom Slax XFCE on Home Dell: USB Persistence & Real-Time Desklets",
            category: "homelab",
            categoryLabel: "Homelab Fleet & Live OS",
            badgeClass: "badge-info",
            image: "images/gallery/slax-dell-usb-persistence-conky.png",
            thumb: "images/gallery/slax-dell-usb-persistence-conky.png",
            tags: ["Slax Linux", "Dell Laptop", "USB Persistence", "Conky", "Tailscale", "Homebrew Maintenance"],
            summary: "Custom persistent Slax Linux installation running on the Home Dell laptop over USB 3.0, featuring Conky system monitors and autonomous Homebrew maintenance.",
            sandboxObservation: "Andrew engineered a custom live Slax XFCE deployment running entirely off a USB drive with encrypted persistence (14.0 GiB / 46.8 GiB utilized). Connected via TigerVNC, the desktop features a custom Conky telemetry HUD tracking CPU temp (+51°C), RAM (4.59 / 15.5 GiB), USB I/O throughput, Tailscale mesh IP ([IP redacted]), and background Homebrew updates.",
            technicalBreakdown: "Slax uses an AUFS / OverlayFS layered filesystem architecture to merge read-only compressed squashfs system modules with a writable persistence directory on USB storage. Andrew configured background maintenance scripts with download rate-limiting (16 KiB/s) to ensure package updates never saturate mobile or homelab bandwidth.",
            defensePlaybook: [
                "Persistence Partition Encryption: Encrypt LUKS storage on portable USB operating systems to protect credentials if physical media is misplaced.",
                "Mesh Network Segmentation: Enforce Tailscale ACL policies so portable endpoints only reach authorized internal homelab services."
            ],
            containment: "Ephemeral live OS with modular persistence overlay running on dedicated test hardware.",
            credit: "Operating system tailoring, Conky widget scripting, and system monitoring by Andrew Van Ek. Systems architecture documented with Google DeepMind Antigravity AI."
        },
        {
            id: "debian-mac-ai",
            title: "2011 Debian Intel Mac: AI Wallpaper Generation & Conky Telemetry",
            category: "homelab",
            categoryLabel: "Retro Mac Linux & Local AI",
            badgeClass: "badge-info",
            image: "images/gallery/debian-mac-ai-image-gen-conky.png",
            thumb: "images/gallery/debian-mac-ai-image-gen-conky.png",
            tags: ["2011 Mac", "Debian Linux", "Local AI", "Wallpaper Generator", "Conky", "TigerVNC"],
            summary: "Vintage 2011 Intel Mac repurposed with Debian Linux, running an autonomous multi-threaded Wallpaper Batch Generator GUI with live hardware telemetry.",
            sandboxObservation: "Andrew brought new life to his 2011 Intel Mac by installing Debian Linux and engineering an automated Python/Tkinter Wallpaper Batch Generator. Over TigerVNC, the Mac coordinates 30-image batch prompts while Conky monitors CPU temperature (84.4°F), RAM temperature (125.2°F), and 23.6 GiB memory utilization.",
            technicalBreakdown: "Demonstrates repurposing legacy x86_64 Mac hardware into a headless AI compute worker. By offloading image generation tasks to background queues with swap optimizations (leveraging up to 48 GB swap when needed), older hardware remains highly capable of autonomous creative workloads.",
            defensePlaybook: [
                "Hardware Thermal Guardrails: Implement temperature-triggered throttling scripts (lm-sensors) to prevent thermal degradation on aging laptop logic boards.",
                "Headless VNC Security: Bind VNC servers strictly to localhost (127.0.0.1) and tunnel display sessions exclusively over SSH or Tailscale."
            ],
            containment: "Headless Debian Linux workstation on private homelab Tailscale network.",
            credit: "Hardware revival, Debian configuration, and AI batch script engineering by Andrew Van Ek. Telemetry integration with Google DeepMind Antigravity AI."
        },
        {
            id: "mint-desklets-crypto",
            title: "Linux Mint on HP Laptop: Quad-Core Desklets & Monero Mining",
            category: "homelab",
            categoryLabel: "Linux Fleet & Distributed Compute",
            badgeClass: "badge-info",
            image: "images/gallery/linux-mint-desklets-monero-mining.png",
            thumb: "images/gallery/linux-mint-desklets-monero-mining.png",
            tags: ["Linux Mint", "HP Laptop", "Monero Mining", "Cinnamon Desklets", "Hardware Telemetry"],
            summary: "HP 15 laptop running Linux Mint Cinnamon, featuring custom circular CPU core gauges, live Monero mining telemetry, and local AI model runners.",
            sandboxObservation: "Andrew configured his HP 15 laptop as a distributed compute node on Linux Mint. The desktop displays custom Cinnamon desklets tracking 100% load across all 4 CPU cores, RAM allocation (11.20 / 16.40 GiB), and MoneroOcean mining pool shares (386.0 H/s) running alongside local Realistic Vision AI models.",
            technicalBreakdown: "Utilizes the RandomX proof-of-work algorithm optimized for consumer x86 CPUs. Andrew carefully tuned the thread allocation and Huge Pages settings to balance compute throughput without causing thermal runaway on laptop form factors.",
            defensePlaybook: [
                "Mining Pool Authentication: Secure pool payout addresses with hardware wallets and enforce TLS-encrypted Stratum connections.",
                "Thermal Management: Configure core affinity and power-limit throttles to preserve battery health on mobile laptops."
            ],
            containment: "Dedicated Linux Mint hardware node on private home network.",
            credit: "Linux Mint customization, desklet arrangement, and mining node administration by Andrew Van Ek. Hardware evaluation with Google DeepMind Antigravity AI."
        },
        {
            id: "folding-dashboard",
            title: "Folding@Home Multi-Machine Cluster: 151.7 Million PPD Telemetry",
            category: "homelab",
            categoryLabel: "Distributed Science & Compute Cluster",
            badgeClass: "badge-info",
            image: "images/gallery/folding-at-home-slax-multi-machine.png",
            thumb: "images/gallery/folding-at-home-slax-multi-machine.png",
            tags: ["Folding@Home", "Banano.cc", "Distributed Computing", "151M PPD", "Cluster Dashboard"],
            summary: "Unified Folding@home Web Client dashboard orchestrating 151,764,241 Points Per Day (PPD) across cloud and physical nodes for biomedical research.",
            sandboxObservation: "Andrew's distributed scientific compute cluster in action. Monitored from Slax Linux, the dashboard tracks parallel work units running across physical and cloud nodes: slax (2 CPUs), EC2AMAZ high-performance cloud compute (151.6M PPD), fah-cpu-8 (8 CPUs), and fah-linux.",
            technicalBreakdown: "Folding@home distributes molecular dynamics simulations of protein folding to help researchers develop treatments for cancer and Alzheimer's disease. Andrew orchestrated multiple heterogenous nodes into the Banano.cc folding team, contributing millions of compute points to medical research.",
            defensePlaybook: [
                "Zero-Privilege Daemon Execution: Run scientific compute daemons under isolated non-root system users (fahclient).",
                "Egress Traffic Filtering: Restrict folding node outbound network connections strictly to verified Stanford/Folding@home assignment servers."
            ],
            containment: "Distributed compute cluster operating across isolated cloud instances and homelab hardware.",
            credit: "Cluster architecture, node deployment, and team configuration engineered by Andrew Van Ek. Summary reviewed with Google DeepMind Antigravity AI."
        },
        {
            id: "gcp-folding-xeon",
            title: "Google Cloud 8-vCPU Xeon VM: Parallel Folding & Stable-Diffusion.cpp",
            category: "homelab",
            categoryLabel: "Cloud Infrastructure & Compute",
            badgeClass: "badge-info",
            image: "images/gallery/gcp-folding-vm-stablediffusion-xeon.png",
            thumb: "images/gallery/gcp-folding-vm-stablediffusion-xeon.png",
            tags: ["Google Cloud", "Intel Xeon", "Stable-Diffusion.cpp", "TigerVNC", "Linuxbrew", "Folding"],
            summary: "Google Cloud Compute Engine 8-vCPU Intel Xeon instance running parallel workloads: Folding@home client, stable-diffusion.cpp WebUI, and Linuxbrew package management.",
            sandboxObservation: "Andrew architected an 8-vCPU Intel Xeon instance on Google Cloud (fah-cpu-8) as an elastic compute laboratory. Connected via TigerVNC, the desktop manages parallel threads: compiling local image prompts through stable-diffusion.cpp WebUI, managing system packages via Linuxbrew, and crunching research units.",
            technicalBreakdown: "Demonstrates running quantized CPU-optimized neural network inference using stable-diffusion.cpp. By utilizing AVX-512 vector extensions on Intel Xeon processors, the VM generates high-quality images without requiring expensive dedicated GPU allocations.",
            defensePlaybook: [
                "IAM Principle of Least Privilege: Enforce strict Google Cloud Service Account roles with zero access to production project resources.",
                "Automated Cloud Shutdowns: Deploy Cloud Functions to automatically stop high-vCPU instances when idle to eliminate unexpected billing."
            ],
            containment: "Isolated Google Cloud Virtual Private Cloud (VPC) with firewall rules permitting ingress strictly from authorized VPN IPs.",
            credit: "Cloud VM deployment, desktop environment tailoring, and workflow optimization by Andrew Van Ek. Cloud security audit with Google DeepMind Antigravity AI."
        },
        {
            id: "azure-vm-telemetry",
            title: "Azure Cloud VM: stable-diffusion.cpp Memory-Mapped Weights & Network Telemetry",
            category: "homelab",
            categoryLabel: "Cloud Virtualization & AI",
            badgeClass: "badge-info",
            image: "images/gallery/azure-vm-stablediffusion-telemetry.png",
            thumb: "images/gallery/azure-vm-stablediffusion-telemetry.png",
            tags: ["Microsoft Azure", "Stable-Diffusion.cpp", "Memory Mapping", "Network Telemetry", "TigerVNC"],
            summary: "Microsoft Azure cloud Linux VM running stable-diffusion.cpp with memory-mapped weights (1268 MB), displaying real-time 2.29 MB/s network throughput.",
            sandboxObservation: "Andrew deployed an Azure cloud instance running stable-diffusion.cpp WebUI over TigerVNC. The terminal showcases instant model loading via memory-mapped files (mmap taking 0.00s) paired with live network telemetry graphs capturing real-time asset streaming.",
            technicalBreakdown: "Memory-mapping (mmap) allows the operating system kernel to map neural network weights directly from disk into virtual address space, bypassing user-space buffer copies and drastically accelerating cold-start inference times on resource-constrained cloud VMs.",
            defensePlaybook: [
                "Network Security Groups (NSG): Restrict Azure inbound ports (VNC port 5902, WebUI 1234) exclusively to authenticated Tailscale/VPN IPs.",
                "Ephemeral OS Disks: Use Azure Ephemeral OS disks for stateless compute workers to improve I/O speed and eliminate disk persistence costs."
            ],
            containment: "Sandboxed Microsoft Azure cloud virtual machine with dedicated NSG rules.",
            credit: "Cloud instance configuration and AI runtime testing by Andrew Van Ek. Systems evaluation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "dell-xp-troubleshooting",
            title: "Physical Dell Latitude XP Laptop: SMB Share Network Troubleshooting",
            category: "homelab",
            categoryLabel: "Physical Hardware & Retro Networking",
            badgeClass: "badge-warning",
            image: "images/gallery/dell-windows-xp-smb-troubleshooting.jpg",
            thumb: "images/gallery/dell-windows-xp-smb-troubleshooting.jpg",
            tags: ["Windows XP", "Dell Latitude", "SMB Troubleshooting", "Vintage Hardware", "Local Networking"],
            summary: "Hands-on hardware troubleshooting on the physical Dell Latitude laptop running Windows XP, debugging authentication and SMB share permissions.",
            sandboxObservation: "A real-world photo from Andrew's retro computing workbench: diagnosing SMB share connectivity on the physical Dell Latitude laptop running Windows XP. When attempting to connect to the network share (\\\\nuc-lan-alt\\onefive), Windows Explorer prompted for credentials and returned an access permission error, sparking a deep-dive into legacy NTLMv1 vs SMB2/3 authentication protocols.",
            technicalBreakdown: "Modern Samba and Windows servers disable legacy SMBv1 and NTLMv1 by default due to severe security vulnerabilities. Bridging a 2001-era Windows XP machine to a modern storage array requires configuring dedicated, isolated Samba shares with 'server min protocol = NT1' and explicit legacy user mappings, strictly isolated from production LAN traffic.",
            defensePlaybook: [
                "VLAN Segmentation for Retro Devices: Never connect legacy Windows XP hardware to unsegmented production networks; isolate legacy gear onto a quarantined VLAN.",
                "Read-Only Guest Shares: Expose only non-sensitive, read-only network shares to obsolete operating systems lacking modern cryptographic protocols."
            ],
            containment: "Physical vintage laptop operating on a separate network segment.",
            credit: "Hands-on hardware troubleshooting and photography by Andrew Van Ek. SMB protocol analysis with Google DeepMind Antigravity AI."
        },
        {
            id: "alpine-samba-restart",
            title: "Alpine Linux NUC: Samba Network Share Recovery via Tailscale",
            category: "homelab",
            categoryLabel: "Homelab Administration & CLI",
            badgeClass: "badge-info",
            image: "images/gallery/alpine-samba-tailscale-network-restart.png",
            thumb: "images/gallery/alpine-samba-tailscale-network-restart.png",
            tags: ["Alpine Linux", "Samba", "Tailscale", "OpenRC", "UNC Paths", "Network Drives"],
            summary: "Terminal session restarting crashed Samba services (rc-service samba restart) on Alpine Linux and mapping UNC network drives (\\\\[IP redacted]\\G) across Tailscale.",
            sandboxObservation: "Andrew diagnosed and resolved a Samba network share interruption on his 24/7 Alpine Linux NUC. Using OpenRC service commands (rc-service samba restart), the daemon was restored, and UNC paths (\\\\[IP redacted]\\G and WORKFORMAT1) were mapped persistently into Windows File Explorer over encrypted Tailscale.",
            technicalBreakdown: "Alpine Linux utilizes <span class=\"tech-term\" data-term=\"openrc\">OpenRC</span> as its init system. When Samba daemons halt due to locked file handles or interface restarts, restarting the 'samba' meta-service cleanly bounces both smbd (file sharing) and nmbd (NetBIOS name service), re-establishing SMB3 sessions over the <span class=\"tech-term\" data-term=\"tailscale\">Tailscale</span> VPN interface.",
            defensePlaybook: [
                "Service Watchdogs: Deploy OpenRC cron watchdogs to automatically monitor smbd process health and restart halted services.",
                "Encrypted Mesh Routing: Restrict SMB network shares exclusively to Tailscale virtual IPs (100.x.y.z), ensuring all traffic is encrypted end-to-end with WireGuard."
            ],
            containment: "Configured on the self-hosted Alpine Linux server over authenticated Tailscale.",
            credit: "Homelab administration and recovery executed by Andrew Van Ek. Documentation formatted with Google DeepMind Antigravity AI."
        },

        // ----------------- Category: Creative Lab & Everyday Automation (4) -----------------
        {
            id: "super-smash-audio",
            title: "Super Smash Bros Brawl OST: Precision Waveform Trimming & Audio Re-Merge",
            category: "media",
            categoryLabel: "Creative Lab & Audio Engineering",
            badgeClass: "badge-info",
            image: "images/gallery/super-smash-bros-audio-trimming.png",
            thumb: "images/gallery/super-smash-bros-audio-trimming.png",
            tags: ["Audio Engineering", "Super Smash Bros", "Waveform Trimming", "MP3 Editing", "Soundtrack"],
            summary: "Surgical audio editing on Super Smash Bros Brawl OST, trimming unwanted dead air and looping segments before clean re-merging.",
            sandboxObservation: "Andrew engineered a custom soundtrack cut of the Super Smash Bros Brawl OST using web-based spectral editing. By visualizing exact millisecond cue markers (04:04:48.5 to 04:13:19.6), dead air and extraneous intro loops were cleanly excised before export.",
            technicalBreakdown: "Digital audio editing at zero-crossing points prevents acoustic popping and phase distortion during track splicing. Proper boundary trimming preserves bit-rate transparency while standardizing playlist playback.",
            defensePlaybook: [
                "Local-First Audio Processing: Utilize local or trusted audio tools to avoid uploading proprietary or high-bitrate masters to unverified cloud converters.",
                "Non-Destructive Editing: Always preserve original audio source masters with append-only version control."
            ],
            containment: "Processed safely within isolated browser sandboxes.",
            credit: "Audio editing and arrangement crafted by Andrew Van Ek. Summary notes with Google DeepMind Antigravity AI."
        },
        {
            id: "ace-step-apps",
            title: "Local AI Suite: ACE-Step 1.5 Music & Diffusers Image Generator Shortcuts",
            category: "media",
            categoryLabel: "Local AI & Workflow Automation",
            badgeClass: "badge-info",
            image: "images/gallery/ace-step-and-diffusers-desktop-apps.png",
            thumb: "images/gallery/ace-step-and-diffusers-desktop-apps.png",
            tags: ["ACE-Step 1.5", "Stable Diffusion", "PyTorch CUDA", "Desktop Shortcuts", "uv Python"],
            summary: "Architecture and desktop launch shortcuts for locally hosted AI creation tools: ACE-Step 1.5 Music Generator and PyTorch Diffusers Image Generator.",
            sandboxObservation: "Andrew configured a local generative AI suite on his Windows RTX workstation, deploying dual web interfaces: ACE-Step 1.5 Music Generator (port 7860) and a PyTorch Diffusers Image Generator (port 7861 with SD-Turbo & SD 1.5). Created one-click desktop shortcuts that boot the optimized uv Python environments and automatically open the Gradio browser interfaces.",
            technicalBreakdown: "Leverages the ultra-fast 'uv' Python package manager and PyTorch CUDA 12.8 acceleration. By packaging startup scripts into double-clickable desktop shortcuts (.lnk), local AI generation runs on-demand without keeping heavy model weights permanently locked in VRAM.",
            defensePlaybook: [
                "Local Model Verification: Compute SHA-256 hashes of Hugging Face model weights to prevent malicious Pickle deserialization attacks.",
                "Localhost Binding: Restrict local Gradio web servers strictly to 127.0.0.1 to avoid exposing inference APIs to the local network."
            ],
            containment: "Executed locally on dedicated workstation GPU hardware with zero cloud telemetry.",
            credit: "AI environment setup, batch scripts, and shortcut automation built by Andrew Van Ek. Technical documentation with Google DeepMind Antigravity AI."
        },
        {
            id: "wallpaper-fix",
            title: "macOS Live Wallpaper Process Fix: Activity Monitor Diagnostics",
            category: "media",
            categoryLabel: "macOS Diagnostics & Optimization",
            badgeClass: "badge-info",
            image: "images/gallery/macos-live-wallpaper-process-fix.png",
            thumb: "images/gallery/macos-live-wallpaper-process-fix.png",
            tags: ["macOS Sequoia", "Activity Monitor", "WallpaperSequoiaExtension", "Memory Diagnostics"],
            summary: "Process inspection and memory diagnostics in macOS Activity Monitor isolating WallpaperSequoiaExtension memory footprint.",
            sandboxObservation: "Andrew diagnosed background memory consumption on macOS Sequoia, using Activity Monitor to isolate the WallpaperSequoiaExtension (137.5 MB across 14 threads) and the parent Wallpaper daemon (11.9 MB across 4 threads) to optimize battery life and system responsiveness.",
            technicalBreakdown: "macOS Sequoia delegates dynamic desktop aerials to decoupled XPC extension services. When wallpaper loops fail to sleep properly during full-screen apps, restarting the extension process frees retained memory frames without requiring a full system reboot.",
            defensePlaybook: [
                "Process Triage: Use targeted pkill commands (pkill WallpaperSequoiaExtension) to refresh hung GUI extensions cleanly without terminating user sessions.",
                "Activity Monitor Audits: Routinely audit Activity Monitor memory pressure to detect background memory leaks before swap thrashing occurs."
            ],
            containment: "Standard macOS system diagnostics within userland permissions.",
            credit: "Diagnostic investigation and screenshot by Andrew Van Ek. Technical summary compiled with Google DeepMind Antigravity AI."
        },
        {
            id: "autocad-support",
            title: "Autodesk AutoCAD Licensing: Support Escalation & Expiration Mismatch",
            category: "media",
            categoryLabel: "Enterprise Licensing & IT Support",
            badgeClass: "badge-info",
            image: "images/gallery/autocad-license-expiration-mismatch.png",
            thumb: "images/gallery/autocad-license-expiration-mismatch.png",
            tags: ["AutoCAD", "Autodesk Support", "License Mismatch", "IT Administration", "Vendor Escalation"],
            summary: "Documenting vendor support escalation: resolving an AutoCAD for Mac subscription expiration modal that contradicted an active license expiring Feb 2027.",
            sandboxObservation: "Andrew encountered a classic enterprise licensing mismatch: AutoCAD for Mac blocked application access with a modal stating 'Your subscription has expired', while the Autodesk Account management portal verified an active educational subscription valid through February 25, 2027. Andrew documented the discrepancy and worked through vendor support channels to reconcile token validation.",
            technicalBreakdown: "Enterprise CAD software validates licensing tokens via periodic background OAuth handshakes with Autodesk Cloud. When cached local token stores (AdskLicensing) desynchronize from cloud subscription databases, local clients report false expiration states until credentials are refreshed or re-authenticated.",
            defensePlaybook: [
                "Vendor Support Documentation: Maintain screenshot proof of valid portal entitlements when escalating licensing defects to enterprise vendors.",
                "Token Cache Reset: Clear corrupt local license state (deleting cached LGS.data and AdskLicensingService tokens) to force a clean server-side handshake."
            ],
            containment: "Administered within official Autodesk enterprise and university subscription portals.",
            credit: "Issue identification, vendor coordination, and capture by Andrew Van Ek. Case study notes with Google DeepMind Antigravity AI."
        },
        {
            id: "phone-link-setup",
            title: "Microsoft Phone Link: Cross-Device Windows 11 & Android Mobile Pairing",
            category: "media",
            categoryLabel: "Desktop & Mobile Integration",
            badgeClass: "badge-info",
            image: "images/gallery/phone-link-pairing-setup.png",
            thumb: "images/gallery/phone-link-pairing-setup-thumb.jpg",
            tags: ["Phone Link", "Windows 11", "Android Integration", "Cross-Device Sync", "Bluetooth BLE"],
            summary: "Pairing and verifying Microsoft Phone Link on Windows 11 to synchronize mobile notifications, SMS, and calls with the workstation.",
            sandboxObservation: "Windows Phone Link completion dialog announcing 'You're all set - Your mobile device is now ready to use with this PC' running on the primary workstation desktop alongside active homelab, Duino-Coin, and email windows.",
            technicalBreakdown: "Microsoft <span class=\"tech-term\" data-term=\"phone-link\">Phone Link</span> establishes an encrypted peer connection combining local Bluetooth Low Energy (BLE) proximity handshakes with Wi-Fi local network sockets, bridging mobile telephony, SMS, and clipboard data seamlessly without third-party cloud brokers.",
            defensePlaybook: [
                "Local Transport Isolation: Verify cross-device sync communicates directly across local subnets rather than relaying plaintext data through external cloud servers.",
                "Device Unlinking Audits: Periodically review connected devices in Windows Settings to revoke access for decommissioned hardware."
            ],
            containment: "Encrypted local Bluetooth and Wi-Fi transport on secure personal workstation.",
            credit: "Cross-device workstation configuration and capture by Andrew Van Ek. Technical summary compiled with Google DeepMind Antigravity AI."
        },
        {
            id: "repair-11-hp-motherboard-battery-check",
            title: "HP Laptop: Motherboard Assembly & Internal Battery Reconnection",
            category: "hardware",
            categoryLabel: "HP Cooling Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/repairs/11-hp-motherboard-battery-check.jpg",
            thumb: "images/gallery/repairs/11-hp-motherboard-battery-check-thumb.jpg",
            tags: ["HP laptop", "Hardware Repair", "Battery Check", "Assembly", "Completed"],
            summary: "Inspecting motherboard seating, cooling pipe alignment, and battery reconnection on the HP laptop following PTM7950 application.",
            sandboxObservation: "Overhead view of the opened HP laptop showing the cleaned cooling assembly, fan header, motherboard circuitry, and battery connector securely seated in place prior to bottom cover reinstallation.",
            technicalBreakdown: "Physical inspection of internal ribbon cables, antenna leads, and battery connectors prevents pinch hazards and thermal throttling. Confirmed that the battery must be electrically connected to complete the power-on circuit on this specific HP motherboard revision.",
            defensePlaybook: [
                "Fastener Torque Management: Avoid overtightening heatsink retention screws to ensure even thermal pressure without cracking silicon dies.",
                "Boot Verification: Always verify basic POST and fan spin before fully driving case screws."
            ],
            containment: "Clean ESD-safe hardware workbench assembly.",
            credit: "Hardware repair, photography, and bench assembly by Andrew Van Ek. Documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "repair-12-macbook-chassis-battery-bay",
            title: "2011 MacBook Pro: Full Chassis & Battery Bay Overview",
            category: "hardware",
            categoryLabel: "MacBook Pro Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/repairs/12-macbook-chassis-battery-bay.jpg",
            thumb: "images/gallery/repairs/12-macbook-chassis-battery-bay-thumb.jpg",
            tags: ["2011 MacBook Pro", "Unibody Chassis", "Battery Bay", "Hardware Teardown"],
            summary: "Full internal architectural layout of the 2011 unibody MacBook Pro chassis, detailing the battery compartment, hard drive bracket, and optical bay.",
            sandboxObservation: "Comprehensive internal view of the aluminum unibody enclosure with the bottom panel removed, revealing the large multi-cell lithium-polymer battery pack, SATA drive bay, SuperDrive optical unit, and main logic board.",
            technicalBreakdown: "The 2011 unibody MacBook Pro architecture utilizes tri-wing security fasteners to secure the battery pack. Understanding the proximity of the battery interface to the sensitive logic board power rails is critical to preventing accidental electrical shorts during servicing.",
            defensePlaybook: [
                "Complete Power Isolation: Disconnect the battery terminal immediately upon opening unibody MacBooks before attempting any screw removal.",
                "Non-Conductive Tooling: Exclusively utilize plastic spudgers and insulated tools near exposed board power rails."
            ],
            containment: "Physical hardware teardown in isolated bench environment.",
            credit: "Hardware disassembly and photography by Andrew Van Ek. Documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "repair-13-macbook-stripped-screw-macro",
            title: "2011 MacBook Pro: Stripped Fastener & Retention Bracket Close-Up",
            category: "hardware",
            categoryLabel: "MacBook Pro Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/repairs/13-macbook-stripped-screw-macro.jpg",
            thumb: "images/gallery/repairs/13-macbook-stripped-screw-macro-thumb.jpg",
            tags: ["2011 MacBook Pro", "Stripped Screw", "Macro Forensics", "Hardware Servicing"],
            summary: "High-magnification macro capture detailing a stripped mounting fastener and the aluminum battery retention bracket.",
            sandboxObservation: "Extreme close-up showing the worn drive recess of a damaged mounting screw head securing the battery retention tab to the unibody chassis. The rounding of the fastener head illustrates the risk of incorrect driver sizing.",
            technicalBreakdown: "Consumer electronics utilize soft aluminum and zinc-plated alloy screws easily stripped by improper bit geometry (e.g. using standard Phillips #00 on Japanese Industrial Standard or proprietary tri-wing fasteners). Macro inspection confirms driver cam-out damage and informs extraction techniques (rubber-band friction extraction or micro-pliers).",
            defensePlaybook: [
                "Driver Bit Matching: Verify exact fastener head geometry (JIS vs. Phillips vs. Torx vs. Tri-point) under magnification before applying rotational torque.",
                "Cam-Out Prevention: Apply firm axial downward force to keep driver bits fully seated in shallow screw recesses."
            ],
            containment: "Physical fastener inspection on MacBook unibody chassis.",
            credit: "Macro photography and repair analysis by Andrew Van Ek. Documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "fishbeck-agent-troubleshooting",
            title: "IT Service Desk AI Agent: Multi-Turn Troubleshooting & Logic Recovery",
            category: "media",
            categoryLabel: "Enterprise IT & AI Workflow",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/agent-troubleshooting-fishbeck-internship.png",
            thumb: "images/gallery/approved2/agent-troubleshooting-fishbeck-internship-thumb.jpg",
            tags: ["Fishbeck", "Service Desk AI", "Prompt Engineering", "IT Automation"],
            summary: "Auditing and troubleshooting multi-turn conversational recovery logic in an enterprise IT service desk AI assistant during my Fishbeck internship.",
            sandboxObservation: "AI agent troubleshooting console displaying 'First cycle 1 4 Miss #3 I\\'m still having trouble determining how to help. Let\\'s start over and try a different approach. Reset and restart.' Andrew evaluated prompt constraints and failure-recovery branches to prevent loop traps.",
            technicalBreakdown: "Conversational state machines in enterprise customer service must maintain deterministic failure fallbacks. Implementing an explicit reset cycle prevents hallucination escalation and ensures graceful handoff to human support tiers.",
            defensePlaybook: [
                                "Escalation Boundaries: Establish hard thresholds on consecutive conversational misunderstandings to trigger instant human agent routing.",
                                "State Clearing: Wipe intermediate context buffers on reset to avoid carrying corrupted entity states into new dialog sessions."
                ],
            containment: "Simulated in internal IT service desk sandbox environments.",
            credit: "Agent logic auditing and workflow analysis by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "sysinternals-suite-reference",
            title: "Microsoft Sysinternals Suite: Cross-Platform Systems Diagnostics Cheat Sheet",
            category: "media",
            categoryLabel: "Systems Administration & Diagnostics",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/sysinternals-reference-notes-macos.png",
            thumb: "images/gallery/approved2/sysinternals-reference-notes-macos-thumb.jpg",
            tags: ["Sysinternals", "Process Explorer", "Autoruns", "RAMMap", "Windows Troubleshooting"],
            summary: "Compiling a quick-reference guide covering Microsoft Sysinternals tools (Process Explorer, Autoruns, TCPView, Handle, RAMMap, Sysmon) for forensic investigation.",
            sandboxObservation: "Structured systems diagnostic guide categorizing core Sysinternals utilities for rapid incident response: Process Explorer, Process Monitor, Autoruns, TCPView, Handle, PsList/PsKill, RAMMap, Disk Usage, Sigcheck, and Sysmon.",
            technicalBreakdown: "Sysinternals leverages low-level Windows kernel drivers (such as PROCEXP152.SYS) to expose undocumented object handles, physical memory allocation pools, and thread call stacks inaccessible through standard Task Manager.",
            defensePlaybook: [
                                "Process Signature Verification: Utilize Sigcheck to verify Authenticode digital signatures across all running binaries and autostart entries.",
                                "Live Memory Inspection: Employ RAMMap to analyze memory leak exhaustion across page pools, kernel buffers, and standby lists."
                ],
            containment: "Reference documentation compiled across macOS and Windows management workstations.",
            credit: "Toolchain compilation and systems documentation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "azure-vm-setup-wizard",
            title: "Microsoft Azure Portal: ARM Virtual Machine Provisioning & Compute Sizing",
            category: "vms",
            categoryLabel: "Cloud Architecture & Virtualization",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/azure-vm-setup-wizard-cloud.png",
            thumb: "images/gallery/approved2/azure-vm-setup-wizard-cloud-thumb.jpg",
            tags: ["Microsoft Azure", "Cloud VM", "ARM Template", "Infrastructure as Code"],
            summary: "Configuring compute specifications, virtual network interfaces, and storage tiers within the Microsoft Azure Portal VM provisioning workflow.",
            sandboxObservation: "Azure management portal displaying the 'Create a virtual machine' ARM provisioning interface, configuring virtual networking, OS image selection, and inbound security rules for cloud computing experiments.",
            technicalBreakdown: "<span class=\"tech-term\" data-term=\"cloud-vm\">Azure</span> Resource Manager (ARM) coordinates hypervisor allocation across regional availability zones. Proper network security group (NSG) provisioning and ephemeral disk allocation prevents unexpected ingress exposure and controls operating costs.",
            defensePlaybook: [
                                "Just-In-Time Access: Restrict management ports (SSH/RDP) behind Azure Bastion or JIT access policies rather than exposing public IP listeners.",
                                "Storage Tier Selection: Match OS disk IOPs to workload demands (Standard SSD vs. Premium SSD) to avoid storage bottlenecks during boot."
                ],
            containment: "Provisioned in isolated Azure Cloud subscription boundaries.",
            credit: "Cloud infrastructure architecture and configuration by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "busybox-ether-wake-wol",
            title: "BusyBox Wake-on-LAN: Headless Remote Power Management via ether-wake",
            category: "homelab",
            categoryLabel: "Network Architecture & Power Management",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/busybox-ether-wake-wol-remote.png",
            thumb: "images/gallery/approved2/busybox-ether-wake-wol-remote-thumb.jpg",
            tags: ["Wake-on-LAN", "BusyBox", "ether-wake", "Alpine Linux", "Remote Power"],
            summary: "Deploying lightweight BusyBox ether-wake commands to broadcast Magic Packets across local subnets for remote workstation power management.",
            sandboxObservation: "Technical documentation snippet detailing headless Wake-on-LAN dispatch: 'Basic wake on LAN (same subnet, Ethernet): busybox ether-wake [MAC redacted]' for waking remote desktop towers across the homelab.",
            technicalBreakdown: "<span class=\"tech-term\" data-term=\"wake-on-lan\">Wake-on-LAN</span> broadcasts an Ethernet Layer 2 packet containing a 6-byte synchronization header (0xFFFFFFFFFFFF) followed by 16 repetitions of the target NIC's MAC address, triggering the network controller's standby power rail to assert a system power-on pulse.",
            defensePlaybook: [
                                "Subnet Broadcast Isolation: Restrict WoL packet dispatch to dedicated management VLANs to prevent unauthorized broadcast storms.",
                                "Password-Protected WoL: Enable SecureOn password bytes in BIOS/NIC settings where supported to guard against unauthorized wakeups."
                ],
            containment: "Executed from always-on Alpine Linux server across private Ethernet segments.",
            credit: "Power management architecture and documentation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "android-stay-awake-developer-options",
            title: "Android Developer Options: Screen Wake Lock & Continuous Charging Persistence",
            category: "homelab",
            categoryLabel: "Mobile Systems & OS Optimization",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/android-developer-options-stay-awake.png",
            thumb: "images/gallery/approved2/android-developer-options-stay-awake-thumb.jpg",
            tags: ["Android", "Developer Options", "Stay Awake", "Power Management", "Homelab Dashboard"],
            summary: "Configuring Android Developer Options 'Stay Awake' flags to keep mobile devices active indefinitely while charging for dedicated homelab telemetry display.",
            sandboxObservation: "Android Developer Options settings menu showing 'Stay awake: Screen will never sleep while charging' enabled, preventing sleep-mode lockouts during long-running dashboard and telemetry monitoring.",
            technicalBreakdown: "Enabling 'Stay Awake' overrides standard Android PowerManagerService timeout locks when USB or AC charging state (BATTERY_PLUGGED_AC/USB) is asserted. This eliminates lockscreen dimming without requiring background wakelock services.",
            defensePlaybook: [
                                "OLED Burn-in Mitigation: Pair stay-awake flags with dynamic pixel-shifting or dark-mode themes when repurposing OLED mobile devices as permanent monitors.",
                                "Security Pin Isolation: Restrict device physical access when disabling lockscreen timeouts in production spaces."
                ],
            containment: "Configured on dedicated Android homelab monitor hardware.",
            credit: "Mobile configuration and power architecture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "magisk-denylist-security-isolation",
            title: "Magisk Zygisk DenyList: Hiding Root & Enforcing App Sandbox Integrity",
            category: "homelab",
            categoryLabel: "Mobile Security & Root Architecture",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/magisk-denylist-root-isolation.png",
            thumb: "images/gallery/approved2/magisk-denylist-root-isolation-thumb.jpg",
            tags: ["Magisk", "Zygisk", "DenyList", "Root Hiding", "Android Security"],
            summary: "Configuring Magisk Zygisk DenyList rules to isolate root permissions and bypass SafetyNet/Play Integrity detection for Google Wallet and enterprise apps.",
            sandboxObservation: "Magisk configuration interface displaying the DenyList module targeting Google Wallet (com.google.android.apps.walletnfcrel), Technogym, and Zoom, isolating modified system paths from sensitive client runtimes.",
            technicalBreakdown: "Zygisk intercepts process forking directly within Android's Zygote daemon. DenyList enforces mount namespace unsharing, unmounting Magisk modules and su binaries prior to child process execution so that SafetyNet and hardware integrity attestation checks pass cleanly.",
            defensePlaybook: [
                                "Selective Root Isolation: Apply DenyList to banking and workplace communication applications to preserve biometric and NFC security integrity.",
                                "Play Integrity Attestation: Combine Zygisk with Shamiko or Play Integrity Fix modules to pass hardware-backed cryptographic checks."
                ],
            containment: "Administered on rooted Android testing device with sandboxed module isolation.",
            credit: "Mobile security configuration and root isolation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "linux-deploy-chroot-path-fix",
            title: "Termux & Linux Deploy: Resolving App Data Binary Paths in Android Chroot",
            category: "homelab",
            categoryLabel: "Mobile Linux & Chroot Environments",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/termux-linux-deploy-chroot-fix.png",
            thumb: "images/gallery/approved2/termux-linux-deploy-chroot-fix-thumb.jpg",
            tags: ["Linux Deploy", "Termux", "chroot", "Android Modding", "Path Resolution"],
            summary: "Fixing invocation disconnects between Termux and Linux Deploy by binding execution paths directly to the app data shell script.",
            sandboxObservation: "Technical troubleshooting guide resolving 'linuxdeploy shell' command failures: 'You need to point Termux to the actual script inside the Linux Deploy app data', providing path normalization across Android internal storage.",
            technicalBreakdown: "Modern Android security architectures isolate application sandboxes under /data/user/0/ru.meefik.linuxdeploy/. Invoking <span class=\"tech-term\" data-term=\"chroot\">chroot</span> helper binaries from external shell environments requires explicit absolute path references and proper <span class=\"tech-term\" data-term=\"selinux\">SELinux</span> context execution.",
            defensePlaybook: [
                                "Path Hardening: Store administrative scripts in persistent application-accessible directories to survive package updates.",
                                "SELinux Permissive Sandboxing: Verify chroot mounts possess proper filesystem permissions before launching containerized daemons."
                ],
            containment: "Configured in local Android terminal testing environment.",
            credit: "Linux container diagnosis and scripting by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "powershell-aduc-rsat-install",
            title: "Windows PowerShell: Automating RSAT, ADUC & DNS Management Deployment",
            category: "media",
            categoryLabel: "Enterprise IT & Systems Automation",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/powershell-aduc-rsat-install.png",
            thumb: "images/gallery/approved2/powershell-aduc-rsat-install-thumb.jpg",
            tags: ["Active Directory", "ADUC", "RSAT", "PowerShell", "IT Administration"],
            summary: "Automating the installation of Remote Server Administration Tools (RSAT), Active Directory Users & Computers (ADUC), DNS, and Group Policy tools via PowerShell.",
            sandboxObservation: "PowerShell command documentation for rapid enterprise workstation provisioning: 'Install the stuff IT folks usually want - If you want ADUC plus Group Policy Management and DNS tools', showcasing DISM / Add-WindowsCapability automation.",
            technicalBreakdown: "Deploying 'Rsat.ActiveDirectory.DS-LDS.Tools' and 'Rsat.GroupPolicy.Management.Tools' via Windows Capability cmdlets enables remote <span class=\"tech-term\" data-term=\"active-directory\">Active Directory</span> domain controller management directly from client workstations without requiring <span class=\"tech-term\" data-term=\"rdp\">RDP</span> sessions.",
            defensePlaybook: [
                                "Automated Workstation Staging: Package RSAT provisioning into reusable PowerShell deployment scripts for standard IT onboarding.",
                                "Principle of Least Privilege: Run RSAT consoles under dedicated tiered administrative credentials rather than standard daily user accounts."
                ],
            containment: "Administered across corporate and homelab Active Directory domain environments.",
            credit: "IT administration automation and documentation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "odata-filter-query-syntax",
            title: "Enterprise Automation: OData Query Syntax & Comparison Operators",
            category: "media",
            categoryLabel: "Enterprise IT & API Automation",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/odata-filter-query-syntax-guide.png",
            thumb: "images/gallery/approved2/odata-filter-query-syntax-guide-thumb.jpg",
            tags: ["OData", "API Integration", "Power Automate", "Filter Queries", "REST APIs"],
            summary: "Analyzing OData comparison operator conventions (gt, ge, lt, le, eq, ne) for filtering enterprise service desk tickets and database queries.",
            sandboxObservation: "Technical reference table detailing OData query operators: 'It would actually be gt (for greater than)! OData operators always use standard two-letter abbreviations: Symbol OData Operator ge lt eq ne'.",
            technicalBreakdown: "The Open Data Protocol (<span class=\"tech-term\" data-term=\"odata\">OData</span>) standardizes URL query parameters ($filter, $select, $expand). Utilizing proper two-letter operator abbreviations prevents malformed URI errors in Microsoft Graph, SharePoint, and Power Automate integrations.",
            defensePlaybook: [
                                "Server-Side Filtering: Always enforce $filter constraints on server queries rather than fetching complete datasets into client memory.",
                                "Sanitized Query Building: Parameterize dynamic filter variables to prevent OData query injection and unauthorized data enumeration."
                ],
            containment: "Reference material verified against enterprise REST API specifications.",
            credit: "API documentation and query optimization by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "procurement-bidding-policy-audit",
            title: "Academic IT Governance: Public Procurement & Competitive Bidding Analysis",
            category: "media",
            categoryLabel: "Academic Coursework & IT Governance",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/procurement-bidding-policy-review.png",
            thumb: "images/gallery/approved2/procurement-bidding-policy-review-thumb.jpg",
            tags: ["IT Governance", "Procurement", "Competitive Bidding", "CIS 450", "Public Policy"],
            summary: "Reviewing institutional procurement regulations, trade journal advertising policies, and competitive bidding workflows for university systems architecture.",
            sandboxObservation: "Coursework analysis document outlining competitive bidding requirements: 'These preliminary services are needed governing policies and process to solicit bids newspapers, trade journals...' detailing legal and institutional IT compliance.",
            technicalBreakdown: "Enterprise IT acquisitions exceeding statutory thresholds require formal Request for Proposal (RFP) publication and sealed bidding processes to comply with public procurement guidelines and prevent vendor lock-in.",
            defensePlaybook: [
                                "Vendor Neutral Specifications: Draft RFP requirements around open protocols and standards rather than proprietary vendor features.",
                                "Audit Trail Compliance: Maintain immutable records of vendor bid submissions, scoring rubrics, and selection criteria."
                ],
            containment: "Academic coursework analysis compiled in macOS document suite.",
            credit: "IT policy research and analysis by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "docker-alpine-permission-hardening",
            title: "Alpine Linux Homelab: Docker Container Permissions & Host Security Boundary",
            category: "homelab",
            categoryLabel: "Container Security & Systems Hardening",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/docker-alpine-host-permission-hardening.png",
            thumb: "images/gallery/approved2/docker-alpine-host-permission-hardening-thumb.jpg",
            tags: ["Docker", "Alpine Linux", "Host Security", "Container Permissions", "Linux Administration"],
            summary: "Analyzing permission elevation boundaries between Docker containers and the underlying Alpine Linux host filesystem to enforce least privilege.",
            sandboxObservation: "AI technical advisory dialog discussing container security: 'Yes\u2014but it requires a change on the Alpine host or in the Docker container configuration. Giving permission in this chat won\\'t change the kernel/filesystem boundary'.",
            technicalBreakdown: "<span class=\"tech-term\" data-term=\"docker\">Docker</span> containers share the host Linux kernel. Modifying container permissions requires explicit daemon configuration (userns-remap, non-root user directives, volume mount permissions) on the host rather than user-space shell assumptions.",
            defensePlaybook: [
                                "Rootless Container Execution: Enforce non-root user execution inside container Dockerfiles to prevent root escalation to the host filesystem.",
                                "Read-Only Volume Mounts: Mount host configuration directories as read-only (:ro) to block container processes from mutating host configs."
                ],
            containment: "Administered on production Alpine Linux NUC server.",
            credit: "Container hardening and permission analysis by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-smb-share-definition-audit",
            title: "Windows Server SMB: Comparative Share Definition & Access Rule Forensics",
            category: "homelab",
            categoryLabel: "Network Storage & Access Control",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/windows-smb-share-definition-audit.png",
            thumb: "images/gallery/approved2/windows-smb-share-definition-audit-thumb.jpg",
            tags: ["SMB", "File Sharing", "Windows Server", "Access Control", "Share Permissions"],
            summary: "Conducting side-by-side comparative analysis of Windows SMB share definitions to diagnose cross-network file access failures.",
            sandboxObservation: "Technical troubleshooting conversation analyzing Windows share configurations: 'sounds good, oh my word it literally seems there\\'s no difference between them - Exactly\u2014that comparison shows the SMB share definitions are identical'.",
            technicalBreakdown: "Windows file sharing relies on a two-tier permission model: <span class=\"tech-term\" data-term=\"smb\">SMB</span> Share Permissions (configured via 'net share' or Server Manager) and NTFS Access Control Lists (ACLs). Two shares with identical SMB definitions will behave completely differently if the underlying NTFS ACLs lack read inheritance.",
            defensePlaybook: [
                                "Dual-Layer Permission Audits: Always verify both SMB Share Permissions and underlying NTFS security tabs when debugging access denied errors.",
                                "Inheritance Verification: Ensure subdirectories inherit permissions cleanly from the root volume using icacls."
                ],
            containment: "Investigated across Windows fixed storage and network endpoints.",
            credit: "SMB troubleshooting and permission auditing by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-admin-shares-xmrig-notes",
            title: "Windows Workstation: Admin Shares (C$), ONEFIVE Storage & XMRig Mining Telemetry",
            category: "homelab",
            categoryLabel: "Network Storage & Distributed Computing",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/windows-admin-shares-xmrig-miner-notes.png",
            thumb: "images/gallery/approved2/windows-admin-shares-xmrig-miner-notes-thumb.jpg",
            tags: ["Admin Shares", "C$", "XMRig", "Duino-Coin", "PowerShell", "Homelab"],
            summary: "Investigating default Windows administrative shares (C$, IPC$) and network storage mounts alongside active XMRig and Duino-Coin mining workloads.",
            sandboxObservation: "Multi-window workstation session displaying 'XMRig 6.26.0' CPU miner, Duino-Coin Python miner, PowerShell console inspecting 'ONEFIVE' storage shares, and administrative shortcut properties.",
            technicalBreakdown: "Windows automatically enables administrative shares (C$, ADMIN$) for domain management. Understanding how local firewall rules and LocalAccountTokenFilterPolicy impact remote access over <span class=\"tech-term\" data-term=\"smb\">SMB</span> is essential for secure cross-machine administration.",
            defensePlaybook: [
                                "Disable Default Administrative Shares: Set AutoShareWks to 0 in registry (HKLM\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters) on non-domain workstations.",
                                "Process Priority Isolation: Run background computational tasks (XMRig) at BelowNormal priority to ensure zero interference with storage I/O."
                ],
            containment: "Monitored on primary Windows workstation.",
            credit: "Storage administration and miner telemetry configuration by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "smb-removable-drive-isolation",
            title: "Windows Storage Forensics: Removable USB vs. Fixed Drive SMB Permissions",
            category: "homelab",
            categoryLabel: "Network Storage & Filesystem Architecture",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/smb-removable-drive-permission-isolation.png",
            thumb: "images/gallery/approved2/smb-removable-drive-permission-isolation-thumb.jpg",
            tags: ["SMB", "Removable Media", "USB Drive", "NTFS Permissions", "Windows Server"],
            summary: "Isolating why Windows SMB sharing fails on removable USB drives while succeeding on fixed NTFS partitions.",
            sandboxObservation: "Troubleshooting chat resolving storage access issues: 'If this works, the removable drive won\\'t need it. Ok cool - cause was the original removable drive permissions', confirming distinct OS treatment of external media.",
            technicalBreakdown: "Windows Server and client editions enforce security restrictions on removable drives (IOCTL_STORAGE_GET_HOTPLUG_INFO). Removable drives formatted as FAT32 lack NTFS security descriptors, preventing Windows LanmanServer from attaching authenticated security tokens to share endpoints.",
            defensePlaybook: [
                                "Fixed-Disk VHD Staging: Create a fixed-disk Virtual Hard Disk (.vhdx) on removable drives and mount as NTFS to bypass removable media SMB restrictions.",
                                "Dedicated NAS Provisioning: Host persistent network shares on native Linux ext4/ZFS fixed pools rather than ad-hoc USB drives."
                ],
            containment: "Diagnosed across Windows fixed and removable USB drive topologies.",
            credit: "Filesystem diagnostics and storage architecture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "smb-fat-vs-ntfs-comparison",
            title: "Filesystem Security Forensics: Removable FAT vs. Fixed NTFS Share Replication",
            category: "homelab",
            categoryLabel: "Filesystems & Storage Security",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/smb-fat-vs-ntfs-drive-comparison.png",
            thumb: "images/gallery/approved2/smb-fat-vs-ntfs-drive-comparison-thumb.jpg",
            tags: ["FAT32", "NTFS", "SMB Sharing", "Filesystem Forensics", "Troubleshooting"],
            summary: "Testing second removable FAT USB drive (G:) to conclusively prove that FAT filesystem architecture blocks authenticated SMB sharing.",
            sandboxObservation: "Diagnostic chat confirming experimental evidence: 'Yep\u2014this is now strong evidence. A second, completely different removable USB (G:, FAT) fails the same way, while the fixed C: test share succeeds cleanly'.",
            technicalBreakdown: "FAT32 filesystems maintain zero user SID mappings or security descriptors. When LanmanServer negotiates SMB2/3 authenticated sessions, it cannot evaluate user access tokens against filesystem objects, resulting in generic 'Access Denied' errors across client connections.",
            defensePlaybook: [
                                "Format Standardization: Standardize all shared storage volumes on modern NTFS or Linux filesystems that support POSIX / Windows ACLs.",
                                "Audit Trail Logging: Review Microsoft-Windows-SMBServer/Operational event logs (Event ID 1001) to identify access denial root causes."
                ],
            containment: "Tested across physical USB hardware and virtual disk controllers.",
            credit: "Filesystem forensic investigation and test verification by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "chrome-remote-desktop-miner-session",
            title: "Chrome Remote Desktop: Headless Workstation Administration & Miner Monitoring",
            category: "homelab",
            categoryLabel: "Remote Management & Telemetry",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/chrome-remote-desktop-headless-miner.png",
            thumb: "images/gallery/approved2/chrome-remote-desktop-headless-miner-thumb.jpg",
            tags: ["Chrome Remote Desktop", "Headless Management", "Duino-Coin", "Remote Access"],
            summary: "Administering a remote workstation session via Chrome Remote Desktop inside Safari on macOS, monitoring active Duino-Coin mining threads.",
            sandboxObservation: "macOS Safari browser accessing 'remotedesktop.google.com' session connected to 'FREEHPGAMER', monitoring active Duino-Coin Python mining console and system metrics.",
            technicalBreakdown: "Chrome <span class=\"tech-term\" data-term=\"rdp\">Remote Desktop</span> uses WebRTC with VP8/VP9 video encoding to establish low-latency, NAT-traversing remote desktop connections through Google STUN/TURN relays, enabling seamless headless machine administration across remote networks.",
            defensePlaybook: [
                                "Remote Access Segmentation: Limit remote desktop protocols to secure VPN/mesh connections (Tailscale) where possible to minimize third-party relay dependency.",
                                "Host Pin Authentication: Require long, complex PINs and multi-factor authentication on all registered Chrome Remote Desktop endpoints."
                ],
            containment: "Executed within sandboxed WebRTC browser stream on macOS.",
            credit: "Remote desktop management and telemetry monitoring by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "smb-authenticate-user-sharing-audit",
            title: "Windows Server LanmanServer: EnableAuthenticateUserSharing Configuration Audit",
            category: "homelab",
            categoryLabel: "Windows Server & SMB Hardening",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/smb-enable-authenticate-user-sharing-audit.png",
            thumb: "images/gallery/approved2/smb-enable-authenticate-user-sharing-audit-thumb.jpg",
            tags: ["SMB", "LanmanServer", "Registry Configuration", "Security Hardening"],
            summary: "Researching and validating Windows SMB server registry parameters (EnableAuthenticateUserSharing) to resolve multi-user network share authentication.",
            sandboxObservation: "Technical documentation search inspecting Microsoft Learn articles: 'Searched the web for site:learn.microsoft.com EnableAuthenticateUserSharing SMB server configuration We\\'ve exhausted the standard GUI options'.",
            technicalBreakdown: "LanmanServer registry parameters dictate how the Windows <span class=\"tech-term\" data-term=\"smb\">SMB</span> server negotiates guest vs. authenticated user contexts. Setting explicit server security parameters forces clients to present valid domain or local machine credentials before establishing null-session connections.",
            defensePlaybook: [
                                "Block Insecure Guest Logons: Enforce 'Turn on insecure guest logons = Disabled' in Group Policy to mitigate SMB relay and NTLM coercion attacks.",
                                "SMB Signing & Encryption: Require SMB signing (RequireSecuritySignature) across all LAN file transfers to prevent man-in-the-middle tampering."
                ],
            containment: "Audited against official Microsoft Learn documentation and Windows Server registry hives.",
            credit: "SMB server configuration research by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "ssh-terminal-alpine-xmrig-session",
            title: "macOS Terminal: Encrypted Ed25519 SSH Session to Alpine Server Running XMRig",
            category: "homelab",
            categoryLabel: "Linux Server Administration",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/ssh-terminal-alpine-xmrig-miner-session.png",
            thumb: "images/gallery/approved2/ssh-terminal-alpine-xmrig-miner-session-thumb.jpg",
            tags: ["SSH", "Ed25519", "Alpine Linux", "XMRig", "Tailscale", "Terminal"],
            summary: "Establishing an encrypted SSH session with Ed25519 key authentication from macOS Terminal to the Alpine Linux server ([IP redacted]) supervising XMRig compute.",
            sandboxObservation: "macOS Terminal window (202x47) executing 'ssh -i ~/.ssh/id_ed25519 avanek@[IP redacted]', monitoring active XMRig CPU miner with custom arguments '--donate-level 1 --print-time'.",
            technicalBreakdown: "Ed25519 uses elliptic-curve cryptography (Curve25519) providing 128-bit security with high signature generation speed. Connecting across <span class=\"tech-term\" data-term=\"tailscale\">Tailscale</span> encrypts all interactive terminal telemetry inside WireGuard tunnels without requiring open firewall ports on the public WAN.",
            defensePlaybook: [
                                "Passwordless SSH Enforcement: Disable PasswordAuthentication and ChallengeResponseAuthentication in /etc/ssh/sshd_config to enforce strict key-only access.",
                                "Dedicated Mining Supervision: Wrap long-running computational daemons in system OpenRC/systemd services to manage CPU thread affinity and automatic restart cycles."
                ],
            containment: "Encrypted SSH session executing across private Tailscale mesh network.",
            credit: "Server administration, key management, and compute supervision by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-xp-wmp-drm-license-error",
            title: "Windows XP Media Player: Digital Rights Management (DRM) License Acquisition Error",
            category: "security",
            categoryLabel: "Digital Rights Management & Software Forensics",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/windows-xp-wmp-drm-license-error.png",
            thumb: "images/gallery/approved2/windows-xp-wmp-drm-license-error-thumb.jpg",
            tags: ["Windows XP", "Windows Media Player", "DRM", "License Acquisition", "Software Forensics"],
            summary: "Documenting vintage Windows Media Player DRM license acquisition failure on Windows XP when attempting playback of protected WMA audio.",
            sandboxObservation: "Windows XP desktop displaying Windows Media Player error modal: 'A license is required to play the selected content. To obtain a license, you must visit content provider\\'s Web page...', showcasing early digital copyright enforcement mechanisms.",
            technicalBreakdown: "Windows Media DRM leverages encrypted content keys bound to individual machine hardware profiles (CPU ID, <span class=\"tech-term\" data-term=\"uefi-firmware\">BIOS</span> string, hard drive serial). When vintage DRM license servers are decommissioned, legacy protected media becomes permanently unplayable despite possessing original physical files.",
            defensePlaybook: [
                                "DRM-Free Preservation: Maintain master audio and video archives in open, non-DRM formats (FLAC, MP3, WAV) to guarantee long-term digital preservation.",
                                "Hardware Decoupling: Avoid proprietary container-locked licensing schemes that depend on permanent third-party server infrastructure."
                ],
            containment: "Observed in vintage Windows XP test environment.",
            credit: "DRM behavior documentation and capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "copilot-early-mobile-interaction",
            title: "Generative AI Evolution: Early Mobile Conversational Image Prompting",
            category: "media",
            categoryLabel: "Generative AI & Prompt Evolution",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/copilot-early-mobile-interaction.png",
            thumb: "images/gallery/approved2/copilot-early-mobile-interaction-thumb.jpg",
            tags: ["Microsoft Copilot", "Generative AI", "DALL-E", "Prompt Engineering", "Mobile AI"],
            summary: "Documenting early hands-on interactions with Microsoft Copilot on mobile, exploring generative multimodal image synthesis from conversational natural language prompts.",
            sandboxObservation: "Mobile interface showing early conversational exchange: 'draw a picture of a cup of coffee in front of a lake with a sunset - Copilot: I\\'ll try to create that...', illustrating the emergence of real-time mobile generative AI assistants.",
            technicalBreakdown: "Modern mobile generative AI gateways leverage cloud-based diffusion models (DALL-E 3) orchestrated through conversational LLM prompt expansion, converting concise user prompts into detailed descriptive latent-space generation briefs.",
            defensePlaybook: [
                                "Prompt Expansion Verification: Review model-expanded prompts to ensure generative additions align with user intent and avoid unintended style drift.",
                                "Local Model Comparison: Evaluate cloud generation against local PyTorch Diffusers pipelines to benchmark latency, privacy, and fidelity."
                ],
            containment: "Captured on mobile personal device.",
            credit: "Generative AI exploration and capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "excel-custom-number-formatting",
            title: "Microsoft Excel: Custom Cell Number Formatting & Visual Unit Suffixes",
            category: "media",
            categoryLabel: "Enterprise Tools & Spreadsheet Engineering",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/excel-custom-number-formatting-guide.png",
            thumb: "images/gallery/approved2/excel-custom-number-formatting-guide-thumb.jpg",
            tags: ["Microsoft Excel", "Number Formatting", "Spreadsheet Engineering", "Data Entry"],
            summary: "Mastering custom Excel number formats that display physical unit suffixes ('sq. ft.') visually while preserving raw numeric values for formulas.",
            sandboxObservation: "Technical Excel formatting reference demonstrating custom syntax: 'Type: 1 50 sq. ft. Excel will display: 150 sq. ft. Plain Text vs. Formatted Number', showing how to separate visual formatting from calculation data types.",
            technicalBreakdown: "Excel custom number formats (e.g. 0 \"sq. ft.\") alter the presentation layer without converting the cell value into a string. This preserves floating-point math, aggregation functions (SUM, AVERAGE), and chart compatibility.",
            defensePlaybook: [
                                "Preserve Data Types: Never manually type text units into calculation cells; use custom format strings to keep underlying data numeric.",
                                "Formula Resilience: Verify spreadsheet formulas reference raw numeric cells to prevent #VALUE! type mismatch exceptions."
                ],
            containment: "Compiled in enterprise productivity workspace.",
            credit: "Spreadsheet engineering and formatting documentation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "excel-color-palette-analyzer",
            title: "Data Visualization: AI-Assisted Spreadsheet Color Palette Optimization",
            category: "media",
            categoryLabel: "Data Analytics & Interface Design",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/excel-color-palette-analyzer-gemini.png",
            thumb: "images/gallery/approved2/excel-color-palette-analyzer-gemini-thumb.jpg",
            tags: ["Google Gemini", "Data Visualization", "Color Palettes", "Excel Analytics", "UI Design"],
            summary: "Collaborating with Google Gemini to optimize high-contrast color palettes for data analytics spreadsheets, balancing aesthetic variety with accessibility.",
            sandboxObservation: "Conversational AI dialog discussing color calibration: 'Ok sweet - and color adjustments that you recently changed work for everything they did previously PLUS these additional colors+adjustments?', validating palette expansion across complex data grids.",
            technicalBreakdown: "Effective data visualization requires perceptually uniform color palettes (such as Viridis or ColorBrewer) with distinct luminance steps to ensure legibility across diverse display hardware and for users with color vision deficiencies.",
            defensePlaybook: [
                                "WCAG Contrast Compliance: Verify visual cell highlights maintain at least 4.5:1 contrast ratios against background fills for text readability.",
                                "Semantic Color Encoding: Reserve alert colors (red, green, amber) strictly for status metrics rather than decorative category grouping."
                ],
            containment: "Designed in personal analytics workspace.",
            credit: "Visualization design and AI collaboration by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "gvsu-university-football-atmosphere",
            title: "Campus Life: Grand Valley State University Stadium Atmosphere",
            category: "media",
            categoryLabel: "Campus Life & University Community",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/gvsu-university-football-game-atmosphere.jpg",
            thumb: "images/gallery/approved2/gvsu-university-football-game-atmosphere-thumb.jpg",
            tags: ["GVSU", "Grand Valley State University", "Campus Life", "Athletics"],
            summary: "Capturing the vibrant game-day atmosphere at the Grand Valley State University football stadium during fall semester.",
            sandboxObservation: "Sunny afternoon panoramic capture of the packed GVSU football stadium, showcasing the lively university community, team spirit, and campus athletic tradition in Allendale, Michigan.",
            technicalBreakdown: "University athletic events unite thousands of students, faculty, and alumni, fostering strong community bonds and collaborative pride across academic disciplines.",
            defensePlaybook: [
                                "Community Engagement: Participate in campus community activities to maintain a well-rounded academic and professional life.",
                                "Work-Life Balance: Balance rigorous homelab engineering with active campus participation."
                ],
            containment: "Captured on mobile device at GVSU campus stadium.",
            credit: "Campus photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-xp-intel-graphics-driver",
            title: "Retro Hardware Diagnostics: Windows XP Intel 82845G Graphics Driver Analysis",
            category: "vms",
            categoryLabel: "Retro Computing & Hardware Diagnostics",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/windows-xp-intel-graphics-driver-properties.jpg",
            thumb: "images/gallery/approved2/windows-xp-intel-graphics-driver-properties-thumb.jpg",
            tags: ["Windows XP", "Intel 82845G", "Device Drivers", "Retro Hardware", "Graphics Diagnostics"],
            summary: "Inspecting legacy Intel 82845G graphics controller driver properties and hardware IDs on a vintage Windows XP installation.",
            sandboxObservation: "Windows XP desktop with Notepad documenting graphics driver properties: 'graphics Driver properties: Intel (R) 82845G/GL/GE/PE/GV Graphics controller...', verifying driver version and Direct3D acceleration status.",
            technicalBreakdown: "The Intel 82845G Extreme Graphics chipset relies on shared system RAM (Unified Memory Architecture) with fixed 200 MHz core clocks. Proper driver binding under Windows XP (ialmrnt5.inf) is necessary to enable 2D hardware blitting and early DirectX 8.1 API support.",
            defensePlaybook: [
                                "Legacy Driver Archive Integrity: Maintain verified offline copies of legacy INF and SYS driver packages before performing retro OS reinstalls.",
                                "Hardware ID Verification: Cross-reference PCI Vendor and Device IDs (VEN_8086&DEV_2562) to identify correct driver revisions when OEM recovery disks are lost."
                ],
            containment: "Investigated on physical vintage Windows XP hardware.",
            credit: "Hardware forensics and documentation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "pixel-9-adb-anydesk-permissions",
            title: "Android ADB Administration: Pixel 9 Package Auditing & AnyDesk Remote Permissions",
            category: "homelab",
            categoryLabel: "Mobile Administration & ADB Automation",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/pixel-9-adb-shell-anydesk-permissions.png",
            thumb: "images/gallery/approved2/pixel-9-adb-shell-anydesk-permissions-thumb.jpg",
            tags: ["Google Pixel 9", "ADB", "Android Debug Bridge", "AnyDesk", "Remote Support"],
            summary: "Utilizing Android Debug Bridge (ADB) on macOS to audit package permissions and configure AnyDesk unattended remote access on Google Pixel 9.",
            sandboxObservation: "Technical troubleshooting guide for Pixel 9 administration: 'To confirm on your Pixel 9: Connect via USB (with USB debugging enabled). In Terminal on your Mac: adb shell pm list packages | grep anydesk' to verify application privileges.",
            technicalBreakdown: "Android's Package Manager (pm) and AppOps services regulate accessibility and screen-recording permissions. Granting accessibility service bindings via ADB ('appops set ... PROJECT_MEDIA allow') enables remote viewing without repeated interactive user consent prompts on reboot.",
            defensePlaybook: [
                                "Revoke USB Debugging Post-Setup: Disable 'USB debugging' in Developer Options once configuration scripts finish to prevent unauthorized physical port exploitation.",
                                "Verify Authorized Host Keys: Inspect ~/.android/adbkey.pub fingerprints to ensure only trusted workstation keys are authorized for device control."
                ],
            containment: "Executed over secure USB connection between macOS and Pixel 9.",
            credit: "Mobile administration and ADB automation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "kali-linux-john-the-ripper",
            title: "CIS 458 Cybersecurity Lab: Kali Linux John the Ripper Password Hash Auditing",
            category: "security",
            categoryLabel: "Cybersecurity & Cryptographic Analysis",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/kali-linux-john-the-ripper-hash-cracking.png",
            thumb: "images/gallery/approved2/kali-linux-john-the-ripper-hash-cracking-thumb.jpg",
            tags: ["Kali Linux", "John the Ripper", "CIS 458", "Hash Cracking", "Cybersecurity", "VirtualBox"],
            summary: "Executing dictionary and rule-based password hash cracking attacks in a Kali Linux VirtualBox VM for CIS 458 university cybersecurity coursework.",
            sandboxObservation: "VirtualBox virtual machine running 'CIS 458 VM Section 1 - Kali [Running]', executing John the Ripper in an Xfce terminal window to audit and recover password hashes from shadow files using customized wordlists.",
            technicalBreakdown: "<span class=\"tech-term\" data-term=\"john-the-ripper\">John the Ripper</span> autodetects cryptographic hash formats (SHA-512 crypt, MD5, NTLM). Running mutation rules against wordlists (such as rockyou.txt) benchmarks how password entropy and salted key-derivation functions (bcrypt/Argon2) defend against brute-force recovery.",
            defensePlaybook: [
                                "Enforce High-Cost Hashing: Mandate modern memory-hard password hashing algorithms (Argon2id, PBKDF2 with high iterations) rather than raw MD5/SHA-256.",
                                "Audit Enterprise Password Quality: Routinely conduct offline hash audits against Active Directory NTDS.dit snapshots to identify weak or compromised employee passwords."
                ],
            containment: "Conducted within an isolated, host-only VirtualBox academic lab environment.",
            credit: "Cybersecurity lab execution and analysis by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "intel-nuc-tv-display-setup",
            title: "Living Room Homelab: Intel NUC HDMI Display Output to 4K Living Room TV",
            category: "homelab",
            categoryLabel: "Hardware Integration & Multi-Display Setups",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/intel-nuc-hdmi-tv-windows-11-display.jpg",
            thumb: "images/gallery/approved2/intel-nuc-hdmi-tv-windows-11-display-thumb.jpg",
            tags: ["Intel NUC", "Living Room TV", "HDMI 2.0", "Windows 11", "Homelab Setup"],
            summary: "Connecting the Intel NUC server via HDMI to a large living room TV display running Windows 11 lockscreen for shared multimedia and dashboard viewing.",
            sandboxObservation: "Wide photograph of the living room entertainment center showing a large television displaying the Windows 11 lock screen ('5:53 Saturday, January 11'), driven directly by the compact Intel NUC hardware.",
            technicalBreakdown: "Intel Iris Xe integrated graphics support native 4K 60Hz HDR output over HDMI 2.0b / DisplayPort 1.4. Configuring EDID handshakes and audio passthrough enables seamless switching between headless Linux server duties and direct big-screen display tasks.",
            defensePlaybook: [
                                "Resolution & Scaling Tuning: Set custom Windows display scaling (150% - 200%) to ensure text legibility across ten-foot viewing distances.",
                                "Display Sleep Management: Configure dedicated CEC or HDMI power states to allow the NUC to run headless server workloads without keeping the television panel energized."
                ],
            containment: "Physical living room homelab hardware integration.",
            credit: "Hardware deployment and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "lenovo-yoga-battery-teardown",
            title: "Hardware Servicing: Lenovo IdeaPad Internal Disassembly & RAM Replacement",
            category: "hardware",
            categoryLabel: "Hardware Repair & Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/lenovo-yoga-battery-internal-teardown.jpg",
            thumb: "images/gallery/approved2/lenovo-yoga-battery-internal-teardown-thumb.jpg",
            tags: ["Lenovo IdeaPad", "Hardware Teardown", "RAM Replacement", "Hardware Maintenance"],
            summary: "Performing internal chassis disassembly on a Lenovo IdeaPad laptop, opened up for memory (RAM) replacement/upgrade and internal component inspection.",
            sandboxObservation: "High-detail internal photograph of an opened Lenovo IdeaPad laptop chassis showing the motherboard layout, installed battery pack (Model L18C3PF7), internal ribbon routing, and access to the system memory assembly.",
            technicalBreakdown: "Servicing Lenovo IdeaPad laptops requires removing perimeter underside screws, carefully releasing internal chassis retention clips, and disconnecting the main battery header before handling <span class=\"tech-term\" data-term=\"sodimm\">SODIMM</span> memory modules or internal circuitry to avoid electrostatic damage.",
            defensePlaybook: [
                                "ESD & Power Isolation: Disconnect the battery terminal before reseating or installing new RAM modules to prevent transient board shorts.",
                                "Memory Compatibility Verification: Match DDR SODIMM voltage, clock speed, and channel density specs before installing memory upgrades."
                ],
            containment: "Executed on an ESD-safe physical hardware workstation.",
            credit: "Hardware servicing and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "linux-mint-lenovo-yoga-telemetry",
            title: "Mobile Linux Workstation: Linux Mint Cinnamon on Lenovo Yoga with Conky HUD",
            category: "homelab",
            categoryLabel: "Linux Fleet & System Telemetry",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/linux-mint-cinnamon-lenovo-yoga-conky.jpg",
            thumb: "images/gallery/approved2/linux-mint-cinnamon-lenovo-yoga-conky-thumb.jpg",
            tags: ["Linux Mint", "Lenovo Yoga", "Conky", "Cinnamon Desktop", "Hardware Telemetry"],
            summary: "Deploying and optimizing Linux Mint Cinnamon on the Lenovo Yoga convertible laptop, featuring real-time multi-core CPU Conky telemetry and system monitoring.",
            sandboxObservation: "Photograph of the Lenovo Yoga running Linux Mint desktop with an active system monitor displaying per-core CPU load across Core 0 through Core 3, 932.8 MiB RAM usage out of 3.7 GiB, and battery power status at 10:56 PM.",
            technicalBreakdown: "Linux Mint Cinnamon provides an exceptionally lightweight footprint (under 1 GB RAM at idle), breathing high-speed responsiveness into older 4-core mobile hardware while maintaining full touchscreen and trackpad gesture support.",
            defensePlaybook: [
                                "Conky Telemetry Tuning: Configure lightweight Conky update intervals (2-3 seconds) to prevent the monitoring daemon itself from creating noticeable CPU load.",
                                "Thermal Governor Selection: Utilize TLP and the 'powersave' or 'balanced' CPU governor to optimize battery life on convertible laptops."
                ],
            containment: "Running on physical Lenovo Yoga mobile hardware.",
            credit: "Linux deployment and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "dual-workstation-cross-platform-setup",
            title: "Workstation Ergonomics: Dual macOS & Windows Side-by-Side Setup",
            category: "media",
            categoryLabel: "Workstation Ergonomics & Systems Integration",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/dual-workstation-cross-platform-desk-setup.jpg",
            thumb: "images/gallery/approved2/dual-workstation-cross-platform-desk-setup-thumb.jpg",
            tags: ["macOS", "Windows", "Desk Setup", "Multi-Screen", "Workstation", "Productivity"],
            summary: "Capturing a dual-system desk setup running macOS and Windows concurrently side-by-side, utilizing both operating environments simultaneously with independent peripherals.",
            sandboxObservation: "Desk photograph showcasing a MacBook Pro running macOS alongside a primary Windows desktop workstation, operating both systems concurrently side-by-side for parallel multitasking with independent mouse and keyboard inputs.",
            technicalBreakdown: "Operating separate physical macOS and Windows machines side-by-side provides access to platform-specific workflows—such as macOS UNIX command-line utilities and Safari alongside Windows enterprise applications—without virtualization overhead or software KVM bridging.",
            defensePlaybook: [
                                "Workspace Layout & Ergonomics: Position dual screens within natural sightlines to minimize neck strain when switching visual focus between independent machines.",
                                "Peripheral Organization: Keep distinct input devices organized and clearly assigned to avoid accidental input dispatch across adjacent workstations."
                ],
            containment: "Physical dual-machine personal productivity workstation.",
            credit: "Workstation setup and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "triple-monitor-cad-engineering-station",
            title: "Engineering Command Center: Triple-Monitor Workstation for Automation, CAD & SQL Workflows",
            category: "hardware",
            categoryLabel: "Workstation Hardware & Industrial Automation",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/triple-monitor-engineering-cad-station.jpg",
            thumb: "images/gallery/approved2/triple-monitor-engineering-cad-station-thumb.jpg",
            tags: ["Triple Monitor", "Engineering Setup", "Automation", "CAD Workstation", "SQL Server SSMS", "Hardware Setup"],
            summary: "A panoramic triple-monitor engineering workstation setup capable of high-density workflows such as AutoCAD electrical drafting, industrial automation monitoring, and Microsoft SQL Server Management Studio (SSMS) database administration.",
            sandboxObservation: "Photograph of a high-productivity three-display workstation configured in an engineering environment, providing the screen real estate required to run AutoCAD drawings, PLC automation consoles, or Microsoft SQL Server Management Studio (SSMS) queries in parallel.",
            technicalBreakdown: "Triple-display topologies provide the visual bandwidth required for complex technical tasks, allowing engineers to dedicate separate screens to database development (querying relational tables in Microsoft <span class=\"tech-term\" data-term=\"ssms\">SSMS</span>), active CAD schematics, and system documentation without window congestion.",
            defensePlaybook: [
                                "Multi-Display Bandwidth Planning: Ensure GPU video outputs and DisplayPort/HDMI standards support native multi-monitor resolutions at full 60Hz refresh rates.",
                                "Workflow Real Estate Allocation: Structure window placement strategically across the three displays—such as SQL querying on one screen, design drawings on the center panel, and reference consoles on the third."
                ],
            containment: "Physical engineering workstation deployment.",
            credit: "Engineering workspace photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-to-go-external-provisioning",
            title: "OS Deployment: Windows To Go External Drive Boot & Device Initialization",
            category: "vms",
            categoryLabel: "OS Deployment & Portable Computing",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/windows-to-go-external-drive-provisioning.jpg",
            thumb: "images/gallery/approved2/windows-to-go-external-drive-provisioning-thumb.jpg",
            tags: ["Windows To Go", "External SSD", "OS Deployment", "Device Setup", "Portable OS"],
            summary: "Testing portable Windows To Go booting from an external drive, documenting early hardware detection and driver initialization ('Getting devices ready 20%').",
            sandboxObservation: "Close-up photograph of a laptop keyboard and screen showing Windows boot-phase hardware initialization: 'Getting devices ready 20%', verifying clean OS driver binding on external USB storage.",
            technicalBreakdown: "Windows To Go installs a specialized Windows PE/RE boot configuration onto external USB mass storage devices with SAN policy 4 enabled (offline internal disks) to prevent accidental data contamination of the host machine.",
            defensePlaybook: [
                                "UASP Protocol Verification: Ensure external drive enclosures support USB Attached SCSI Protocol (UASP) to maximize 4K random read/write IOPS during portable OS operation.",
                                "BitLocker Portable Encryption: Enforce BitLocker To Go encryption on external boot drives to safeguard personal files if the portable media is misplaced."
                ],
            containment: "Tested across physical laptop hardware and external USB SSD media.",
            credit: "Portable OS deployment and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "smb-tailscale-network-trace",
            title: "Network Diagnostics: Cross-Subnet SMB Packet Trace over Tailscale Mesh",
            category: "homelab",
            categoryLabel: "Network Architecture & Protocol Analysis",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/smb-tailscale-network-packet-trace.png",
            thumb: "images/gallery/approved2/smb-tailscale-network-packet-trace-thumb.jpg",
            tags: ["Tailscale", "SMB", "Packet Trace", "Port 445", "Network Diagnostics"],
            summary: "Analyzing bidirectional network packet traces to verify SMB connectivity between macOS client ([IP redacted]) and Windows server ([IP redacted]) over Tailscale.",
            sandboxObservation: "Network diagnostic analysis log: 'We finally got a meaningful result from both sides: Mac [IP redacted] reached Windows [IP redacted]:445. The trace shows the SMB connection establishes cleanly'.",
            technicalBreakdown: "Tracing TCP port 445 handshakes over <span class=\"tech-term\" data-term=\"tailscale\">Tailscale</span> confirms that WireGuard point-to-point tunnels successfully route <span class=\"tech-term\" data-term=\"smb\">SMB</span> traffic without carrier CGNAT interference or router firewall drops.",
            defensePlaybook: [
                                "Targeted Port Scanning: Utilize Test-NetConnection or nc -zv to confirm port 445 availability before mounting remote SMB paths.",
                                "Tailscale ACL Hardening: Enforce granular Tailscale ACL rules restricting port 445 access strictly between authorized workstations and file servers."
                ],
            containment: "Captured across verified Tailscale mesh diagnostic sessions.",
            credit: "Network trace analysis and troubleshooting by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "lenovo-vantage-firmware-diagnostics",
            title: "OEM Diagnostics: Lenovo Vantage System Update & Hardware Telemetry",
            category: "hardware",
            categoryLabel: "Hardware Maintenance & Firmware Updates",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/lenovo-vantage-firmware-update-diagnostics.jpg",
            thumb: "images/gallery/approved2/lenovo-vantage-firmware-update-diagnostics-thumb.jpg",
            tags: ["Lenovo Vantage", "System Update", "Firmware", "Hardware Diagnostics", "BIOS"],
            summary: "Using Lenovo Vantage and System Update tools to evaluate hardware health, thermal profiles, and install official UEFI/BIOS firmware updates.",
            sandboxObservation: "Browser interface displaying Lenovo Vantage software download and support documentation, researching official firmware update tools for system maintenance.",
            technicalBreakdown: "OEM diagnostic suites (Lenovo Vantage) communicate with ACPI embedded controllers (EC) and Intel Management Engine (ME) to flash signed firmware updates and manage battery charge thresholds.",
            defensePlaybook: [
                                "Official Firmware Verification: Download system updates exclusively through verified OEM channels with SHA-256 hash checks.",
                                "AC Power Safety: Never initiate BIOS/firmware flashing without reliable AC mains power and a fully charged battery."
                ],
            containment: "Administered on personal Lenovo workstation.",
            credit: "Firmware maintenance research by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "andronix-mobile-linux-setup",
            title: "Mobile Linux: Andronix Chroot Setup & Initializing X11VNC Desktop Access",
            category: "homelab",
            categoryLabel: "Mobile Linux & Chroot Environments",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/andronix-mobile-linux-chroot-user-setup.jpg",
            thumb: "images/gallery/approved2/andronix-mobile-linux-chroot-user-setup-thumb.jpg",
            tags: ["Andronix", "Ubuntu", "Mobile Linux", "chroot", "X11VNC", "VNC Desktop"],
            summary: "Provisioning user credentials and configuring an Andronix Ubuntu chroot environment on Android, working towards launching an X11VNC server for full graphical desktop access.",
            sandboxObservation: "Mobile terminal capture showing automated system provisioning in Andronix ('Setting root password... Adding user avanek...'), preparing the mobile Linux chroot environment on the road to running an X11VNC desktop server for graphical access.",
            technicalBreakdown: "Setting up Andronix on Android establishes an unprivileged or chrooted GNU/Linux environment. Configuring base user accounts and passwords is the prerequisite foundation before installing an X11 display server, window manager, and <span class=\"tech-term\" data-term=\"x11vnc\">X11VNC</span> daemon for remote graphical desktop access.",
            defensePlaybook: [
                                "VNC Security Hardening: Restrict X11VNC listener bindings to localhost when tunneling over SSH or require authenticated passwords for remote sessions.",
                                "Chroot User Isolation: Operate within the configured user account rather than root for standard graphical userland sessions."
                ],
            containment: "Executed within local mobile Linux chroot container.",
            credit: "Mobile Linux configuration and capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "android-selinux-permissive-mounting",
            title: "Mobile Linux Troubleshooting: Investigating Android Chroot Mounts & SELinux Restrictions",
            category: "homelab",
            categoryLabel: "Mobile Security & Kernel Architecture",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/android-selinux-permissive-chroot-mounting.png",
            thumb: "images/gallery/approved2/android-selinux-permissive-chroot-mounting-thumb.jpg",
            tags: ["Android", "Mobile Linux", "chroot", "SELinux", "Troubleshooting"],
            summary: "Troubleshooting hurdles encountered when attempting to get Linux running in a chroot on Android, researching whether SELinux Enforcing policies were blocking filesystem mount operations.",
            sandboxObservation: "Screenshot of AI advisory notes consulted while troubleshooting mobile Linux on Android, reviewing whether SELinux Enforcing mode prevents chroot mounts and exploring permissive mode adjustments.",
            technicalBreakdown: "Getting Linux distributions to run within Android often encounters permission roadblocks at the kernel level. Troubleshooting includes examining whether <span class=\"tech-term\" data-term=\"selinux\">SELinux</span> access policies (Enforcing vs. Permissive) are preventing loop mounts or filesystem bindings, or if alternative <span class=\"tech-term\" data-term=\"proot\">PRoot</span> userland methods are required.",
            defensePlaybook: [
                                "Mount Failure Diagnosis: Check dmesg and logcat for avc: denied entries to confirm if mount errors stem from SELinux policies rather than missing filesystem modules.",
                                "Minimal Policy Modification: Avoid leaving devices permanently in Permissive mode after testing, or utilize userland PRoot tools that avoid kernel mount restrictions altogether."
                ],
            containment: "Investigated during mobile Linux Android troubleshooting.",
            credit: "Android troubleshooting research and AI consultation by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "lenovo-yoga-windows-10-external-ssd",
            title: "Hardware Execution: Lenovo Yoga Running Windows 10 from External USB SSD",
            category: "vms",
            categoryLabel: "OS Deployment & Portable Computing",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/lenovo-yoga-running-windows-10-external-ssd.jpg",
            thumb: "images/gallery/approved2/lenovo-yoga-running-windows-10-external-ssd-thumb.jpg",
            tags: ["Lenovo Yoga", "Windows 10", "External SSD", "USB 3.0", "Performance"],
            summary: "Successfully booting and running a complete Windows 10 installation on the Lenovo Yoga from a high-speed external USB solid-state drive.",
            sandboxObservation: "Photograph of the Lenovo Yoga running an interactive Windows 10 desktop session booted entirely from an external SSD, showing Task Manager telemetry with 1.92 GHz CPU frequency and responsive system operation.",
            technicalBreakdown: "Executing a production OS over USB 3.0 requires reliable 5 Gbps bus throughput and low 4K random latency. By deploying Windows to an external SSD rather than a slow flash drive, boot times and app responsiveness match internal SATA storage.",
            defensePlaybook: [
                                "USB Power Management: Disable 'USB selective suspend' in Windows Power Options to prevent the OS from accidentally putting its own boot drive to sleep.",
                                "Write Caching Policies: Enable write caching on the external drive in Device Manager to boost performance while observing safe ejection protocols."
                ],
            containment: "Tested on physical Lenovo Yoga hardware with external solid-state storage.",
            credit: "Hardware deployment and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "satellite-imagery-gaming-hud",
            title: "Mobile Systems & UI: iPhone Satellite Connectivity Status & Gaming HUD Reference",
            category: "media",
            categoryLabel: "Mobile Systems & Interface Design",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/satellite-imagery-and-retro-gaming-hud.png",
            thumb: "images/gallery/approved2/satellite-imagery-and-retro-gaming-hud-thumb.jpg",
            tags: ["iPhone", "Satellite", "Mobile UI", "Gaming HUD", "Telemetry"],
            summary: "Capturing an iPhone screen displaying an active Satellite connectivity indicator in the mobile status header alongside a retro gaming interface and HUD layout.",
            sandboxObservation: "Mobile screen capture highlighting the iPhone status bar displaying the 'Satellite' indicator (Apple Emergency SOS via satellite telemetry) alongside a stylized mobile gaming HUD asset.",
            technicalBreakdown: "Modern mobile platforms support direct Low Earth Orbit (LEO) satellite communications. When standard terrestrial cellular and Wi-Fi networks are unavailable, iOS transitions status telemetry to indicate an active satellite link, coordinating RF handshakes with overhead orbital constellations for off-grid messaging.",
            defensePlaybook: [
                                "Line-of-Sight Calibration: Direct satellite links require an unobstructed line of sight to open sky; avoid heavy tree canopies or indoor structures when testing satellite telemetry.",
                                "Status Bar Fallback Verification: Ensure applications gracefully accommodate changing network statuses when moving between cellular, Wi-Fi, and emergency satellite modes."
                ],
            containment: "Captured on personal mobile hardware.",
            credit: "Mobile screenshot and interface analysis by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "teams-collaborative-live-editing",
            title: "Remote Collaboration: Microsoft Teams Live Co-Authoring & Homelab Multitasking",
            category: "media",
            categoryLabel: "Remote Collaboration & Multi-Tasking",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/teams-collaborative-live-editing-call.png",
            thumb: "images/gallery/approved2/teams-collaborative-live-editing-call-thumb.jpg",
            tags: ["Microsoft Teams", "Live Co-Authoring", "Folding@home", "CompTIA", "Remote Collaboration"],
            summary: "Participating in a collaborative Microsoft Teams working session while managing live cloud document edits, Folding@home client telemetry, and CompTIA study materials.",
            sandboxObservation: "Multi-window desktop showing an active Microsoft Teams video call alongside browser tabs for live document co-authoring, the local Folding@home client monitor, and CompTIA certification study materials.",
            technicalBreakdown: "Modern multi-threaded workstations manage simultaneous real-time WebRTC audio/video encoding, distributed compute workloads (Folding@home), and cloud document synchronization without audio dropouts or interface lag.",
            defensePlaybook: [
                                "Bandwidth Prioritization: Enforce Quality of Service (QoS) router rules prioritizing VoIP/Teams traffic over background computational transfers.",
                                "Microphone & Camera Privacy: Utilize hardware mute toggles and verify camera indicators during remote collaborative calls."
                ],
            containment: "Active collaborative workstation session.",
            credit: "Collaborative workflow capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-10-end-of-support-wild",
            title: "Enterprise Lifecycle Management: Windows 10 End of Support Full-Screen Notification",
            category: "vms",
            categoryLabel: "Enterprise IT & OS Lifecycle Management",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/windows-10-end-of-support-notification.jpg",
            thumb: "images/gallery/approved2/windows-10-end-of-support-notification-thumb.jpg",
            tags: ["Windows 10", "End of Support", "OS Migration", "Lifecycle Management", "IT Planning"],
            summary: "Documenting Microsoft's full-screen End of Support notification on a production Windows 10 system, highlighting migration deadlines (October 14, 2025).",
            sandboxObservation: "Full-screen photograph of a computer monitor displaying Microsoft's official EOS notification: 'It\\'s time to upgrade your PC before end of support - End of support for Windows 10 arrives on October 14th, 2025. This means your PC won\\'t receive security updates...'.",
            technicalBreakdown: "Operating system lifecycle milestones (EOS/EOL) present significant enterprise cybersecurity challenges. Systems remaining on Windows 10 post-October 2025 require Extended Security Updates (ESU) or migration to Windows 11 / Linux to prevent exposure to unpatched zero-day vulnerabilities.",
            defensePlaybook: [
                                "Hardware Readiness Audits: Execute automated PowerShell scripts querying TPM 2.0 and Secure Boot status across all fleet PCs to identify upgradeable hardware.",
                                "Phased OS Migration: Transition aging hardware to lightweight Linux distributions (Linux Mint, Alpine) rather than discarding functional compute."
                ],
            containment: "Captured in-the-wild on physical client workstation.",
            credit: "Lifecycle documentation and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "windows-xp-media-center-device-manager",
            title: "Retro Computing: Windows XP Media Center Edition 2005 Device Manager Hardware Audit",
            category: "vms",
            categoryLabel: "Retro Computing & Systems Restoration",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/windows-xp-media-center-device-manager.jpg",
            thumb: "images/gallery/approved2/windows-xp-media-center-device-manager-thumb.jpg",
            tags: ["Windows XP", "Media Center Edition", "Device Manager", "IDE ATA", "Retro Hardware"],
            summary: "Auditing hardware controllers, IDE ATA/ATAPI storage channels, and legacy multimedia hardware in Windows XP Media Center Edition 2005.",
            sandboxObservation: "Vintage CRT/LCD monitor displaying Windows XP Media Center Edition 2005 desktop with Device Manager open, inspecting IDE ATA/ATAPI controllers, legacy audio drivers, and expansion hardware.",
            technicalBreakdown: "Windows XP Media Center Edition 2005 (Codename 'Symphony') represents the pinnacle of the eHome media architecture, requiring specialized hardware MPEG-2 decoder cards, TV tuners, and dedicated IR remote transceivers.",
            defensePlaybook: [
                                "Air-Gapped Network Isolation: Keep legacy Windows XP machines strictly air-gapped or segmented onto isolated retro VLANs with zero WAN routing.",
                                "Driver Preservation: Back up the C:\\Windows\\Driver Cache and INF trees to preserve irreplaceable legacy hardware support."
                ],
            containment: "Physical vintage tower PC running Windows XP Media Center Edition.",
            credit: "Retro computing restoration and photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "vintage-desktop-pc-teardown",
            title: "Hardware Servicing: Vintage PC Chassis Disassembly & HDD Adapter Installation",
            category: "hardware",
            categoryLabel: "Hardware Repair & Maintenance",
            badgeClass: "badge-info",
            image: "images/gallery/approved2/vintage-desktop-pc-chassis-teardown.jpg",
            thumb: "images/gallery/approved2/vintage-desktop-pc-chassis-teardown-thumb.jpg",
            tags: ["Hardware Workbench", "Vintage PC", "HDD Adapter", "Storage Upgrade", "Chassis Maintenance"],
            summary: "Servicing an opened vintage computer chassis on the workbench, preparing internal bays and cabling to mount a hard disk drive (HDD) using an interface adapter bracket.",
            sandboxObservation: "Workbench photograph of an opened vintage computer chassis during hardware modification, showing internal drive bays, wiring harnesses, and component layout while preparing to install a hard drive with an adapter bracket.",
            technicalBreakdown: "Integrating replacement storage drives into vintage computer enclosures frequently requires drive sled adapters or interface bridge adapters (such as 2.5-inch to 3.5-inch bay brackets or IDE/SATA conversion adapters) to accommodate non-standard internal chassis mounting holes and power harnesses.",
            defensePlaybook: [
                                "Drive Sled & Adapter Alignment: Ensure drive adapter brackets are mechanically secured to prevent vibration and chassis ground shorts before closing the casing.",
                                "Power Header Pinout Safety: Verify legacy 4-pin Molex to SATA power adapter wiring matches standard 12V and 5V rail pinouts before powering storage drives."
                ],
            containment: "Executed on a physical hardware repair workbench.",
            credit: "Hardware assembly and workbench photography by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        }
,
        {
            id: "danabot-banking-trojan-cmd-execution",
            title: "DanaBot Banking Trojan: Transient Command Prompt & Process Execution Trace",
            category: "security",
            categoryLabel: "Banking Trojan & Evasion",
            badgeClass: "badge-danger",
            image: "images/gallery/approved3/danabot-banking-trojan-cmd-execution.png",
            thumb: "images/gallery/approved3/danabot-banking-trojan-cmd-execution-thumb.jpg",
            tags: ["DanaBot", "Banking Trojan", "Malware Analysis", "Windows Sandbox", "Process Trace"],
            summary: "Analyzing the fleeting command execution window of the DanaBot modular banking trojan inside Windows Sandbox during initial loader launch.",
            sandboxObservation: "Windows Sandbox environment executing DanaBot.exe from The-MALWARE-Repo, capturing the transient console command window spawned during initial stage extraction before evasion hooks suppress the prompt.",
            technicalBreakdown: "DanaBot is a modular <span class=\"tech-term\" data-term=\"banking-trojan\">banking trojan</span> notorious for multi-stage loader evasion. During initial detonation, it briefly spawns command-line processes or batch scripts to perform anti-analysis environment checks, decrypt secondary payloads, and inject malicious DLLs into legitimate system processes before terminating the parent console window.",
            defensePlaybook: [
                "Process Creation Telemetry (Sysmon Event ID 1): Monitor for rapid parent-child process anomalies where command line tools spawn briefly from user download directories and exit within milliseconds.",
                "Network Egress Filtering: Block C2 callback attempts on non-standard ports commonly leveraged by DanaBot affiliates for beaconing and configuration downloads."
            ],
            containment: "Isolated within disposable <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span> session (WDAGUtilityAccount).",
            credit: "Sandbox capture and malware forensics by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "slider-puzzle-screen-locker-trojan",
            title: "Slider 1.0 Screen Locker Trojan: Interactive Sliding Tile Hostage Lock",
            category: "security",
            categoryLabel: "Screen Locker & Winlocker",
            badgeClass: "badge-danger",
            image: "images/gallery/approved3/slider-puzzle-screen-locker-trojan.png",
            thumb: "images/gallery/approved3/slider-puzzle-screen-locker-trojan-thumb.jpg",
            tags: ["DesktopPuzzle", "Screen Locker", "Trojan", "Malware Analysis", "Windows Sandbox"],
            summary: "Documenting the interactive lock screen payload of the DesktopPuzzle / Slider 1.0 trojan forcing the user to complete a sliding tile puzzle to regain desktop access.",
            sandboxObservation: "Windows Sandbox session running DesktopPuzzle (240 KB Application) from the Trojan repository, triggering a modal alert stating: 'Oops, looks like somebody doesn\'t like you very much ! You have to finish this sliding tile puzzle before you can continue whatever it is you\'re doing ! Use the cursor keys to move the pieces (black piece is the empty one)'.",
            technicalBreakdown: "Screen locker trojans (Winlockers) intercept user input, keyboard focus, and desktop interactions without necessarily encrypting underlying disk files. DesktopPuzzle couples window management hooking with an interactive gamified restriction mechanism to disrupt operations and test user persistence.",
            defensePlaybook: [
                "Safe Mode / Recovery Boot: Screen lockers lacking driver-level persistence or full-disk encryption can be bypassed by booting into Safe Mode or Windows Recovery Environment (WinRE) to disable startup run keys.",
                "Endpoint Privilege Management: Enforce standard user privileges to block rogue binaries from hooking low-level Windows keyboard messages (WH_KEYBOARD_LL) or terminating Task Manager."
            ],
            containment: "Isolated within disposable <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span> session (WDAGUtilityAccount).",
            credit: "Sandbox capture and malware forensics by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "dharma-ransomware-driver-blocklist-byovd",
            title: "Dharma Ransomware: Vulnerable Driver Blocklist & BYOVD Neutralization",
            category: "security",
            categoryLabel: "BYOVD Kernel Defense",
            badgeClass: "badge-danger",
            image: "images/gallery/approved3/dharma-ransomware-driver-blocklist-byovd.png",
            thumb: "images/gallery/approved3/dharma-ransomware-driver-blocklist-byovd-thumb.jpg",
            tags: ["Dharma", "CrySiS", "Ransomware", "BYOVD", "Driver Blocklist", "Windows Sandbox"],
            summary: "Observing Windows Hypervisor-protected Code Integrity (HVCI) and vulnerable driver blocklists actively intercepting Dharma ransomware's kernel driver exploitation attempt.",
            sandboxObservation: "Windows Sandbox desktop populated by cascading Program Compatibility Assistant alerts reading: 'A driver cannot load on this device: Driver: atvxvgfgfrxsofygk.sys ... A security setting is detecting this as a vulnerable driver and blocking it from loading' alongside 'Load Driver Error!' and PC Hunter / nc123.exe execution from the Dharma ransomware directory.",
            technicalBreakdown: "Modern <span class=\"tech-term\" data-term=\"ransomware\">ransomware</span> variants (including Dharma / CrySiS distributions) frequently deploy Bring Your Own Vulnerable Driver (<span class=\"tech-term\" data-term=\"byovd\">BYOVD</span>) tactics, attempting to drop legitimate but known-vulnerable signed third-party drivers (such as antirootkit drivers like PC Hunter) to terminate endpoint detection and response (EDR) agents from kernel space. Windows Driver Blocklist and Hypervisor-protected Code Integrity (<span class=\"tech-term\" data-term=\"hvci\">HVCI</span>) effectively neutralize this vector by refusing to load blacklisted vulnerable drivers.",
            defensePlaybook: [
                "Enable Microsoft Vulnerable Driver Blocklist: Enforce WDAC (Windows Defender Application Control) kernel driver blocklists to neutralize BYOVD attacks regardless of administrative privilege.",
                "Hypervisor-protected Code Integrity (HVCI): Ensure Memory Integrity / HVCI is enabled in Windows Core Isolation settings to prevent unsigned or vulnerable driver execution."
            ],
            containment: "Isolated within disposable <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span> session (WDAGUtilityAccount).",
            credit: "Sandbox capture and malware forensics by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "fun-fun-funny-gdi-screen-payload-trojan",
            title: "FunFunFun GDI Payload Trojan: Rapid Alert Spam & Screen Pixel Crosshatching",
            category: "security",
            categoryLabel: "GDI Destruction & Screen Payload",
            badgeClass: "badge-danger",
            image: "images/gallery/approved3/fun-fun-funny-gdi-screen-payload-trojan.png",
            thumb: "images/gallery/approved3/fun-fun-funny-gdi-screen-payload-trojan-thumb.jpg",
            tags: ["GDI Payload", "Screen Destroyer", "Trojan", "Malware Forensics", "Windows Sandbox"],
            summary: "Executing a visual destruction / screen perturbation payload spawning cascading message boxes and dynamic desktop GDI pixel crosshatching.",
            sandboxObservation: "Windows Sandbox displaying an aggressive crosshatched pattern of rasterized static across the browser and desktop canvas, overlaid with multiple spawned message boxes titled 'FUN FUN FUN FUN FUN!!!!' with body text 'A very funny thing is happening!'.",
            technicalBreakdown: "Screen destroyer and annoyance trojans manipulate the Windows Graphics Device Interface (<span class=\"tech-term\" data-term=\"gdi\">GDI</span>) via functions such as GetDC, PatBlt, BitBlt, and CreatePen to render chaotic visual artifacts directly to the desktop device context (GetDC(NULL)). Concurrently, multi-threaded loops spawn non-blocking user32 MessageBox alerts to exhaust window message queues and disorient the operator.",
            defensePlaybook: [
                "GDI & Desktop Window Manager Isolation: Modern container architectures and application sandboxes prevent untrusted guest processes from obtaining direct device context handles to the host compositor.",
                "Application Whitelisting: Restrict execution of standalone unsigned script/executables from user temporary directories using AppLocker or Software Restriction Policies."
            ],
            containment: "Isolated within disposable <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span> session (WDAGUtilityAccount).",
            credit: "Sandbox capture and malware forensics by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "krotten-ransomware-cyrillic-lock-note",
            title: "Trojan-Ransom Krotten: Registry Hijacking & Mojibake Cyrillic Ransom Note",
            category: "security",
            categoryLabel: "Trojan-Ransomware Registry Hijack",
            badgeClass: "badge-danger",
            image: "images/gallery/approved3/krotten-ransomware-cyrillic-lock-note.png",
            thumb: "images/gallery/approved3/krotten-ransomware-cyrillic-lock-note-thumb.jpg",
            tags: ["Krotten", "Ransomware", "Trojan-Ransom", "Registry Hijack", "Windows Sandbox"],
            summary: "Isolating the Krotten ransomware sample inside Windows Sandbox, documenting its signature Cyrillic ransom message dialog and extortion contact channel.",
            sandboxObservation: "Windows Sandbox File Explorer displaying Krotten (54 KB Application) in the Ransomware directory, triggering a modal notification dialog with title 'Âñå âïîðÿäêå!' (Все в порядке! / Everything is fine!) displaying a corrupted Windows-1252 Cyrillic ransom message demanding contact at 'wordsia@notrix.de'.",
            technicalBreakdown: "Trojan-Ransom.Win32.Krotten is an infamous early <span class=\"tech-term\" data-term=\"ransomware\">ransomware</span>/wiper family created to corrupt system settings rather than encrypting files with strong public-key cryptography. It modifies critical Windows Registry hives (disabling Taskmgr, Regedit, and Safe Mode keys) and presents a deceptive message box while sabotaging user shell navigation.",
            defensePlaybook: [
                "Registry Integrity Monitoring: Monitor changes to sensitive registry keys under HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\System (DisableTaskMgr, DisableRegistryTools).",
                "Offline System State Backups: Maintain volume shadow copies and regular offsite system state backups to roll back malicious registry and policy tampering without paying extortion."
            ],
            containment: "Isolated within disposable <span class=\"tech-term\" data-term=\"windows-sandbox\">Windows Sandbox</span> session (WDAGUtilityAccount).",
            credit: "Sandbox capture and malware forensics by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-wall-ledge-phones-rack-offset",
            title: "Homelab Architecture: Built-in Architectural Wall Ledge & Freestanding Rack Offset",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-wall-ledge-phones-rack-offset.jpg",
            thumb: "images/gallery/approved3/homelab-wall-ledge-phones-rack-offset-thumb.jpg",
            tags: ["Wall Ledge", "Homelab Architecture", "Spatial Layout", "Mobile Mining", "Dual Tier"],
            summary: "Establishing the physical relationship between the recessed built-in wall ledge and the freestanding wooden compute rack.",
            sandboxObservation: "High-angle view of the upper wall ledge stepping down approximately 3.5 inches below the top shelf of the freestanding wooden rack. On the ledge, a retro docking stand holds an active Android handset running a mining loop, alongside a desktop USB fan and a mobile gaming controller clamp. The freestanding laptop sits to the right on an elevated wire cooling grid.",
            technicalBreakdown: "Diverting low-power mobile compute away from main server surfaces onto an architectural wall ledge isolates ambient heat and minimizes desk footprint while maintaining convenient physical access to touchscreens and USB charging lines.",
            defensePlaybook: [
                "Architectural Integration: Utilizes existing built-in wall ledges for zero-footprint accessory and mobile device staging.",
                "Airflow Isolation: Keeps mobile charging heat sources away from high-density laptop and tower chassis."
            ],
            containment: "Documented in live homelab spatial walkthrough by Andrew Van Ek.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-freestanding-rack-hp-nuc",
            title: "Freestanding Homelab Rack: Upper Tiers with FREEHPGAMER Workstation & Modular NUC Mount",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-freestanding-rack-hp-nuc.jpg",
            thumb: "images/gallery/approved3/homelab-freestanding-rack-hp-nuc-thumb.jpg",
            tags: ["HP Laptop", "FREEHPGAMER", "Intel NUC", "Modular Blocks", "Rack Tiers"],
            summary: "Front elevation of the top two shelves of the light-wood freestanding rack housing primary workstations and the modular sensor mount.",
            sandboxObservation: "The top shelf holds the high-performance silver HP workstation laptop (FREEHPGAMER from Fishbeck) elevated on a white wire riser for bottom intake airflow. To its right, a custom structure assembled from colorful plastic snap-cubes supports the Sabrent external storage enclosure, elevating the Adafruit sensor board above the Intel NUC. The middle shelf below houses the secondary black HP 15 laptop.",
            technicalBreakdown: "Elevating laptop chassis on wire grids improves passive convective airflow across bottom intake vents by eliminating thermal boundary layers against solid wooden surfaces.",
            defensePlaybook: [
                "Thermal Elevation: White wire riser elevates laptop base, dropping idle component temperatures by up to 4°C.",
                "Modular Rigging: Interlocking plastic cubes provide vibration-dampened non-conductive open-air framing."
            ],
            containment: "Active homelab production rack tier.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-intel-nuc-neopixels-bluefruit",
            title: "Telemetry Beacon: Adafruit Circuit Playground Bluefruit NeoPixel Ring & Headless Intel NUC",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-intel-nuc-neopixels-bluefruit.jpg",
            thumb: "images/gallery/approved3/homelab-intel-nuc-neopixels-bluefruit-thumb.jpg",
            tags: ["Circuit Playground Bluefruit", "NeoPixel", "Intel NUC", "Telemetry", "nRF52840"],
            summary: "Close-up of the Adafruit Circuit Playground Bluefruit microcontroller with active circular NeoPixel LEDs mounted on modular cubes atop the Intel NUC.",
            sandboxObservation: "The round Adafruit Bluefruit board glows with vibrant purple and cyan NeoPixels arranged in a circular perimeter ring. It sits on a white mounting plate cradled by interlocking blue, green, and yellow snap-cubes directly over the brushed silver and black chassis of the Intel NUC, with yellow Ethernet and power cables leading out.",
            technicalBreakdown: "The Nordic nRF52840 ARM Cortex-M4F microcontroller samples ambient light, sound, acceleration, and temperature, driving PWM color feedback to its onboard 10-LED NeoPixel ring while simultaneously hashing cryptocurrency shares.",
            defensePlaybook: [
                "Edge Telemetry: Onboard sensors stream real-time workspace environmental metrics directly to web dashboard.",
                "Hardware Status Beacon: Circular NeoPixel illumination provides immediate visual state confirmation without display monitors."
            ],
            containment: "Central LAN DNS and telemetry backbone node.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-navy-blue-usbc-hub-dell-receivers",
            title: "Fleet Peripheral Gateway: Navy Blue Multiport USB-C Hub with Dual 2.4 GHz RF Receivers",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-navy-blue-usbc-hub-dell-receivers.jpg",
            thumb: "images/gallery/approved3/homelab-navy-blue-usbc-hub-dell-receivers-thumb.jpg",
            tags: ["USB-C Hub", "Dell Inspiron", "Wireless Receivers", "Peripheral Gateway", "KVM Access"],
            summary: "Close-up of the navy blue aluminum USB-C hub resting atop the Dell Inspiron chassis, equipped with two black wireless dongles.",
            sandboxObservation: "A navy blue multiport hub with an integrated flexible USB cable lies across the matte black top of the Dell Inspiron PC case. Two low-profile black 2.4 GHz wireless USB receivers are inserted into its side ports, serving as a quick-connect input bridge for wireless keyboards and mice across adjacent workstations.",
            technicalBreakdown: "Centralizing RF dongles on an easily swappable multi-bus hub allows instantaneous reassignment of human interface devices (HID) across heterogeneous towers and laptops without physically reaching into cramped rear motherboard I/O panels.",
            defensePlaybook: [
                "Rapid Peripheral Handoff: Eliminates multiple physical keyboards/mice across testbench nodes.",
                "Accessible Port Hub: Prevents mechanical strain on chassis native USB receptacles."
            ],
            containment: "Workbench input distribution hub.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-dell-inspiron-slax-ram-usb",
            title: "Diskless RAM Compute: Dell Inspiron PC with Silver Slax Live Persistence Boot USB",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-dell-inspiron-slax-ram-usb.jpg",
            thumb: "images/gallery/approved3/homelab-dell-inspiron-slax-ram-usb-thumb.jpg",
            tags: ["Dell Inspiron", "Slax Linux", "Diskless Boot", "Live USB", "RAM Compute"],
            summary: "Front panel of the horizontal Dell Inspiron tower operating diskless Linux from a front-mounted silver USB drive.",
            sandboxObservation: "The glossy black and chrome Dell Inspiron chassis lies horizontally on the middle shelf tier. Inserted into its front lower USB port is a sleek silver metal flash drive running custom Slax Linux loaded entirely into system RAM, bypassing internal spinning hard drive wear and surviving power interruptions without filesystem corruption.",
            technicalBreakdown: "Slax utilizes a compressed squashfs root filesystem copied directly into RAM at boot with a tmpfs/overlayfs writable layer, enabling zero-disk I/O operations and silent 24/7 volunteer computing.",
            defensePlaybook: [
                "Diskless Architecture: Eliminates hard drive failure points on salvaged desktop hardware.",
                "Immutable Core OS: System state resets cleanly on power cycle with overlay persistence."
            ],
            containment: "HOMEDELL 2 RAM computing node.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-debian-2011-mac-unibody-battery-bay",
            title: "Bottom Shelf Server Anchor: Mid-2011 MacBook Pro Unibody with Battery Bay & Gigabit LAN",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-debian-2011-mac-unibody-battery-bay.jpg",
            thumb: "images/gallery/approved3/homelab-debian-2011-mac-unibody-battery-bay-thumb.jpg",
            tags: ["MacBook Pro 2011", "Debian Linux", "Battery Removal", "Gigabit Ethernet", "PTM7950"],
            summary: "The rescued 2011 Apple unibody laptop running Debian 12 on the bottom shelf, showing the open battery bay and active Gigabit Ethernet link.",
            sandboxObservation: "A 13-inch aluminum unibody MacBook Pro (Mid-2011, A1278) rests on the bottom wooden shelf. The internal battery was cleanly removed for desktop fire safety and continuous wall-tethered operation, leaving an open cavity visible beneath the trackpad. An amber/yellow Cat6 Ethernet cable is plugged into the left I/O cluster with its green link LED illuminated, alongside host USB connections.",
            technicalBreakdown: "Removing legacy laptop batteries eliminates chemical aging risks during non-stop 24/7 server workloads. Running minimal Debian 12 with Honeywell PTM7950 phase-change thermal paste keeps CPU die temperatures under control during continuous background compute.",
            defensePlaybook: [
                "Proactive Battery Decommissioning: Clean battery extraction avoids thermal stress during permanent desk power run.",
                "Hardware USB Host Bridge: 2011 Mac provides continuous 5V DC power to adjacent mining devices and fans."
            ],
            containment: "Debian 12 bottom shelf host anchor.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-samsung-s4mini-mac-host-tether",
            title: "Mobile Silicon Reclaim: Samsung Galaxy S4 Mini (SCH-I435) Tethered to 2011 Mac Host",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-samsung-s4mini-mac-host-tether.jpg",
            thumb: "images/gallery/approved3/homelab-samsung-s4mini-mac-host-tether-thumb.jpg",
            tags: ["Samsung Galaxy S4 Mini", "Duino-Coin", "USB Host", "Silicon Reclamation", "Android Mining"],
            summary: "The white Samsung Galaxy S4 Mini propped vertically against the bottom shelf frame, receiving continuous USB host power from the Debian 2011 Mac.",
            sandboxObservation: "The white Samsung Galaxy S4 Mini smartphone leans against the vertical wooden upright and red snap-cube support of the bottom shelf. A USB cable runs from its port directly into the adjacent Mid-2011 MacBook Pro, providing continuous 5V DC power and host communication while the phone executes a multithreaded JavaScript mining loop on port 8097.",
            technicalBreakdown: "Legacy dual-core Krait mobile silicon draws under 1.8 Watts under full JavaScript WebKit hashing load, repurposing decommissioned consumer smartphones into ultra-low-power distributed compute nodes.",
            defensePlaybook: [
                "Host USB Tethering: Supplies continuous regulated power without battery swelling or wear.",
                "Port 8097 Telemetry: Native HTTP microserver serves live hashrate metrics across the local LAN."
            ],
            containment: "HL-NODE-01 bottom shelf mobile miner.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-lenovo-yoga-bareboard-vertical-rig",
            title: "Open-Air E-Waste Rig: Lenovo Yoga 2 11 Bare Motherboard in Modular Cube Airflow Cradle",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-lenovo-yoga-bareboard-vertical-rig.jpg",
            thumb: "images/gallery/approved3/homelab-lenovo-yoga-bareboard-vertical-rig-thumb.jpg",
            tags: ["Lenovo Yoga 2", "Bare Motherboard", "Open Testbench", "Airflow Mount", "E-Waste Salvage"],
            summary: "Close-up of the extracted Lenovo Yoga 2 11 bare motherboard mounted vertically in colorful snap-together plastic cubes.",
            sandboxObservation: "A stripped laptop motherboard and daughterboard stand vertically, securely wedged and braced between blue, green, and cream-colored plastic snap-cubes on the bottom shelf. The original chassis and puffed battery were completely discarded. Heatsinks are directly exposed to ambient air and aligned with an external 5V USB blower fan.",
            technicalBreakdown: "Stripping an unrepairable laptop down to its functional PCB assembly eliminates broken chassis plastics and puffed battery hazards, transforming e-waste into a compact open testbench node with unobstructed convective cooling.",
            defensePlaybook: [
                "Puffed Battery Remediation: Complete removal of degraded battery pack eliminates fire hazards.",
                "Vertical PCB Airflow: Natural vertical chimney effect supplemented by 5V USB fan prevents throttling."
            ],
            containment: "HL-NODE-02 open-air testbench rig.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "homelab-wall-gap-cabling-power-bricks",
            title: "Physical Cable Management: Vertical Wire Chase & AC Power Adapter Distribution",
            category: "homelab",
            categoryLabel: "Homelab, Cloud & Linux Fleet",
            badgeClass: "badge-info",
            image: "images/gallery/approved3/homelab-wall-gap-cabling-power-bricks.jpg",
            thumb: "images/gallery/approved3/homelab-wall-gap-cabling-power-bricks-thumb.jpg",
            tags: ["Cable Management", "Power Distribution", "Power Strip", "Vertical Chase", "Rack Clearance"],
            summary: "Side profile capture showing the 4-inch service gap between the wooden shelving unit and the wall, routing high-current AC power bricks and network cables.",
            sandboxObservation: "Looking down the narrow clearance between the room white wall and the rear uprights of the wooden shelving rack. Multiple white and black AC power bricks, laptop power supplies, and Cat6 yellow and white network cables are organized along a floor-level power strip, keeping high-voltage adapters away from desk working surfaces.",
            technicalBreakdown: "Maintaining a dedicated rear air and cable chase prevents heat accumulation behind high-draw power bricks and allows servicing individual power cords without moving the freestanding server rack.",
            defensePlaybook: [
                "Thermal Chase Isolation: Separates transformer waste heat from rack-mounted compute hardware.",
                "High-Current Distribution: Central surge-protected baseline protects heterogeneous homelab hardware."
            ],
            containment: "Homelab primary electrical service line.",
            credit: "Original capture by Andrew Van Ek. Technical documentation co-authored with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-ascent",
            title: "Windows XP Wallpaper: Ascent (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Ascent.jpg",
            thumb: "images/gallery/xp-wallpapers/Ascent.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Ascent.jpg",
            downloadFilename: "Ascent.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (62 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Mountain peak silhouette above purple-orange twilight clouds. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 62 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Ascent.jpg (800x600, 63,244 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Ascent.jpg file.",
            defensePlaybook: [
                "Original Filename: Ascent.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 63,244 bytes (62 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-autumn",
            title: "Windows XP Wallpaper: Autumn (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Autumn.jpg",
            thumb: "images/gallery/xp-wallpapers/Autumn.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Autumn.jpg",
            downloadFilename: "Autumn.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (65 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Tree-lined country lane carpeted in golden autumn leaves. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 65 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Autumn.jpg (800x600, 66,287 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Autumn.jpg file.",
            defensePlaybook: [
                "Original Filename: Autumn.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 66,287 bytes (65 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-azul",
            title: "Windows XP Wallpaper: Azul (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Azul.jpg",
            thumb: "images/gallery/xp-wallpapers/Azul.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Azul.jpg",
            downloadFilename: "Azul.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (60 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Tropical beach and turquoise ocean horizon under sunlit clouds. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 60 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Azul.jpg (800x600, 61,365 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Azul.jpg file.",
            defensePlaybook: [
                "Original Filename: Azul.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 61,365 bytes (60 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-bliss",
            title: "Windows XP Wallpaper: Bliss (800x600 BMP)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Bliss.bmp",
            thumb: "images/gallery/xp-wallpapers/Bliss-thumb.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Bliss.bmp",
            downloadFilename: "Bliss.bmp",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 BMP (1.37 MB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "BMP", "Retro OS"],
            summary: "Iconic green rolling hillside under a blue sky with cumulus clouds. Preserved verbatim from a physical Windows XP installation (800x600 BMP, 1.37 MB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Bliss.bmp (800x600, 1,440,054 bytes, BMP).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (BMP, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Bliss.bmp file.",
            defensePlaybook: [
                "Original Filename: Bliss.bmp",
                "Dimensions & Format: 800 x 600 px (BMP)",
                "Exact File Size: 1,440,054 bytes (1.37 MB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-crystal",
            title: "Windows XP Wallpaper: Crystal (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Crystal.jpg",
            thumb: "images/gallery/xp-wallpapers/Crystal.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Crystal.jpg",
            downloadFilename: "Crystal.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (62 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Abstract translucent blue-green geometric crystalline waves. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 62 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Crystal.jpg (800x600, 63,655 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Crystal.jpg file.",
            defensePlaybook: [
                "Original Filename: Crystal.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 63,655 bytes (62 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-follow",
            title: "Windows XP Wallpaper: Follow (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Follow.jpg",
            thumb: "images/gallery/xp-wallpapers/Follow.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Follow.jpg",
            downloadFilename: "Follow.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (49 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Minimalist sunlit path curving across dark green rolling hills. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 49 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Follow.jpg (800x600, 50,511 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Follow.jpg file.",
            defensePlaybook: [
                "Original Filename: Follow.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 50,511 bytes (49 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-friend",
            title: "Windows XP Wallpaper: Friend (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Friend.jpg",
            thumb: "images/gallery/xp-wallpapers/Friend.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Friend.jpg",
            downloadFilename: "Friend.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (61 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Golden retriever resting comfortably on a sandy shoreline. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 61 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Friend.jpg (800x600, 62,050 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Friend.jpg file.",
            defensePlaybook: [
                "Original Filename: Friend.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 62,050 bytes (61 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-home",
            title: "Windows XP Wallpaper: Home (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Home.jpg",
            thumb: "images/gallery/xp-wallpapers/Home.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Home.jpg",
            downloadFilename: "Home.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (42 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Warm blue-and-yellow gradient study with soft light horizon. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 42 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Home.jpg (800x600, 42,728 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Home.jpg file.",
            defensePlaybook: [
                "Original Filename: Home.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 42,728 bytes (42 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-moon-flower",
            title: "Windows XP Wallpaper: Moon flower (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Moon%20flower.jpg",
            thumb: "images/gallery/xp-wallpapers/Moon%20flower.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Moon%20flower.jpg",
            downloadFilename: "Moon flower.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (76 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Macro close-up of a luminous white blossom against deep shadow. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 76 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Moon flower.jpg (800x600, 77,445 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Moon flower.jpg file.",
            defensePlaybook: [
                "Original Filename: Moon flower.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 77,445 bytes (76 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-peace",
            title: "Windows XP Wallpaper: Peace (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Peace.jpg",
            thumb: "images/gallery/xp-wallpapers/Peace.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Peace.jpg",
            downloadFilename: "Peace.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (33 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Calm emerald hillscape beneath soft pastel sky bands. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 33 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Peace.jpg (800x600, 33,780 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Peace.jpg file.",
            defensePlaybook: [
                "Original Filename: Peace.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 33,780 bytes (33 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-power",
            title: "Windows XP Wallpaper: Power (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Power.jpg",
            thumb: "images/gallery/xp-wallpapers/Power.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Power.jpg",
            downloadFilename: "Power.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (85 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "High-contrast red-orange and cobalt radial burst abstraction. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 85 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Power.jpg (800x600, 86,685 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Power.jpg file.",
            defensePlaybook: [
                "Original Filename: Power.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 86,685 bytes (85 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-purple-flower",
            title: "Windows XP Wallpaper: Purple flower (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Purple%20flower.jpg",
            thumb: "images/gallery/xp-wallpapers/Purple%20flower.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Purple%20flower.jpg",
            downloadFilename: "Purple flower.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (57 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Close-up violet bloom with fine petal texture. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 57 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Purple flower.jpg (800x600, 57,925 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Purple flower.jpg file.",
            defensePlaybook: [
                "Original Filename: Purple flower.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 57,925 bytes (57 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-radiance",
            title: "Windows XP Wallpaper: Radiance (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Radiance.jpg",
            thumb: "images/gallery/xp-wallpapers/Radiance.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Radiance.jpg",
            downloadFilename: "Radiance.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (43 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Deep-space inspired concentric cyan and amber light arcs. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 43 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Radiance.jpg (800x600, 44,190 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Radiance.jpg file.",
            defensePlaybook: [
                "Original Filename: Radiance.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 44,190 bytes (43 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-red-moon-desert",
            title: "Windows XP Wallpaper: Red moon desert (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Red%20moon%20desert.jpg",
            thumb: "images/gallery/xp-wallpapers/Red%20moon%20desert.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Red%20moon%20desert.jpg",
            downloadFilename: "Red moon desert.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (80 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Arid desert dunes beneath a large glowing moon on the horizon. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 80 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Red moon desert.jpg (800x600, 81,433 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Red moon desert.jpg file.",
            defensePlaybook: [
                "Original Filename: Red moon desert.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 81,433 bytes (80 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-ripple",
            title: "Windows XP Wallpaper: Ripple (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Ripple.jpg",
            thumb: "images/gallery/xp-wallpapers/Ripple.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Ripple.jpg",
            downloadFilename: "Ripple.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (57 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Concentric water ripples reflecting crisp indigo sky tones. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 57 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Ripple.jpg (800x600, 58,589 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Ripple.jpg file.",
            defensePlaybook: [
                "Original Filename: Ripple.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 58,589 bytes (57 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-stonehenge",
            title: "Windows XP Wallpaper: Stonehenge (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Stonehenge.jpg",
            thumb: "images/gallery/xp-wallpapers/Stonehenge.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Stonehenge.jpg",
            downloadFilename: "Stonehenge.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (58 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Ancient stone monoliths silhouetted at dusk. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 58 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Stonehenge.jpg (800x600, 59,600 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Stonehenge.jpg file.",
            defensePlaybook: [
                "Original Filename: Stonehenge.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 59,600 bytes (58 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-tulips",
            title: "Windows XP Wallpaper: Tulips (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Tulips.jpg",
            thumb: "images/gallery/xp-wallpapers/Tulips.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Tulips.jpg",
            downloadFilename: "Tulips.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (71 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Vibrant yellow and crimson tulip field in spring light. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 71 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Tulips.jpg (800x600, 73,159 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Tulips.jpg file.",
            defensePlaybook: [
                "Original Filename: Tulips.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 73,159 bytes (71 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-vortec-space",
            title: "Windows XP Wallpaper: Vortec space (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Vortec%20space.jpg",
            thumb: "images/gallery/xp-wallpapers/Vortec%20space.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Vortec%20space.jpg",
            downloadFilename: "Vortec space.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (62 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Dark cosmic vortex of swirling teal and slate light trails. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 62 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Vortec space.jpg (800x600, 63,871 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Vortec space.jpg file.",
            defensePlaybook: [
                "Original Filename: Vortec space.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 63,871 bytes (62 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-wind",
            title: "Windows XP Wallpaper: Wind (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Wind.jpg",
            thumb: "images/gallery/xp-wallpapers/Wind.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Wind.jpg",
            downloadFilename: "Wind.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (36 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Wind-swept prairie grasses rolling under open sky. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 36 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Wind.jpg (800x600, 37,246 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Wind.jpg file.",
            defensePlaybook: [
                "Original Filename: Wind.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 37,246 bytes (36 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        },
        {
            id: "xp-wallpaper-windows-xp",
            title: "Windows XP Wallpaper: Windows XP (800x600 JPG)",
            category: "xp-wallpapers",
            categoryLabel: "Windows XP Wallpapers",
            badgeClass: "badge-info",
            image: "images/gallery/xp-wallpapers/Windows%20XP.jpg",
            thumb: "images/gallery/xp-wallpapers/Windows%20XP.jpg",
            downloadUrl: "images/gallery/xp-wallpapers/Windows%20XP.jpg",
            downloadFilename: "Windows XP.jpg",
            actionText: "Preview &amp; Download &rarr;",
            sizeLabel: "800x600 JPG (55 KB)",
            tags: ["Windows XP", "Wallpaper Backup", "800x600", "JPG", "Retro OS"],
            summary: "Classic Windows XP blue-gradient flag emblem desktop backdrop. Preserved verbatim from a physical Windows XP installation (800x600 JPG, 55 KB).",
            sandboxObservation: "Extracted directly from the Windows XP wallpaper directory on physical retro hardware. Original filename: Windows XP.jpg (800x600, 56,772 bytes, JPG).",
            technicalBreakdown: "Unmodified stock Windows XP desktop asset preserved bit-for-bit (JPG, 800x600 pixels). Served directly as a static file so visitors can preview it in the lightbox or save the exact original Windows XP.jpg file.",
            defensePlaybook: [
                "Original Filename: Windows XP.jpg",
                "Dimensions & Format: 800 x 600 px (JPG)",
                "Exact File Size: 56,772 bytes (55 KB)"
            ],
            playbookHeading: "Asset Metadata",
            outcomeHeading: "Preservation Notes",
            containment: "Archived intact from physical Windows XP hardware for retro restoration and desktop customization.",
            credit: "Backed up from physical Windows XP hardware by Andrew Van Ek. Gallery integration with Google DeepMind Antigravity AI."
        }
    ];

    var state = {
        currentIndex: 0,
        activeCategory: "all",
        page: 1,
        pageSize: 24,
        scale: 1.0,
        panX: 0,
        panY: 0,
        isDragging: false,
        dragStartX: 0,
        dragStartY: 0,
        lastPinchDistance: 0,
        lastTapTime: 0
    };

    var categoryLabels = {
        all: "All Experiments & Samples",
        security: "Malware & Security Forensics",
        vms: "Virtual Machines & Retro OS",
        homelab: "Homelab, Cloud & Linux Fleet",
        media: "Creative Lab & Everyday Automation",
        hardware: "Hardware Repair & Maintenance",
        "xp-wallpapers": "Windows XP Wallpapers"
    };

    var dom = {
        grid: document.getElementById("gallery-grid"),
        pagination: document.getElementById("gallery-pagination"),
        pageStatus: document.getElementById("gallery-page-status"),
        filterBtns: document.querySelectorAll(".gallery-filter-btn"),
        mobileFilterBtn: document.getElementById("gallery-mobile-filter-btn"),
        mobileFilterModal: document.getElementById("gallery-mobile-category-modal"),
        mobileFilterClose: document.getElementById("gallery-mobile-category-close"),
        mobileCategoryOptions: document.querySelectorAll(".gallery-mobile-cat-option"),
        modalOverlay: document.getElementById("gallery-modal"),
        mainImg: document.getElementById("gallery-main-img"),
        imgViewport: document.getElementById("gallery-viewport"),
        zoomSlider: document.getElementById("gallery-zoom-slider"),
        zoomVal: document.getElementById("gallery-zoom-val"),
        zoomInBtn: document.getElementById("gallery-zoom-in"),
        zoomOutBtn: document.getElementById("gallery-zoom-out"),
        zoomResetBtn: document.getElementById("gallery-zoom-reset"),
        prevBtn: document.getElementById("gallery-nav-prev"),
        nextBtn: document.getElementById("gallery-nav-next"),
        closeBtn: document.getElementById("gallery-close-btn"),
        counter: document.getElementById("gallery-counter"),
        drawerTitle: document.getElementById("gallery-drawer-title"),
        drawerCategory: document.getElementById("gallery-drawer-category"),
        drawerContent: document.getElementById("gallery-drawer-content"),
        xpBundleBar: document.getElementById("gallery-xp-bundle-bar")
    };

    function updateCategoryCounts() {
        var counts = { all: galleryItems.length };
        galleryItems.forEach(function (item) {
            counts[item.category] = (counts[item.category] || 0) + 1;
        });
        dom.filterBtns.forEach(function (button) {
            var category = button.getAttribute("data-category");
            button.textContent = categoryLabels[category] + " (" + (counts[category] || 0) + ")";
        });
        dom.mobileCategoryOptions.forEach(function (button) {
            var count = button.querySelector(".cat-count");
            if (count) count.textContent = counts[button.getAttribute("data-category")] || 0;
        });
    }

    function filteredItems() {
        return galleryItems.filter(function (item) {
            return state.activeCategory === "all" || item.category === state.activeCategory;
        });
    }

    function renderPagination(total, pageCount, start) {
        if (dom.pageStatus) {
            dom.pageStatus.textContent = "Showing " + (total ? start + 1 : 0) + "–" +
                Math.min(start + state.pageSize, total) + " of " + total + " captures · Page " +
                state.page + " of " + pageCount;
        }
        if (!dom.pagination) return;
        dom.pagination.innerHTML = "";
        dom.pagination.hidden = pageCount <= 1;
        if (pageCount <= 1) return;

        function addButton(label, page, disabled, current) {
            var button = document.createElement("button");
            button.type = "button";
            button.className = "gallery-page-btn";
            button.textContent = label;
            button.disabled = disabled;
            button.setAttribute("aria-label", /^\d+$/.test(label) ? "Page " + page : label + " page");
            if (current) button.setAttribute("aria-current", "page");
            button.addEventListener("click", function () {
                state.page = page;
                renderGrid();
                if (dom.pageStatus) {
                    dom.pageStatus.focus({ preventScroll: true });
                    dom.pageStatus.scrollIntoView({ block: "start" });
                }
            });
            dom.pagination.appendChild(button);
        }
        addButton("Previous", state.page - 1, state.page === 1, false);
        for (var page = 1; page <= pageCount; page++) {
            addButton(String(page), page, false, page === state.page);
        }
        addButton("Next", state.page + 1, state.page === pageCount, false);
    }

    function renderGrid() {
        if (!dom.grid) return;
        dom.grid.innerHTML = "";

        var filtered = filteredItems();
        var pageCount = Math.max(1, Math.ceil(filtered.length / state.pageSize));
        state.page = Math.max(1, Math.min(state.page, pageCount));
        var start = (state.page - 1) * state.pageSize;
        var pageItems = filtered.slice(start, start + state.pageSize);
        renderPagination(filtered.length, pageCount, start);

        pageItems.forEach(function (item) {
            var card = document.createElement("article");
            card.className = "gallery-card";
            card.id = "card-" + item.id;
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("aria-label", "View " + item.title + " in full resolution");

            var tagsHtml = item.tags.map(function (t) {
                return '<span class="gallery-tag-chip">' + t + '</span>';
            }).join("");

            card.innerHTML = [
                '<div class="gallery-card-thumb-wrap">',
                '  <img class="gallery-card-thumb" src="' + item.thumb + '" alt="' + item.title + '" loading="lazy">',
                '  <span class="gallery-card-badge ' + item.badgeClass + '">' + item.categoryLabel + '</span>',
                '  <div class="gallery-card-overlay-hint">',
                '    <span>&#128269; Click to Inspect</span>',
                '  </div>',
                '</div>',
                '<div class="gallery-card-body">',
                '  <h3 class="gallery-card-title">' + item.title + '</h3>',
                '  <p class="gallery-card-desc">' + item.summary + '</p>',
                '  <div class="gallery-card-tags">' + tagsHtml + '</div>',
                '  <div class="gallery-card-action">',
                '    <span>' + (item.actionText || "Open Sandbox Analysis &rarr;") + '</span>',
                '    <a class="gallery-card-download-btn" href="' + (item.downloadUrl || item.image) + '" download="' + (item.downloadFilename || decodeURIComponent((item.downloadUrl || item.image).split("/").pop())) + '" title="Download ' + (item.downloadFilename || decodeURIComponent((item.downloadUrl || item.image).split("/").pop())) + '" aria-label="Download ' + (item.downloadFilename || decodeURIComponent((item.downloadUrl || item.image).split("/").pop())) + '">&#8681; Download</a>',
                '  </div>',
                '</div>'
            ].join("");

            var dlBtn = card.querySelector(".gallery-card-download-btn");
            if (dlBtn) {
                dlBtn.addEventListener("click", function (e) {
                    e.stopPropagation();
                });
                dlBtn.addEventListener("keydown", function (e) {
                    e.stopPropagation();
                });
            }

            var originalIndex = galleryItems.indexOf(item);
            card.addEventListener("click", function () {
                openLightbox(originalIndex);
            });
            card.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(originalIndex);
                }
            });

            dom.grid.appendChild(card);
        });
        if (typeof window.initTechAnalogies === "function") {
            window.initTechAnalogies();
        }
    }

    function updateCategoryUI() {
        state.page = 1;
        // Desktop buttons
        if (dom.filterBtns) {
            dom.filterBtns.forEach(function (btn) {
                if (btn.getAttribute("data-category") === state.activeCategory) {
                    btn.classList.add("active");
                } else {
                    btn.classList.remove("active");
                }
            });
        }

        // Mobile button label
        if (dom.mobileFilterBtn) {
            var label = categoryLabels[state.activeCategory] || "Filter Categories";
            dom.mobileFilterBtn.innerHTML = '<span>&#9881; Filter: <strong>' + label + '</strong></span> <span class="filter-arrow">&#9662;</span>';
        }

        // Mobile modal options
        if (dom.mobileCategoryOptions) {
            dom.mobileCategoryOptions.forEach(function (opt) {
                if (opt.getAttribute("data-category") === state.activeCategory) {
                    opt.classList.add("active");
                } else {
                    opt.classList.remove("active");
                }
            });
        }

        if (dom.xpBundleBar) {
            dom.xpBundleBar.style.display = state.activeCategory === "xp-wallpapers" ? "flex" : "none";
        }

        renderGrid();
    }

    function openMobileCategoryModal() {
        if (!dom.mobileFilterModal) return;
        dom.mobileFilterModal.classList.add("active");
        dom.mobileFilterModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeMobileCategoryModal() {
        if (!dom.mobileFilterModal) return;
        dom.mobileFilterModal.classList.remove("active");
        dom.mobileFilterModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function updateTransform() {
        if (!dom.mainImg) return;
        dom.mainImg.style.transform = "translate(" + state.panX + "px, " + state.panY + "px) scale(" + state.scale + ")";

        if (dom.zoomSlider) {
            dom.zoomSlider.value = state.scale;
        }
        if (dom.zoomVal) {
            dom.zoomVal.textContent = Math.round(state.scale * 100) + "%";
        }
        if (dom.imgViewport) {
            if (state.scale > 1.05) {
                dom.imgViewport.classList.add("is-zoomed");
            } else {
                dom.imgViewport.classList.remove("is-zoomed", "is-panning");
            }
        }
    }

    function setZoom(newScale, animate) {
        state.scale = Math.max(1.0, Math.min(4.0, newScale));
        if (state.scale <= 1.0) {
            state.panX = 0;
            state.panY = 0;
        }
        if (dom.mainImg) {
            dom.mainImg.style.transition = animate ? "transform 0.18s ease-out" : "none";
        }
        updateTransform();
    }

    function resetZoom() {
        state.isDragging = false;
        if (dom.imgViewport) dom.imgViewport.classList.remove("is-panning");
        setZoom(1.0, true);
    }

    function openLightbox(index) {
        state.currentIndex = index;
        resetZoom();
        populateDrawer(index);

        var item = galleryItems[index];
        if (item && window.history && window.history.replaceState) {
            window.history.replaceState(null, null, "#" + item.id);
        }

        if (dom.modalOverlay) {
            dom.modalOverlay.classList.add("active");
            dom.modalOverlay.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }
    }

    function closeLightbox() {
        if (dom.modalOverlay) {
            dom.modalOverlay.classList.remove("active");
            dom.modalOverlay.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }
        if (window.history && window.history.replaceState) {
            window.history.replaceState(null, null, window.location.pathname);
        }
        resetZoom();
    }

    function populateDrawer(index) {
        var item = galleryItems[index];
        if (!item) return;

        if (dom.mainImg) {
            dom.mainImg.src = item.image;
            dom.mainImg.alt = item.title;
        }
        if (dom.counter) {
            dom.counter.textContent = "Sample " + (index + 1) + " of " + galleryItems.length;
        }
        if (dom.drawerTitle) {
            dom.drawerTitle.textContent = item.title;
        }
        if (dom.drawerCategory) {
            dom.drawerCategory.textContent = item.categoryLabel;
        }

        var defenseListHtml = item.defensePlaybook.map(function (d) {
            return "<li>" + d + "</li>";
        }).join("");

        var drawerDlUrl = item.downloadUrl || item.image;
        var drawerDlName = item.downloadFilename || decodeURIComponent(drawerDlUrl.split("/").pop());
        var drawerDlSuffix = item.sizeLabel ? (" (" + item.sizeLabel + ")") : "";

        if (dom.drawerContent) {
            dom.drawerContent.innerHTML = [
                '<div class="gallery-drawer-download-wrap">',
                '  <a class="gallery-drawer-download-btn" href="' + drawerDlUrl + '" download="' + drawerDlName + '">&#8681; Download Original (' + drawerDlName + drawerDlSuffix + ')</a>',
                '</div>',
                '<div class="gallery-drawer-section section-sandbox">',
                '  <h3><span class="section-icon">&#128300;</span> ' + (item.observationHeading || "What Happened on the Workbench") + '</h3>',
                '  <p>' + item.sandboxObservation + '</p>',
                '</div>',
                '<div class="gallery-drawer-section">',
                '  <h3><span class="section-icon">&#9881;</span> ' + (item.technicalHeading || (item.category === "hardware" ? "What I Learned" : "Technical Mechanics &amp; Architecture")) + '</h3>',
                '  <p>' + item.technicalBreakdown + '</p>',
                '</div>',
                '<div class="gallery-drawer-section section-defense">',
                '  <h3><span class="section-icon">&#128737;</span> ' + (item.playbookHeading || (item.category === "hardware" ? "What I Was Solving" : "Defensive Hardening &amp; Playbook")) + '</h3>',
                '  <ul>' + defenseListHtml + '</ul>',
                '</div>',
                '<div class="gallery-drawer-section">',
                '  <h3><span class="section-icon">&#128274;</span> ' + (item.outcomeHeading || (item.category === "hardware" ? "Progress &amp; Documented Outcome" : "Containment &amp; Testing Discipline")) + '</h3>',
                '  <p>' + item.containment + '</p>',
                '</div>',
                '<div class="gallery-credit-box">',
                '  <strong>&#10024; Co-Authored AI Analysis:</strong> ' + item.credit,
                '</div>'
            ].join("");
        }

        // Reinitialize tech term analogy tooltips for dynamically injected terms
        if (typeof window.initTechAnalogies === "function") {
            window.initTechAnalogies();
        }
    }

    function nextItem() {
        var newIndex = (state.currentIndex + 1) % galleryItems.length;
        openLightbox(newIndex);
    }

    function prevItem() {
        var newIndex = (state.currentIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox(newIndex);
    }

    function checkInitialHash() {
        if (window.location.hash) {
            var hash = window.location.hash.replace("#", "").trim().toLowerCase();
            for (var i = 0; i < galleryItems.length; i++) {
                if (galleryItems[i].id.toLowerCase() === hash) {
                    // Switch category if needed so it is visible
                    if (state.activeCategory !== "all" && galleryItems[i].category !== state.activeCategory) {
                        state.activeCategory = "all";
                        updateCategoryUI();
                    }
                    var filtered = filteredItems();
                    state.page = Math.floor(filtered.indexOf(galleryItems[i]) / state.pageSize) + 1;
                    renderGrid();
                    openLightbox(i);
                    break;
                }
            }
        }
    }

    function initEvents() {
        // Desktop Filter Buttons
        if (dom.filterBtns) {
            dom.filterBtns.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    state.activeCategory = btn.getAttribute("data-category") || "all";
                    updateCategoryUI();
                });
            });
        }

        // Mobile Filter Overlay Button
        if (dom.mobileFilterBtn) {
            dom.mobileFilterBtn.addEventListener("click", openMobileCategoryModal);
        }
        if (dom.mobileFilterClose) {
            dom.mobileFilterClose.addEventListener("click", closeMobileCategoryModal);
        }
        if (dom.mobileFilterModal) {
            dom.mobileFilterModal.addEventListener("click", function (e) {
                if (e.target === dom.mobileFilterModal) {
                    closeMobileCategoryModal();
                }
            });
        }
        if (dom.mobileCategoryOptions) {
            dom.mobileCategoryOptions.forEach(function (opt) {
                opt.addEventListener("click", function () {
                    state.activeCategory = opt.getAttribute("data-category") || "all";
                    updateCategoryUI();
                    closeMobileCategoryModal();
                });
            });
        }

        // Lightbox Navigation
        if (dom.nextBtn) dom.nextBtn.addEventListener("click", nextItem);
        if (dom.prevBtn) dom.prevBtn.addEventListener("click", prevItem);
        if (dom.closeBtn) dom.closeBtn.addEventListener("click", closeLightbox);

        // Click on backdrop outside wrapper to close
        if (dom.modalOverlay) {
            dom.modalOverlay.addEventListener("click", function (e) {
                if (e.target === dom.modalOverlay) {
                    closeLightbox();
                }
            });
        }

        // Zoom Controls
        if (dom.zoomInBtn) {
            dom.zoomInBtn.addEventListener("click", function () {
                setZoom(state.scale + 0.35, true);
            });
        }
        if (dom.zoomOutBtn) {
            dom.zoomOutBtn.addEventListener("click", function () {
                setZoom(state.scale - 0.35, true);
            });
        }
        if (dom.zoomResetBtn) {
            dom.zoomResetBtn.addEventListener("click", resetZoom);
        }
        if (dom.zoomSlider) {
            dom.zoomSlider.addEventListener("input", function (e) {
                setZoom(parseFloat(e.target.value), false);
            });
        }

        // Prevent native HTML5 image drag on main image
        if (dom.mainImg) {
            dom.mainImg.setAttribute("draggable", "false");
            dom.mainImg.addEventListener("dragstart", function (e) {
                e.preventDefault();
                return false;
            });
        }

        // Mouse Wheel Zoom & Drag Panning
        if (dom.imgViewport) {
            // Prevent browser native drag-and-drop ghost image
            dom.imgViewport.addEventListener("dragstart", function (e) {
                e.preventDefault();
                return false;
            });

            dom.imgViewport.addEventListener("wheel", function (e) {
                e.preventDefault();
                var delta = e.deltaY < 0 ? 0.25 : -0.25;
                setZoom(state.scale + delta, false);
            }, { passive: false });

            // Mouse Drag Panning
            dom.imgViewport.addEventListener("mousedown", function (e) {
                if (state.scale <= 1.0) return;
                // Only initiate drag with primary (left) mouse button
                if (e.button !== 0) return;
                e.preventDefault(); // Prevents browser image drag-and-drop and text selection
                state.isDragging = true;
                state.dragStartX = e.clientX - state.panX;
                state.dragStartY = e.clientY - state.panY;
                dom.imgViewport.classList.add("is-panning");
            });

            window.addEventListener("mousemove", function (e) {
                if (!state.isDragging) return;
                // Safety guard: if primary mouse button was released outside the window or during an interrupted drag,
                // e.buttons will be 0. Cleanly terminate dragging so the image doesn't stay attached to the cursor.
                if ((e.buttons & 1) === 0) {
                    state.isDragging = false;
                    if (dom.imgViewport) dom.imgViewport.classList.remove("is-panning");
                    return;
                }
                state.panX = e.clientX - state.dragStartX;
                state.panY = e.clientY - state.dragStartY;
                updateTransform();
            });

            window.addEventListener("mouseup", function () {
                if (state.isDragging) {
                    state.isDragging = false;
                    if (dom.imgViewport) dom.imgViewport.classList.remove("is-panning");
                }
            });

            window.addEventListener("blur", function () {
                if (state.isDragging) {
                    state.isDragging = false;
                    if (dom.imgViewport) dom.imgViewport.classList.remove("is-panning");
                }
            });

            window.addEventListener("dragend", function () {
                if (state.isDragging) {
                    state.isDragging = false;
                    if (dom.imgViewport) dom.imgViewport.classList.remove("is-panning");
                }
            });

            // Touch Pinch-to-Zoom & Pan
            dom.imgViewport.addEventListener("touchstart", function (e) {
                if (e.touches.length === 2) {
                    var dx = e.touches[0].clientX - e.touches[1].clientX;
                    var dy = e.touches[0].clientY - e.touches[1].clientY;
                    state.lastPinchDistance = Math.hypot(dx, dy);
                } else if (e.touches.length === 1) {
                    // Check for double tap
                    var now = Date.now();
                    if (now - state.lastTapTime < 300) {
                        e.preventDefault();
                        if (state.scale > 1.2) {
                            resetZoom();
                        } else {
                            setZoom(2.2, true);
                        }
                    }
                    state.lastTapTime = now;

                    if (state.scale > 1.0) {
                        state.isDragging = true;
                        state.dragStartX = e.touches[0].clientX - state.panX;
                        state.dragStartY = e.touches[0].clientY - state.panY;
                    }
                }
            }, { passive: false });

            dom.imgViewport.addEventListener("touchmove", function (e) {
                if (e.touches.length === 2) {
                    e.preventDefault();
                    var dx = e.touches[0].clientX - e.touches[1].clientX;
                    var dy = e.touches[0].clientY - e.touches[1].clientY;
                    var dist = Math.hypot(dx, dy);
                    if (state.lastPinchDistance > 0) {
                        var factor = dist / state.lastPinchDistance;
                        setZoom(state.scale * factor, false);
                    }
                    state.lastPinchDistance = dist;
                } else if (e.touches.length === 1 && state.isDragging && state.scale > 1.0) {
                    e.preventDefault();
                    state.panX = e.touches[0].clientX - state.dragStartX;
                    state.panY = e.touches[0].clientY - state.dragStartY;
                    updateTransform();
                }
            }, { passive: false });

            dom.imgViewport.addEventListener("touchend", function (e) {
                if (e.touches.length < 2) {
                    state.lastPinchDistance = 0;
                }
                if (e.touches.length === 0) {
                    state.isDragging = false;
                }
            });
        }

        // Global Keyboard Navigation
        window.addEventListener("keydown", function (e) {
            if (!dom.modalOverlay || !dom.modalOverlay.classList.contains("active")) return;

            if (e.key === "Escape") {
                closeLightbox();
            } else if (e.key === "ArrowRight") {
                nextItem();
            } else if (e.key === "ArrowLeft") {
                prevItem();
            } else if (e.key === "+" || e.key === "=") {
                setZoom(state.scale + 0.35, true);
            } else if (e.key === "-") {
                setZoom(state.scale - 0.35, true);
            } else if (e.key === "0") {
                resetZoom();
            }
        });

        // Listen for popstate / hashchange
        window.addEventListener("hashchange", checkInitialHash);
    }

    function init() {
        updateCategoryCounts();
        updateCategoryUI();
        initEvents();
        checkInitialHash();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
