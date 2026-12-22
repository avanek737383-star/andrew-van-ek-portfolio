/**
 * Solver Sudoku Vision & Cognitive Reasoning Engine
 * Part of Andrew Van Ek's Portfolio (andrewtvanekportfolio.online)
 *
 * Features:
 * 1. Human-like template-based solver narration
 * 2. Side-by-side synchronized board & auto-scrolling thought stream
 * 3. Prominent Solver Mind HUD speech bubble directly above the grid
 * 4. Realistic thinking pace (Story 2.5s to Turbo)
 * 5. Procedural authentic puzzle styles + custom image upload
 */

(function () {
    'use strict';

    // Preset Puzzles
    const PRESETS = {
        newspaper: {
            name: "Morning Newspaper (Easy)",
            grid: [
                [5, 3, 0, 0, 7, 0, 0, 0, 0],
                [6, 0, 0, 1, 9, 5, 0, 0, 0],
                [0, 9, 8, 0, 0, 0, 0, 6, 0],
                [8, 0, 0, 0, 6, 0, 0, 0, 3],
                [4, 0, 0, 8, 0, 3, 0, 0, 1],
                [7, 0, 0, 0, 2, 0, 0, 0, 6],
                [0, 6, 0, 0, 0, 0, 2, 8, 0],
                [0, 0, 0, 4, 1, 9, 0, 0, 5],
                [0, 0, 0, 0, 8, 0, 0, 7, 9]
            ],
            style: "newspaper"
        },
        mobile: {
            name: "Mobile App Screenshot (Medium)",
            grid: [
                [0, 0, 0, 2, 6, 0, 7, 0, 1],
                [6, 8, 0, 0, 7, 0, 0, 9, 0],
                [1, 9, 0, 0, 0, 4, 5, 0, 0],
                [8, 2, 0, 1, 0, 0, 0, 4, 0],
                [0, 0, 4, 6, 0, 2, 9, 0, 0],
                [0, 5, 0, 0, 0, 3, 0, 2, 8],
                [0, 0, 9, 3, 0, 0, 0, 7, 4],
                [0, 4, 0, 0, 5, 0, 0, 3, 6],
                [7, 0, 3, 0, 1, 8, 0, 0, 0]
            ],
            style: "mobile"
        },
        puzzlebook: {
            name: "Classic Puzzle Book (Hard)",
            grid: [
                [0, 0, 0, 6, 0, 0, 4, 0, 0],
                [7, 0, 0, 0, 0, 3, 6, 0, 0],
                [0, 0, 0, 0, 9, 1, 0, 8, 0],
                [0, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 5, 0, 1, 8, 0, 0, 0, 3],
                [0, 0, 0, 3, 0, 6, 0, 4, 5],
                [0, 4, 0, 2, 0, 0, 0, 6, 0],
                [9, 0, 3, 0, 0, 0, 0, 0, 0],
                [0, 2, 0, 0, 0, 0, 1, 0, 0]
            ],
            style: "puzzlebook"
        },
        evil: {
            name: "Championship Diabolical (Evil)",
            grid: [
                [8, 0, 0, 0, 0, 0, 0, 0, 0],
                [0, 0, 3, 6, 0, 0, 0, 0, 0],
                [0, 7, 0, 0, 9, 0, 2, 0, 0],
                [0, 5, 0, 0, 0, 7, 0, 0, 0],
                [0, 0, 0, 0, 4, 5, 7, 0, 0],
                [0, 0, 0, 1, 0, 0, 0, 3, 0],
                [0, 0, 1, 0, 0, 0, 0, 6, 8],
                [0, 0, 8, 5, 0, 0, 0, 1, 0],
                [0, 9, 0, 0, 0, 0, 4, 0, 0]
            ],
            style: "evil"
        }
    };

    // State
    let initialGrid = Array(9).fill(null).map(() => Array(9).fill(0));
    let currentGrid = Array(9).fill(null).map(() => Array(9).fill(0));
    let cellCandidates = Array(9).fill(null).map(() => Array(9).fill(null));
    let focusedCell = { r: 0, c: 0 };
    let showCandidates = true;
    let isSolving = false;
    let isPaused = false;
    let solveSteps = [];
    let currentStepIndex = 0;
    let solveTimer = null;
    let solveDelay = 8500; // Default deep study pace (8.5s)
    let isHoverPaused = false;
    let isTouchTapPaused = false;
    let deductionCount = 0;
    let backtrackCount = 0;
    let solveStartTime = 0;

    // DOM Elements
    let gridEl, imageCanvas, fileInput, dropzone;
    let btnPlay, btnStep, btnReset, btnClear;
    let toggleCandidates, speedSlider, speedLabel;
    let logFeed, terminalPulse, terminalStatus;
    let metricDeductions, metricBacktracks, metricRemaining, metricTime;
    let tabGrid, tabScan, gridPanel, scanPanel;
    let mindBubble, mindState, mindText;
    let spotlightEl, spotlightTag, spotlightCoords, spotlightQuote;

    // Human Internal Self-Dialogue & Observational Stream
    function generateThoughtDialogue(type, info) {
        const r1 = info.r + 1;
        const c1 = info.c + 1;
        const v = info.val;
        const b = Math.floor(info.r / 3) * 3 + Math.floor(info.c / 3);
        const b1 = b + 1;

        // Gather real grid observations around this target cell
        let rowFilled = [], colFilled = [], boxFilled = [];
        if (typeof currentGrid !== "undefined" && currentGrid && currentGrid[info.r]) {
            rowFilled = currentGrid[info.r].filter(n => n > 0 && n !== v);
            colFilled = currentGrid.map(row => row[info.c]).filter(n => n > 0 && n !== v);
            const br = Math.floor(info.r / 3) * 3;
            const bc = Math.floor(info.c / 3) * 3;
            for (let dr = 0; dr < 3; dr++) {
                for (let dc = 0; dc < 3; dc++) {
                    const val = currentGrid[br + dr][bc + dc];
                    if (val > 0 && val !== v) boxFilled.push(val);
                }
            }
        }

        const sampleRow = rowFilled.length > 0 ? rowFilled[Math.floor(Math.random() * rowFilled.length)] : null;
        const sampleCol = colFilled.length > 0 ? colFilled[Math.floor(Math.random() * colFilled.length)] : null;
        const sampleBox = boxFilled.length > 0 ? boxFilled[Math.floor(Math.random() * boxFilled.length)] : null;

        if (type === "naked_single") {
            const obsSnippets = [];
            if (sampleCol) obsSnippets.push(`there is already a ${sampleCol} down column ${c1}`);
            if (sampleRow) obsSnippets.push(`I see a ${sampleRow} sitting in row ${r1}`);
            if (!boxFilled.includes(v)) obsSnippets.push(`there is no ${v} in quadrant ${b1} yet`);

            const obsPhrase = obsSnippets.length > 0 ? `Oh, ${obsSnippets.join(", and ")}. ` : "";

            const templates = [
                `"Wait a second... look at cell (${r1}, ${c1}). ${obsPhrase}Literally every other number 1 through 9 is blocked across this row, column, and quadrant. ${v} is the sole survivor here. In you go!"`,
                `"Scanning around (${r1}, ${c1})... ${obsPhrase}That eliminates all other candidates. ${v} has zero competition left in this square!"`,
                `"Hold on, look at cell (${r1}, ${c1}). ${obsPhrase}All peer constraints are satisfied—only a ${v} can legally fit here. Clean sole candidate deduction!"`,
                `"Nice! ${obsPhrase}All other possibilities for cell (${r1}, ${c1}) just evaporated. Locking in ${v} right now."`,
                `"I'm observing cell (${r1}, ${c1}). ${obsPhrase}With row ${r1} and col ${c1} blocking the rest, only a ${v} works here!"`
            ];
            return templates[Math.floor(Math.random() * templates.length)];
        }

        if (type === "hidden_single") {
            const obsSnippets = [];
            if (sampleCol) obsSnippets.push(`column ${c1} has a ${sampleCol}`);
            if (!boxFilled.includes(v)) obsSnippets.push(`quadrant ${b1} is searching for its ${v}`);

            const obsPhrase = obsSnippets.length > 0 ? `Notice ${obsSnippets.join(", while ")}. ` : "";

            const templates = [
                `"Hold up, let me inspect ${info.unit}... ${obsPhrase}Where on earth can a ${v} go? The other open spots in this unit are blocked by intersecting lines. Only cell (${r1}, ${c1}) can take it!"`,
                `"Check out ${info.unit}! ${obsPhrase}Every other empty cell in this unit is blocked by another ${v} along its line. (${r1}, ${c1}) is the only legal haven!"`,
                `"Sneaky! In ${info.unit}, the number ${v} was trying to hide. ${obsPhrase}Cell (${r1}, ${c1}) is the only legal square left. Locking that down!"`,
                `"Wait, double-checking ${info.unit}... ${obsPhrase}Yep! None of the other cells can legally accept a ${v}. Forced hidden single into (${r1}, ${c1})!"`
            ];
            return templates[Math.floor(Math.random() * templates.length)];
        }

        if (type === "branch_choice") {
            const cList = (info.candidates || []).join(", ");
            const templates = [
                `"Alright, pure deterministic deduction has run dry for a moment. Looking at cell (${r1}, ${c1})—quadrant ${b1} is missing [${cList}]. Let's test a branch on one candidate to see if constraints hold..."`,
                `"No immediate sole candidates in sight. Observing cell (${r1}, ${c1}): it has the minimum remaining choices: [${cList}]. Following this branch..."`,
                `"Time for some strategic search. Notice cell (${r1}, ${c1}) is down to just [${cList}]. Let's explore one path and trace consequences forward."`
            ];
            return templates[Math.floor(Math.random() * templates.length)];
        }

        if (type === "guess") {
            const templates = [
                `"Hypothesizing ${v} at cell (${r1}, ${c1}) in quadrant ${b1}. Let's see if this creates a contradiction or opens up a path..."`,
                `"Testing branch: What if cell (${r1}, ${c1}) is ${v}? Tracing constraint consequences across row ${r1} and col ${c1}..."`,
                `"Taking a calculated step with ${v} at (${r1}, ${c1}). Checking downstream peer constraints..."`
            ];
            return templates[Math.floor(Math.random() * templates.length)];
        }

        if (type === "backtrack") {
            const templates = [
                `"Oof! Hit a contradiction down this branch. That hypothesis caused a duplicate or starved an empty cell in quadrant ${b1}. Rewinding back and discarding ${v} at (${r1}, ${c1})!"`,
                `"Nope, contradiction detected! That ${v} at (${r1}, ${c1}) was a dead end. Reverting cell (${r1}, ${c1}) to test the alternate candidate."`,
                `"Wait a minute... that doesn't work. Constraint collision along row ${r1} or col ${c1}. Erasing ${v} at (${r1}, ${c1}) and taking the other fork."`,
                `"Dead end hit! My assumption was wrong. Reverting cell (${r1}, ${c1}) and eliminating ${v}. Back to solid ground!"`
            ];
            return templates[Math.floor(Math.random() * templates.length)];
        }

        if (type === "solved") {
            return `"BOOM! Every single row, column, and 3×3 quadrant checks out 100% clean. Zero contradictions. All 81 cells solved!"`;
        }

        return info.explanation || "Analyzing constraints...";
    }

    // Initialize
    function init() {
        gridEl = document.getElementById("sudoku-grid");
        imageCanvas = document.getElementById("sudoku-image-canvas");
        fileInput = document.getElementById("sudoku-file-input");
        dropzone = document.getElementById("sudoku-dropzone");
        btnPlay = document.getElementById("btn-solve-play");
        btnStep = document.getElementById("btn-solve-step");
        btnReset = document.getElementById("btn-solve-reset");
        btnClear = document.getElementById("btn-solve-clear");
        toggleCandidates = document.getElementById("toggle-candidates");
        speedSlider = document.getElementById("speed-slider");
        speedLabel = document.getElementById("speed-label");
        logFeed = document.getElementById("terminal-log-feed");
        terminalPulse = document.getElementById("terminal-pulse");
        terminalStatus = document.getElementById("terminal-status");
        metricDeductions = document.getElementById("metric-deductions");
        metricBacktracks = document.getElementById("metric-backtracks");
        metricRemaining = document.getElementById("metric-remaining");
        metricTime = document.getElementById("metric-time");

        tabGrid = document.getElementById("tab-view-grid");
        tabScan = document.getElementById("tab-view-scan");
        gridPanel = document.getElementById("grid-view-panel");
        scanPanel = document.getElementById("scan-view-panel");

        mindBubble = document.getElementById("solver-mind-bubble");
        mindState = document.getElementById("solver-mind-state");
        mindText = document.getElementById("solver-mind-text");
        spotlightEl = document.getElementById("terminal-spotlight");
        spotlightTag = document.getElementById("spotlight-tag");
        spotlightCoords = document.getElementById("spotlight-coords");
        spotlightQuote = document.getElementById("spotlight-quote");

        const mobileCollapseBtn = document.getElementById("mobile-collapse-btn");
        const terminalCollapsibleBody = document.getElementById("terminal-collapsible-body");

        if (window.innerWidth <= 980 && terminalCollapsibleBody) {
            terminalCollapsibleBody.classList.add("mobile-collapsed");
        }

        if (mobileCollapseBtn && terminalCollapsibleBody) {
            mobileCollapseBtn.addEventListener("click", () => {
                const isCollapsed = terminalCollapsibleBody.classList.toggle("mobile-collapsed");
                mobileCollapseBtn.textContent = isCollapsed ? "Log History ▾" : "Hide Log ▴";
                mobileCollapseBtn.setAttribute("aria-expanded", !isCollapsed);
            });
        }

        createGridDOM();
        bindEvents();
        loadPreset("newspaper");
        addLog("system", "Sudoku Deduction Engine ready. Pick a puzzle preset or drop your own image above!");
    }

    // Build 9x9 DOM elements
    function createGridDOM() {
        gridEl.innerHTML = "";
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const cell = document.createElement("div");
                cell.className = "sudoku-cell";
                cell.dataset.row = r;
                cell.dataset.col = c;
                cell.tabIndex = 0;

                const valSpan = document.createElement("span");
                valSpan.className = "cell-val";
                cell.appendChild(valSpan);

                const candGrid = document.createElement("div");
                candGrid.className = "sudoku-candidates-grid";
                for (let n = 1; n <= 9; n++) {
                    const cNum = document.createElement("span");
                    cNum.className = "candidate-num hidden";
                    cNum.dataset.num = n;
                    cNum.textContent = n;
                    candGrid.appendChild(cNum);
                }
                cell.appendChild(candGrid);

                gridEl.appendChild(cell);
            }
        }
    }

    // Bind event listeners
    function bindEvents() {
        // Tab switching (Grid vs Photo Scan)
        if (tabGrid && tabScan) {
            tabGrid.addEventListener("click", () => {
                tabGrid.classList.add("active");
                tabScan.classList.remove("active");
                gridPanel.style.display = "block";
                scanPanel.style.display = "none";
            });

            tabScan.addEventListener("click", () => {
                tabScan.classList.add("active");
                tabGrid.classList.remove("active");
                gridPanel.style.display = "none";
                scanPanel.style.display = "block";
            });
        }

        gridEl.addEventListener("click", (e) => {
            const cell = e.target.closest(".sudoku-cell");
            if (!cell || isSolving) return;
            setFocus(parseInt(cell.dataset.row, 10), parseInt(cell.dataset.col, 10));
        });

        document.addEventListener("keydown", (e) => {
            if (isSolving) return;
            if (!document.activeElement.classList.contains("sudoku-cell")) return;

            const r = focusedCell.r;
            const c = focusedCell.c;

            if (e.key >= "1" && e.key <= "9") {
                const num = parseInt(e.key, 10);
                initialGrid[r][c] = num;
                currentGrid[r][c] = num;
                updateCellDisplay(r, c);
                updateAllCandidates();
                renderAllCandidates();
                updateRemainingMetric();
            } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
                initialGrid[r][c] = 0;
                currentGrid[r][c] = 0;
                updateCellDisplay(r, c);
                updateAllCandidates();
                renderAllCandidates();
                updateRemainingMetric();
            } else if (e.key === "ArrowUp" && r > 0) {
                setFocus(r - 1, c);
            } else if (e.key === "ArrowDown" && r < 8) {
                setFocus(r + 1, c);
            } else if (e.key === "ArrowLeft" && c > 0) {
                setFocus(r, c - 1);
            } else if (e.key === "ArrowRight" && c < 8) {
                setFocus(r, c + 1);
            }
        });

        document.querySelectorAll(".sudoku-sample-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".sudoku-sample-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const presetKey = btn.dataset.preset;
                loadPreset(presetKey);
            });
        });

        if (dropzone) {
            ["dragenter", "dragover"].forEach(evt => {
                dropzone.addEventListener(evt, (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    dropzone.classList.add("dragover");
                });
            });

            ["dragleave", "drop"].forEach(evt => {
                dropzone.addEventListener(evt, (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    dropzone.classList.remove("dragover");
                });
            });

            dropzone.addEventListener("drop", (e) => {
                const files = e.dataTransfer.files;
                if (files && files.length > 0) handleFileUpload(files[0]);
            });
        }

        if (fileInput) {
            fileInput.addEventListener("change", (e) => {
                if (e.target.files && e.target.files.length > 0) {
                    handleFileUpload(e.target.files[0]);
                }
            });
        }

        btnPlay.addEventListener("click", () => {
            if (!isSolving) {
                startSolve();
            } else if (isPaused) {
                resumeSolve();
            } else {
                pauseSolve();
            }
        });

        btnStep.addEventListener("click", () => {
            if (!initialGrid.some(row => row.some(value => value !== 0))) { addLog("system", "Enter given digits or choose a sample first. The reference image is not transcribed automatically."); return; }
            if (!isSolving) {
                prepareSolveSteps();
                isSolving = true;
                isPaused = true;
                updateControlsUI();
            }
            executeNextStep();
        });

        btnReset.addEventListener("click", resetBoard);
        btnClear.addEventListener("click", clearBoard);

        toggleCandidates.addEventListener("change", (e) => {
            showCandidates = e.target.checked;
            renderAllCandidates();
        });

        speedSlider.addEventListener("input", (e) => {
            const val = parseInt(e.target.value, 10);
            // 1: Deep Study (8.5s) -> 2: Contemplative (6.0s) -> 3: Reading (4.0s) -> 4: Story (2.5s) -> 5: Relaxed (1.5s) -> 6: Brisk (0.6s) -> 7: Fast (0.2s) -> 8: Turbo (Instant)
            const delays = [8500, 6000, 4000, 2500, 1500, 600, 200, 10];
            const labels = [
                "Deep Study (8.5s)",
                "Contemplative (6.0s)",
                "Reading (4.0s)",
                "Story (2.5s)",
                "Relaxed (1.5s)",
                "Brisk (0.6s)",
                "Fast (0.2s)",
                "Turbo (Instant)"
            ];
            solveDelay = delays[val - 1];
            speedLabel.textContent = labels[val - 1];
        });

                if (mindBubble) {
            // Desktop hover to pause
            mindBubble.addEventListener("mouseenter", () => {
                if (isSolving && !isPaused && !isHoverPaused && !isTouchTapPaused) {
                    isHoverPaused = true;
                    clearTimeout(solveTimer);
                    mindBubble.classList.add("hover-paused");
                }
            });
            mindBubble.addEventListener("mouseleave", () => {
                if (isHoverPaused && !isTouchTapPaused) {
                    isHoverPaused = false;
                    mindBubble.classList.remove("hover-paused");
                    if (isSolving && !isPaused) {
                        solveTimer = setTimeout(runStepLoop, 600);
                    }
                }
            });

            // Mobile tap / click toggle
            mindBubble.addEventListener("click", () => {
                if (!isSolving || isPaused) return;

                if (isHoverPaused || isTouchTapPaused) {
                    // Resume
                    isHoverPaused = false;
                    isTouchTapPaused = false;
                    mindBubble.classList.remove("hover-paused");
                    solveTimer = setTimeout(runStepLoop, 600);
                } else {
                    // Pause on tap
                    isHoverPaused = true;
                    isTouchTapPaused = true;
                    clearTimeout(solveTimer);
                    mindBubble.classList.add("hover-paused");
                }
            });
        }
    }

    function setFocus(r, c) {
        focusedCell = { r, c };
        document.querySelectorAll(".sudoku-cell").forEach(cell => cell.classList.remove("focused"));
        const cell = getCellElement(r, c);
        if (cell) {
            cell.classList.add("focused");
            cell.focus();
        }
    }

    function getCellElement(r, c) {
        return gridEl.querySelector(`.sudoku-cell[data-row='${r}'][data-col='${c}']`);
    }

    function loadPreset(key) {
        const preset = PRESETS[key];
        if (!preset) return;

        resetState();
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                initialGrid[r][c] = preset.grid[r][c];
                currentGrid[r][c] = preset.grid[r][c];
            }
        }

        renderRealisticCanvas(preset.style, preset.grid, preset.name);
        refreshGridDisplay();
        updateAllCandidates();
        renderAllCandidates();
        updateRemainingMetric();

        // Switch to grid view
        if (tabGrid && tabScan) {
            tabGrid.classList.add("active");
            tabScan.classList.remove("active");
            gridPanel.style.display = "block";
            scanPanel.style.display = "none";
        }

        addLog("system", `Loaded preset: ${preset.name}. Digital grid synchronized and ready.`);
        updateMindBubble("Ready", `"Loaded ${preset.name}! Look over the initial clues, then hit 'Start Solving' when you're ready."`);
    }

    function handleFileUpload(file) {
        if (file.size > 10 * 1024 * 1024) { addLog("system", "Use a reference image smaller than 10 MB."); return; }
        if (!file.type.startsWith("image/")) {
            alert("Please upload an image file (PNG, JPG, WEBP).");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                drawCustomImageToCanvas(img);
                resetState();
                for (let r = 0; r < 9; r++) {
                    for (let c = 0; c < 9; c++) { initialGrid[r][c] = 0; currentGrid[r][c] = 0; }
                }
                document.querySelectorAll('.sudoku-sample-btn').forEach(button => button.classList.remove('active'));
                refreshGridDisplay();
                updateAllCandidates();
                renderAllCandidates();
                updateRemainingMetric();

                if (tabGrid && tabScan) {
                    tabGrid.classList.add("active");
                    tabScan.classList.remove("active");
                    gridPanel.style.display = "block";
                    scanPanel.style.display = "none";
                }

                addLog("system", "Photo loaded as a reference only. This page does not read digits from images. Enter the given numbers into the grid before solving.");
                updateMindBubble("Manual entry", "Your photo is available in the reference tab. Enter its given digits into the empty grid; no digit recognition was performed.");
            };
            img.onerror = () => addLog("system", "This browser could not decode the reference image. Try PNG, JPG, or WebP; no puzzle digits were changed.");
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    function drawCustomImageToCanvas(img) {
        const ctx = imageCanvas.getContext("2d");
        imageCanvas.width = 440;
        imageCanvas.height = 440;

        ctx.drawImage(img, 0, 0, 440, 440);

        ctx.strokeStyle = "rgba(0, 168, 107, 0.75)";
        ctx.lineWidth = 2;
        const step = 440 / 9;
        for (let i = 0; i <= 9; i++) {
            ctx.beginPath();
            ctx.moveTo(i * step, 0);
            ctx.lineTo(i * step, 440);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, i * step);
            ctx.lineTo(440, i * step);
            ctx.stroke();
        }

        ctx.strokeStyle = "#00a86b";
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, 436, 436);
    }

    function renderRealisticCanvas(style, grid, title) {
        const ctx = imageCanvas.getContext("2d");
        imageCanvas.width = 440;
        imageCanvas.height = 440;

        if (style === "newspaper") {
            ctx.fillStyle = "#f6f3ea";
            ctx.fillRect(0, 0, 440, 440);

            ctx.fillStyle = "rgba(0, 0, 0, 0.02)";
            for (let i = 0; i < 400; i++) {
                ctx.fillRect(Math.random() * 440, Math.random() * 440, 2, 2);
            }

            ctx.fillStyle = "#1a1a1a";
            ctx.font = "bold 13px 'Georgia', serif";
            ctx.fillText("THE DAILY CHRONICLE · PUZZLES", 18, 22);
            ctx.font = "italic 11px 'Georgia', serif";
            ctx.fillStyle = "#555";
            ctx.fillText("Vol. 84 No. 12 · Daily Brain Teaser", 18, 38);

            drawGridOnCanvas(ctx, 50, 50, 340, grid, "#1a1a1a", "'Georgia', serif");

        } else if (style === "mobile") {
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(0, 0, 440, 440);

            ctx.fillStyle = "#1e293b";
            ctx.fillRect(0, 0, 440, 44);
            ctx.fillStyle = "#38bdf8";
            ctx.font = "bold 13px 'Inter', sans-serif";
            ctx.fillText("SUDOKU MASTER · MEDIUM #412", 20, 28);

            drawGridOnCanvas(ctx, 50, 50, 340, grid, "#f8fafc", "'Inter', sans-serif", "#38bdf8");

        } else if (style === "puzzlebook") {
            ctx.fillStyle = "#fdfbf7";
            ctx.fillRect(0, 0, 440, 440);

            ctx.fillStyle = "#2d3748";
            ctx.font = "bold 14px 'Times New Roman', serif";
            ctx.fillText("CHALLENGE 87 · EXPERT TIER", 20, 26);

            drawGridOnCanvas(ctx, 48, 48, 344, grid, "#2d3748", "'Times New Roman', serif");

        } else {
            ctx.fillStyle = "#18181b";
            ctx.fillRect(0, 0, 440, 440);

            ctx.fillStyle = "#ef4444";
            ctx.font = "bold 13px monospace";
            ctx.fillText("DIABOLICAL ESCARGOT · AI BENCHMARK", 20, 26);

            drawGridOnCanvas(ctx, 48, 48, 344, grid, "#f43f5e", "monospace", "#ef4444");
        }
    }

    function drawGridOnCanvas(ctx, ox, oy, size, grid, textColor, fontFace, accentBorder) {
        const step = size / 9;

        ctx.strokeStyle = accentBorder || textColor;
        ctx.lineWidth = 3;
        ctx.strokeRect(ox, oy, size, size);

        for (let i = 1; i < 9; i++) {
            ctx.lineWidth = (i % 3 === 0) ? 2.5 : 1;
            ctx.strokeStyle = (i % 3 === 0) ? (accentBorder || textColor) : "rgba(100, 116, 139, 0.45)";

            ctx.beginPath();
            ctx.moveTo(ox + i * step, oy);
            ctx.lineTo(ox + i * step, oy + size);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(ox, oy + i * step);
            ctx.lineTo(ox + size, oy + i * step);
            ctx.stroke();
        }

        ctx.fillStyle = textColor;
        ctx.font = `bold ${Math.floor(step * 0.55)}px ${fontFace}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (grid[r][c] !== 0) {
                    ctx.fillText(grid[r][c], ox + c * step + step / 2, oy + r * step + step / 2 + 1);
                }
            }
        }
    }

    function refreshGridDisplay() {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                updateCellDisplay(r, c);
            }
        }
    }

    function updateCellDisplay(r, c) {
        const cell = getCellElement(r, c);
        if (!cell) return;

        const valSpan = cell.querySelector(".cell-val");
        const candGrid = cell.querySelector(".sudoku-candidates-grid");
        const val = currentGrid[r][c];

        cell.className = "sudoku-cell";

        if (initialGrid[r][c] !== 0) {
            cell.classList.add("initial-clue");
        } else if (val !== 0) {
            cell.classList.add("ai-placed");
        }

        if (val !== 0) {
            valSpan.textContent = val;
            candGrid.style.display = "none";
        } else {
            valSpan.textContent = "";
            candGrid.style.display = showCandidates ? "grid" : "none";
        }
    }

    function getCandidates(r, c, g) {
        if (g[r][c] !== 0) return [];
        const used = new Set();
        for (let i = 0; i < 9; i++) {
            if (g[r][i] !== 0) used.add(g[r][i]);
            if (g[i][c] !== 0) used.add(g[i][c]);
        }
        const br = Math.floor(r / 3) * 3;
        const bc = Math.floor(c / 3) * 3;
        for (let dr = 0; dr < 3; dr++) {
            for (let dc = 0; dc < 3; dc++) {
                if (g[br + dr][bc + dc] !== 0) used.add(g[br + dr][bc + dc]);
            }
        }
        const cands = [];
        for (let n = 1; n <= 9; n++) {
            if (!used.has(n)) cands.push(n);
        }
        return cands;
    }

    function updateAllCandidates() {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                cellCandidates[r][c] = getCandidates(r, c, currentGrid);
            }
        }
    }

    function renderAllCandidates() {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const cell = getCellElement(r, c);
                if (!cell) continue;

                const candGrid = cell.querySelector(".sudoku-candidates-grid");
                candGrid.style.display = (showCandidates && currentGrid[r][c] === 0) ? "grid" : "none";

                const cands = cellCandidates[r][c] || [];
                const cSet = new Set(cands);

                cell.querySelectorAll(".candidate-num").forEach(cEl => {
                    const n = parseInt(cEl.dataset.num, 10);
                    if (cSet.has(n)) {
                        cEl.classList.remove("hidden");
                    } else {
                        cEl.classList.add("hidden");
                    }
                });
            }
        }
    }

    function updateRemainingMetric() {
        let count = 0;
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (currentGrid[r][c] === 0) count++;
            }
        }
        metricRemaining.textContent = count;
    }

    // Step-by-Step Pedagogical Solver Engine
    function prepareSolveSteps() {
        solveSteps = [];
        const g = initialGrid.map(row => [...row]);

        function findNakedSingle(grid) {
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    if (grid[r][c] === 0) {
                        const cands = getCandidates(r, c, grid);
                        if (cands.length === 1) {
                            return { r, c, val: cands[0], type: "naked_single" };
                        }
                    }
                }
            }
            return null;
        }

        function findHiddenSingle(grid) {
            for (let r = 0; r < 9; r++) {
                for (let n = 1; n <= 9; n++) {
                    let count = 0, lastC = -1;
                    for (let c = 0; c < 9; c++) {
                        if (grid[r][c] === n) { count = -1; break; }
                        if (grid[r][c] === 0 && getCandidates(r, c, grid).includes(n)) {
                            count++; lastC = c;
                        }
                    }
                    if (count === 1) return { r, c: lastC, val: n, type: "hidden_single", unit: `Row ${r + 1}` };
                }
            }
            for (let c = 0; c < 9; c++) {
                for (let n = 1; n <= 9; n++) {
                    let count = 0, lastR = -1;
                    for (let r = 0; r < 9; r++) {
                        if (grid[r][c] === n) { count = -1; break; }
                        if (grid[r][c] === 0 && getCandidates(r, c, grid).includes(n)) {
                            count++; lastR = r;
                        }
                    }
                    if (count === 1) return { r: lastR, c, val: n, type: "hidden_single", unit: `Column ${c + 1}` };
                }
            }
            for (let b = 0; b < 9; b++) {
                const br = Math.floor(b / 3) * 3;
                const bc = (b % 3) * 3;
                for (let n = 1; n <= 9; n++) {
                    let count = 0, lastR = -1, lastC = -1;
                    for (let dr = 0; dr < 3; dr++) {
                        for (let dc = 0; dc < 3; dc++) {
                            const r = br + dr, c = bc + dc;
                            if (grid[r][c] === n) { count = -1; break; }
                            if (grid[r][c] === 0 && getCandidates(r, c, grid).includes(n)) {
                                count++; lastR = r; lastC = c;
                            }
                        }
                        if (count === -1) break;
                    }
                    if (count === 1) return { r: lastR, c: lastC, val: n, type: "hidden_single", unit: `Box ${b + 1}` };
                }
            }
            return null;
        }

        function solveLoop(grid) {
            let progressed = true;
            while (progressed) {
                progressed = false;
                const ns = findNakedSingle(grid);
                if (ns) {
                    grid[ns.r][ns.c] = ns.val;
                    solveSteps.push(ns);
                    progressed = true;
                    continue;
                }
                const hs = findHiddenSingle(grid);
                if (hs) {
                    grid[hs.r][hs.c] = hs.val;
                    solveSteps.push(hs);
                    progressed = true;
                    continue;
                }
            }

            let empty = 0, minR = -1, minC = -1, minCands = null;
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    if (grid[r][c] === 0) {
                        empty++;
                        const cands = getCandidates(r, c, grid);
                        if (cands.length === 0) return false;
                        if (!minCands || cands.length < minCands.length) {
                            minCands = cands; minR = r; minC = c;
                        }
                    }
                }
            }
            if (empty === 0) return true;

            solveSteps.push({
                type: "branch_choice",
                r: minR, c: minC, candidates: minCands
            });

            for (const cand of minCands) {
                grid[minR][minC] = cand;
                solveSteps.push({
                    type: "guess",
                    r: minR, c: minC, val: cand
                });

                const clone = grid.map(row => [...row]);
                if (solveLoop(clone)) {
                    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) grid[r][c] = clone[r][c];
                    return true;
                }

                grid[minR][minC] = 0;
                solveSteps.push({
                    type: "backtrack",
                    r: minR, c: minC, val: cand
                });
            }
            return false;
        }

        solveLoop(g);
        currentStepIndex = 0;
    }

    function startSolve() {
        if (!initialGrid.some(row => row.some(value => value !== 0))) {
            addLog("system", "Enter the given digits or select a sample before solving. A reference photo is not automatically transcribed.");
            return;
        }
        if (solveSteps.length === 0) {
            prepareSolveSteps();
        }
        isSolving = true;
        isPaused = false;
        solveStartTime = Date.now();
        terminalPulse.classList.add("active");
        terminalStatus.textContent = "Solving Logic";
        updateControlsUI();
        addLog("system", `Beginning deduction stream (${solveSteps.length} planned operations)...`);
        runStepLoop();
    }

    function runStepLoop() {
        if (!isSolving || isPaused || isHoverPaused) return;

        if (currentStepIndex >= solveSteps.length) {
            finishSolve();
            return;
        }

        executeNextStep();
        solveTimer = setTimeout(runStepLoop, solveDelay);
    }

    function executeNextStep() {
        if (currentStepIndex >= solveSteps.length) {
            finishSolve();
            return;
        }

        const step = solveSteps[currentStepIndex];
        currentStepIndex++;

        // Clear previous cell highlights
        document.querySelectorAll(".sudoku-cell").forEach(cell => {
            cell.classList.remove("highlight-scan", "highlight-deduction", "highlight-backtrack");
        });

        const targetCell = getCellElement(step.r, step.c);
        const monologue = generateThoughtDialogue(step.type, step);

        // Update Active Thought Spotlight pinned at top of terminal flow!
        if (spotlightEl && spotlightQuote) {
            spotlightQuote.textContent = monologue;
            const r1 = step.r !== undefined ? step.r + 1 : "-";
            const c1 = step.c !== undefined ? step.c + 1 : "-";
            if (spotlightCoords) {
                spotlightCoords.textContent = (r1 !== "-") ? `Target: Cell (${r1}, ${c1})` : "Target: System";
            }
            if (spotlightTag) {
                const tagNames = {
                    naked_single: "Sole Candidate",
                    hidden_single: "Hidden Candidate",
                    branch_choice: "Branching Choice",
                    guess: "Testing Hypothesis",
                    backtrack: "Contradiction / Backtrack",
                    solved: "Solved Completely"
                };
                spotlightTag.textContent = tagNames[step.type] || step.type.toUpperCase();
            }

            // Brief pulse flash animation
            spotlightEl.classList.remove("flash-deduction", "flash-backtrack", "flash-branch");
            void spotlightEl.offsetWidth; // force reflow
            if (step.type === "backtrack") {
                spotlightEl.classList.add("flash-backtrack");
            } else if (step.type === "branch_choice" || step.type === "guess") {
                spotlightEl.classList.add("flash-branch");
            } else {
                spotlightEl.classList.add("flash-deduction");
            }
        }

        if (step.type === "naked_single" || step.type === "hidden_single" || step.type === "guess") {
            currentGrid[step.r][step.c] = step.val;
            deductionCount++;
            metricDeductions.textContent = deductionCount;

            if (targetCell) {
                targetCell.classList.add("highlight-deduction");
            }
            addLog(step.type, monologue);

        } else if (step.type === "backtrack") {
            currentGrid[step.r][step.c] = 0;
            backtrackCount++;
            metricBacktracks.textContent = backtrackCount;

            if (targetCell) {
                targetCell.classList.add("highlight-backtrack");
            }
            addLog("backtrack", monologue);

        } else if (step.type === "branch_choice") {
            if (targetCell) {
                targetCell.classList.add("highlight-scan");
            }
            addLog("branch_choice", monologue);
        }

        updateCellDisplay(step.r, step.c);
        updateAllCandidates();
        renderAllCandidates();
        updateRemainingMetric();

        const elapsed = ((Date.now() - (solveStartTime || Date.now())) / 1000).toFixed(1);
        metricTime.textContent = elapsed + "s";
    }

    function pauseSolve() {
        isPaused = true;
        isHoverPaused = false;
        if (mindBubble) mindBubble.classList.remove("hover-paused");
        clearTimeout(solveTimer);
        terminalPulse.classList.remove("active");
        terminalStatus.textContent = "Paused";
        updateControlsUI();
        updateMindBubble("Paused", `"Taking a breather! Hit 'Resume' or 'Step' whenever you want me to keep going."`);
        addLog("system", "Reasoning paused by user.");
    }

    function resumeSolve() {
        isPaused = false;
        terminalPulse.classList.add("active");
        terminalStatus.textContent = "Solving Logic";
        updateControlsUI();
        addLog("system", "Resuming deduction stream...");
        runStepLoop();
    }

    function finishSolve() {
        isSolving = false;
        isPaused = false;
        clearTimeout(solveTimer);
        terminalPulse.classList.remove("active");
        terminalStatus.textContent = "Solved";
        updateControlsUI();

        document.querySelectorAll(".sudoku-cell").forEach(cell => {
            cell.classList.remove("highlight-scan", "highlight-deduction", "highlight-backtrack");
        });

        const elapsed = ((Date.now() - solveStartTime) / 1000).toFixed(2);
        metricTime.textContent = elapsed + "s";
        const victoryMsg = generateThoughtDialogue("solved", {});
        addLog("solved", victoryMsg);
        updateMindBubble("Solved", victoryMsg);
    }

    function resetBoard() {
        clearTimeout(solveTimer);
        resetState();
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                currentGrid[r][c] = initialGrid[r][c];
            }
        }
        refreshGridDisplay();
        updateAllCandidates();
        renderAllCandidates();
        updateRemainingMetric();
        addLog("system", "Board reset to initial clues.");
        updateMindBubble("Reset", `"Board reset to the start! Ready whenever you are."`);
    }

    function clearBoard() {
        clearTimeout(solveTimer);
        resetState();
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                initialGrid[r][c] = 0;
                currentGrid[r][c] = 0;
            }
        }
        refreshGridDisplay();
        updateAllCandidates();
        renderAllCandidates();
        updateRemainingMetric();
        addLog("system", "Grid cleared. Manually enter numbers or upload an image.");
        updateMindBubble("Cleared", `"Blank slate! Feel free to click cells and type your own numbers, or drop an image above."`);
    }

    function resetState() {
        isSolving = false;
        isPaused = false;
        isHoverPaused = false;
        if (mindBubble) mindBubble.classList.remove("hover-paused");
        solveSteps = [];
        currentStepIndex = 0;
        deductionCount = 0;
        backtrackCount = 0;
        metricDeductions.textContent = "0";
        metricBacktracks.textContent = "0";
        metricTime.textContent = "0.0s";
        terminalPulse.classList.remove("active");
        terminalStatus.textContent = "Idle";
        updateControlsUI();
    }

    function updateControlsUI() {
        if (!isSolving) {
            btnPlay.innerHTML = '<span aria-hidden="true">&#9654;</span> Start Solving';
            btnPlay.classList.add("sudoku-btn-primary");
            btnPlay.classList.remove("sudoku-btn-secondary");
        } else if (isPaused) {
            btnPlay.innerHTML = '<span aria-hidden="true">&#9654;</span> Resume';
            btnPlay.classList.add("sudoku-btn-primary");
            btnPlay.classList.remove("sudoku-btn-secondary");
        } else {
            btnPlay.innerHTML = '<span aria-hidden="true">&#10074;&#10074;</span> Pause';
            btnPlay.classList.remove("sudoku-btn-primary");
            btnPlay.classList.add("sudoku-btn-secondary");
        }
    }

    function updateMindBubble(state, text) {
        if (mindState) mindState.textContent = state;
        if (mindText) mindText.textContent = text;
        if (mindBubble) {
            mindBubble.classList.add("highlight");
            setTimeout(() => mindBubble.classList.remove("highlight"), 350);
        }
    }

    function addLog(tag, message) {
        // Remove previous latest active styling
        document.querySelectorAll(".log-entry.active-latest").forEach(el => el.classList.remove("active-latest"));

        const entry = document.createElement("div");
        entry.className = "log-entry active-latest";

        const meta = document.createElement("div");
        meta.className = "log-meta";

        const tagDisplayMap = {
            naked_single: "sole candidate",
            hidden_single: "hidden candidate",
            branch_choice: "branch choice",
            backtrack: "backtrack",
            system: "system",
            guess: "hypothesis",
            solved: "solved"
        };
        const displayTag = tagDisplayMap[tag] || tag.replace(/_/g, " ");

        const badge = document.createElement("span");
        badge.className = `log-tag ${tag}`;
        badge.textContent = displayTag;

        const time = document.createElement("span");
        time.className = "log-time";
        const now = new Date();
        time.textContent = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

        meta.appendChild(badge);
        meta.appendChild(time);

        const text = document.createElement("div");
        text.className = "log-text";
        text.textContent = message;

        entry.appendChild(meta);
        entry.appendChild(text);
        logFeed.appendChild(entry);

        // Guaranteed auto-scroll to the bottom of the thought stream!
        requestAnimationFrame(() => {
            logFeed.scrollTop = logFeed.scrollHeight;
            entry.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });

        // Also update Solver Mind Bubble directly above the grid
        const cleanState = displayTag.toUpperCase();
        updateMindBubble(cleanState, message);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
