const DOWNLOADS_BASE = "../../image_folder/";
const GAME_ROOM_BG_FILE = "game_room.jpg"; // Downloads хавтас дахь өрөөний зургийн нэр

const ENHIN_DIALOGUE = [
    { speaker: "Enhjin", text: "wassup adai", bg: "enhjin_shiree.jpeg" },
    { speaker: "Эмч", text: "yu baina", bg: "huu.jpg" },
    { speaker: "Enhjin", text: "yeooo enhjieen chinii vs yostoi gooy ymaa svrleg baina jinhen alphawolf", bg: "enhjin_shiree.jpeg" },
    { speaker: "Эмч", text: "tegeed hvn icheegeed baidag yum tegwel adai ta nadad ene togloomiig dawaad uguuch", bg: "huu.jpg" }
];

const NEXT_CHARACTER_HUVIA = {
    name: "Huvia",
    img: "huvia.gif",
    roomImg: "huvia_shiree.jpeg"
};

// Зөв бодогдсон 9x9 Sudoku самбар (81 нүд)
const SUDOKU_9X9_SOLUTION = [
    5, 3, 4, 6, 7, 8, 9, 1, 2,
    6, 7, 2, 1, 9, 5, 3, 4, 8,
    1, 9, 8, 3, 4, 2, 5, 6, 7,
    8, 5, 9, 7, 6, 1, 4, 2, 3,
    4, 2, 6, 8, 5, 3, 7, 9, 1,
    7, 1, 3, 9, 2, 4, 8, 5, 6,
    9, 6, 1, 5, 3, 7, 2, 8, 4,
    2, 8, 7, 4, 1, 9, 6, 3, 5,
    3, 4, 5, 2, 8, 6, 1, 7, 9
];

// Тоглогчид өгөгдөх 9x9 Sudoku эхлэл (0 = хоосон бөглөх нүд)
const SUDOKU_9X9_PUZZLE = [
    5, 3, 0, 0, 7, 0, 0, 0, 0,
    6, 0, 0, 1, 9, 5, 0, 0, 0,
    0, 9, 8, 0, 0, 0, 0, 6, 0,
    8, 0, 0, 0, 6, 0, 0, 0, 3,
    4, 0, 0, 8, 0, 3, 0, 0, 1,
    7, 0, 0, 0, 2, 0, 0, 0, 6,
    0, 6, 0, 0, 0, 0, 2, 8, 0,
    0, 0, 0, 4, 1, 9, 0, 0, 5,
    0, 0, 0, 0, 8, 0, 0, 7, 9
];

let currentLineIndex = 0;
let sudoku9Values = [...SUDOKU_9X9_PUZZLE];

function setRoomBackground(filename) {
    const bgEl = document.getElementById("enhjinRoomBg");
    if (!bgEl || !filename) return;
    bgEl.src = DOWNLOADS_BASE + encodeURIComponent(filename);
}

function initEnhjinStory() {
    setRoomBackground("enhjin_shiree.jpeg");
    renderEnhjinLine();
}

function moveToHuviaStory() {
    try {
        localStorage.setItem("selectedDoctor", JSON.stringify(NEXT_CHARACTER_HUVIA));
        localStorage.setItem("resumeDoctorStory", "true");
    } catch (e) {
        // localStorage хандах боломжгүй үед алдаа гаргахгүй
    }

    window.location.href = "../../index.html";
}

function renderEnhjinLine() {
    const speakerEl = document.getElementById("enhjin-speaker");
    const textEl = document.getElementById("enhjin-text");
    const dialogueBox = document.getElementById("enhjin-dialogue-box");

    if (currentLineIndex >= ENHIN_DIALOGUE.length) {
        if (dialogueBox) dialogueBox.classList.add("hidden");
        startWin98SudokuGame();
        return;
    }

    const line = ENHIN_DIALOGUE[currentLineIndex];
    if (line.bg) {
        setRoomBackground(line.bg);
    }
    if (speakerEl) speakerEl.textContent = line.speaker;
    if (textEl) textEl.textContent = line.text;
}

document.getElementById("enhjin-dialogue-box")?.addEventListener("click", () => {
    if (currentLineIndex < ENHIN_DIALOGUE.length) {
        currentLineIndex++;
        renderEnhjinLine();
    }
});

/* ==========================================
   WINDOWS 98 ЗАГВАРТАЙ 9×9 SUDOKU ЦОНХ
========================================== */

function ensureWin98SudokuUI() {
    const wrapper = document.getElementById("enhjin-extra-wrapper");
    if (!wrapper) return;

    const bgEl = document.getElementById("enhjinRoomBg");
    if (bgEl && GAME_ROOM_BG_FILE) {
        bgEl.src = DOWNLOADS_BASE + encodeURIComponent(GAME_ROOM_BG_FILE);
        bgEl.style.objectFit = "cover";
        bgEl.style.filter = "brightness(0.75)";
    }

    wrapper.style.background = "rgba(0, 0, 0, 0.35)";

    let panel = document.getElementById("win98-sudoku-panel");
    if (!panel) {
        panel = document.createElement("div");
        panel.id = "win98-sudoku-panel";
        panel.style.cssText = `
            width: min(94%, 430px);
            max-height: 92vh;
            overflow-y: auto;
            padding: 3px;
            background: #c0c0c0;
            border-top: 2px solid #ffffff;
            border-left: 2px solid #ffffff;
            border-right: 2px solid #404040;
            border-bottom: 2px solid #404040;
            box-shadow: 2px 2px 0 #000000, 6px 8px 20px rgba(0, 0, 0, 0.6);
            font-family: "MS Sans Serif", Tahoma, Arial, sans-serif;
            color: #000000;
            text-align: center;
        `;

        const titleBar = document.createElement("div");
        titleBar.style.cssText = `
            background: linear-gradient(90deg, #000080, #1084d0);
            color: #ffffff;
            padding: 3px 6px;
            font-size: 12px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: space-between;
            user-select: none;
        `;

        const titleText = document.createElement("span");
        titleText.textContent = "SUDOKU98.EXE — Enhjin 9×9 Sudoku";

        const resetTopBtn = document.createElement("button");
        resetTopBtn.type = "button";
        resetTopBtn.textContent = "↻";
        resetTopBtn.title = "Дахин эхлүүлэх";
        resetTopBtn.style.cssText = `
            width: 16px;
            height: 14px;
            line-height: 11px;
            font-size: 11px;
            font-weight: bold;
            background: #c0c0c0;
            color: #000000;
            border-top: 1px solid #ffffff;
            border-left: 1px solid #ffffff;
            border-right: 1px solid #404040;
            border-bottom: 1px solid #404040;
            cursor: pointer;
            padding: 0;
        `;
        resetTopBtn.addEventListener("click", resetSudoku9Inputs);

        titleBar.appendChild(titleText);
        titleBar.appendChild(resetTopBtn);

        const bodyBox = document.createElement("div");
        bodyBox.style.cssText = `padding: 10px;`;

        const infoBar = document.createElement("div");
        infoBar.textContent = "Мөр, багана болон 3×3 нүд бүрд 1–9 тоог давхцуулахгүй бөглөнө үү.";
        infoBar.style.cssText = `
            padding: 6px 8px;
            margin-bottom: 10px;
            font-size: 12px;
            font-weight: bold;
            background: #dfdfdf;
            color: #000000;
            border-top: 2px solid #808080;
            border-left: 2px solid #808080;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
        `;

        const sudokuGrid = document.createElement("div");
        sudokuGrid.id = "win98-sudoku-grid";
        sudokuGrid.style.cssText = `
            display: grid;
            grid-template-columns: repeat(9, 1fr);
            gap: 2px;
            width: min(100%, 360px);
            margin: 0 auto 10px auto;
            padding: 6px;
            background: #808080;
            border-top: 2px solid #404040;
            border-left: 2px solid #404040;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
        `;

        for (let idx = 0; idx < 81; idx++) {
            const cellInput = document.createElement("input");
            cellInput.type = "text";
            cellInput.maxLength = 1;
            cellInput.dataset.sudokuIdx = String(idx);

            const isFixed = SUDOKU_9X9_PUZZLE[idx] !== 0;
            const row = Math.floor(idx / 9);
            const col = idx % 9;
            const borderRight = (col === 2 || col === 5) ? "2px solid #000080" : "1px solid #808080";
            const borderBottom = (row === 2 || row === 5) ? "2px solid #000080" : "1px solid #808080";

            cellInput.style.cssText = `
                width: 100%;
                aspect-ratio: 1 / 1;
                text-align: center;
                font-size: 14px;
                font-weight: bold;
                font-family: Tahoma, Arial, sans-serif;
                border-top: 1px solid #404040;
                border-left: 1px solid #404040;
                border-right: ${borderRight};
                border-bottom: ${borderBottom};
                background: ${isFixed ? "#dcdcdc" : "#ffffff"};
                color: ${isFixed ? "#000080" : "#000000"};
                outline: none;
            `;

            if (isFixed) {
                cellInput.value = String(SUDOKU_9X9_PUZZLE[idx]);
                cellInput.readOnly = true;
            } else {
                cellInput.addEventListener("input", () => {
                    const cleaned = cellInput.value.replace(/[^1-9]/g, "");
                    cellInput.value = cleaned;
                    sudoku9Values[idx] = cleaned ? Number(cleaned) : 0;
                    cellInput.style.background = "#ffffff";
                    cellInput.style.color = "#000000";
                });
            }

            sudokuGrid.appendChild(cellInput);
        }

        const btnRow = document.createElement("div");
        btnRow.style.cssText = `
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-bottom: 10px;
        `;

        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.id = "win98-sudoku-check";
        checkBtn.textContent = "Шалгах";
        checkBtn.style.cssText = `
            padding: 6px 16px;
            font-size: 12px;
            font-weight: bold;
            background: #c0c0c0;
            color: #000000;
            border-top: 2px solid #ffffff;
            border-left: 2px solid #ffffff;
            border-right: 2px solid #404040;
            border-bottom: 2px solid #404040;
            cursor: pointer;
        `;
        checkBtn.addEventListener("click", handleSudoku9Submit);

        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.id = "win98-sudoku-clear";
        clearBtn.textContent = "Цэвэрлэх";
        clearBtn.style.cssText = `
            padding: 6px 14px;
            font-size: 12px;
            font-weight: bold;
            background: #c0c0c0;
            color: #000000;
            border-top: 2px solid #ffffff;
            border-left: 2px solid #ffffff;
            border-right: 2px solid #404040;
            border-bottom: 2px solid #404040;
            cursor: pointer;
        `;
        clearBtn.addEventListener("click", resetSudoku9Inputs);

        btnRow.appendChild(checkBtn);
        btnRow.appendChild(clearBtn);

        const statusBar = document.createElement("div");
        statusBar.id = "win98-sudoku-status";
        statusBar.textContent = "Хоосон нүднүүдэд 1–9 тоо оруулаад 'Шалгах' дарна уу.";
        statusBar.style.cssText = `
            padding: 6px 8px;
            font-size: 12px;
            font-weight: bold;
            background: #c0c0c0;
            color: #000000;
            border-top: 2px solid #808080;
            border-left: 2px solid #808080;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
            min-height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        bodyBox.appendChild(infoBar);
        bodyBox.appendChild(sudokuGrid);
        bodyBox.appendChild(btnRow);
        bodyBox.appendChild(statusBar);

        panel.appendChild(titleBar);
        panel.appendChild(bodyBox);
        wrapper.appendChild(panel);
    }

    wrapper.classList.remove("hidden");
}

function resetSudoku9Inputs() {
    sudoku9Values = [...SUDOKU_9X9_PUZZLE];
    const grid = document.getElementById("win98-sudoku-grid");
    const statusBar = document.getElementById("win98-sudoku-status");
    if (!grid) return;

    grid.querySelectorAll("[data-sudoku-idx]").forEach(el => {
        const idx = Number(el.dataset.sudokuIdx);
        const isFixed = SUDOKU_9X9_PUZZLE[idx] !== 0;
        if (isFixed) {
            el.value = String(SUDOKU_9X9_PUZZLE[idx]);
            el.style.background = "#dcdcdc";
            el.style.color = "#000080";
        } else {
            el.value = "";
            el.style.background = "#ffffff";
            el.style.color = "#000000";
        }
    });

    if (statusBar) {
        statusBar.style.color = "#000000";
        statusBar.textContent = "Самбар цэвэрлэгдлээ. 1–9 тоог оруулна уу.";
    }
}

function isValidSudoku9Board(board) {
    if (!Array.isArray(board) || board.length !== 81) return false;
    for (let i = 0; i < 81; i++) {
        if (board[i] !== SUDOKU_9X9_SOLUTION[i]) return false;
    }
    return true;
}

function handleSudoku9Submit() {
    const statusBar = document.getElementById("win98-sudoku-status");
    const grid = document.getElementById("win98-sudoku-grid");

    if (grid) {
        grid.querySelectorAll("[data-sudoku-idx]").forEach(el => {
            const idx = Number(el.dataset.sudokuIdx);
            const num = parseInt(el.value, 10);
            sudoku9Values[idx] = (!isNaN(num) && num >= 1 && num <= 9) ? num : 0;
        });
    }

    if (!isValidSudoku9Board(sudoku9Values)) {
        if (grid) {
            grid.querySelectorAll("[data-sudoku-idx]").forEach(el => {
                const idx = Number(el.dataset.sudokuIdx);
                if (SUDOKU_9X9_PUZZLE[idx] === 0) {
                    const val = sudoku9Values[idx];
                    if (val === 0) {
                        el.style.background = "#fff3cd";
                        el.style.color = "#000000";
                    } else if (val !== SUDOKU_9X9_SOLUTION[idx]) {
                        el.style.background = "#f8d7da";
                        el.style.color = "#800020";
                    } else {
                        el.style.background = "#d4edda";
                        el.style.color = "#000000";
                    }
                }
            });
        }

        if (statusBar) {
            statusBar.style.color = "#800020";
            statusBar.textContent = "Бүрэн эсвэл зөв биш байна. Ягаан/шар нүднүүдийг шалгана уу.";
        }
        return;
    }

    if (statusBar) {
        statusBar.style.color = "#000080";
        statusBar.textContent = "Зөв бөглөлөө! Huvia рүү шилжиж байна...";
    }

    setTimeout(moveToHuviaStory, 1000);
}

function startWin98SudokuGame() {
    sudoku9Values = [...SUDOKU_9X9_PUZZLE];
    ensureWin98SudokuUI();
    resetSudoku9Inputs();
}

window.addEventListener("load", initEnhjinStory);