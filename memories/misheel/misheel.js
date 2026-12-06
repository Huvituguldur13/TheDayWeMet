const DOWNLOADS_BASE = "../../image_folder/";

// Та Downloads хавтас дотор тэр GIF-ээ ямар нэрээр хадгалсан бол эхэнд нь бичээрэй
const VICTORY_CELEBRATION_GIF_NAMES = [
    "misheel.gif",
    "file_000000006c608206a2fab851bcf2d0b3.gif",
    "file_000000006c608206a2fab851bcf2d0b3_2.gif",
    "bayar.gif",
    "emch_bayar.gif"
];

const MISHEEL_DIALOGUE = [
    { speaker: "Misheel", text: "hi", bg: "misheel_shiree.jpeg" },
    { speaker: "Odnoo", text: "hi, yu hiij ywaan", bg: "huu.jpg" },
    { speaker: "Misheel", text: "yu ch hiij ywaagvi, taniig ergej baina", bg: "misheel_shiree.jpeg" },
    { speaker: "Odnoo", text: "haha", bg: "huu.jpg" },
    { speaker: "Odnoo", text: "huurhun tsarai gargah", bg: "huu.jpg" },
    { speaker: "Odnoo", text: "....misheelee..................", bg: "huu.jpg" },
    { speaker: "Odnoo", text: "chi yagaad namaig huurhun gej helehgvi baina ?", bg: "huu.jpg" },
    { speaker: "Misheel", text: "haha huurhun baina 2laa x o togloy", bg: "misheel_shiree.jpeg" }
];

const NEXT_CHARACTER_ENHJIN = {
    name: "Enhjin",
    img: "enhjin.gif",
    roomImg: "enhjin_shiree.jpeg"
};

let currentLineIndex = 0;
let xoStartedOnce = false;

let xoBoard = Array(9).fill(null);
let xoCurrentTurn = "X"; // "X" = Эмч, "O" = Misheel
let xoGameOver = false;
let misheelMoveTimer = null;
let nextCharTimer = null;
let fireworkRafId = null;
let fireworkBurstTimer = null;
let fireworkResizeHandler = null;

const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function setRoomBackground(filename) {
    const bgEl = document.getElementById("misheelRoomBg");
    if (!bgEl || !filename) return;
    bgEl.src = DOWNLOADS_BASE + encodeURIComponent(filename);
}

function initMisheelStory() {
    setRoomBackground("misheel_shiree.jpeg");
    renderMisheelLine();
}

function renderMisheelLine() {
    const speakerEl = document.getElementById("misheel-speaker");
    const textEl = document.getElementById("misheel-text");
    const dialogueBox = document.getElementById("misheel-dialogue-box");

    if (currentLineIndex >= MISHEEL_DIALOGUE.length) {
        if (dialogueBox) dialogueBox.classList.add("hidden");
        if (!xoStartedOnce) {
            xoStartedOnce = true;
            startDoctorVsMisheelGame();
        }
        return;
    }

    const line = MISHEEL_DIALOGUE[currentLineIndex];
    if (line.bg) {
        setRoomBackground(line.bg);
    }
    if (speakerEl) speakerEl.textContent = line.speaker;
    if (textEl) textEl.textContent = line.text;
}

document.getElementById("misheel-dialogue-box")?.addEventListener("click", () => {
    if (xoStartedOnce) return;
    if (currentLineIndex < MISHEEL_DIALOGUE.length) {
        currentLineIndex++;
        renderMisheelLine();
    }
});

/* ==========================================
   НОСТАЛЖИК WINDOWS 98 ЗАГВАРТАЙ X-O ЦОНХ
========================================== */

function ensureXoBoardUI() {
    const xoWrapper = document.getElementById("misheel-xo-wrapper");
    if (!xoWrapper) return null;

    const iframe = document.getElementById("xoFrame");
    if (iframe) iframe.classList.add("hidden");

    xoWrapper.style.background = "rgba(0, 0, 0, 0.35)";

    let panel = document.getElementById("doctor-xo-panel");
    if (!panel) {
        panel = document.createElement("div");
        panel.id = "doctor-xo-panel";
        panel.style.cssText = `
            width: min(92%, 390px);
            padding: 3px;
            background: #c0c0c0;
            border-top: 2px solid #ffffff;
            border-left: 2px solid #ffffff;
            border-right: 2px solid #404040;
            border-bottom: 2px solid #404040;
            box-shadow: 2px 2px 0 #000000, 6px 8px 20px rgba(0, 0, 0, 0.55);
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
        titleText.textContent = "XO_GAME.EXE — Эмч (X) vs Misheel (O)";

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "×";
        closeBtn.title = "Дахин эхлүүлэх";
        closeBtn.style.cssText = `
            width: 16px;
            height: 14px;
            line-height: 11px;
            font-size: 12px;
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
        closeBtn.addEventListener("click", startDoctorVsMisheelGame);

        titleBar.appendChild(titleText);
        titleBar.appendChild(closeBtn);

        const bodyBox = document.createElement("div");
        bodyBox.style.cssText = `padding: 12px;`;

        const playersBar = document.createElement("div");
        playersBar.style.cssText = `
            display: flex;
            justify-content: space-between;
            gap: 8px;
            margin-bottom: 10px;
            font-size: 12px;
            font-weight: bold;
        `;

        const p1Badge = document.createElement("div");
        p1Badge.textContent = "X : Эмч";
        p1Badge.style.cssText = `
            flex: 1;
            padding: 5px 8px;
            background: #dfdfdf;
            color: #800020;
            border-top: 2px solid #808080;
            border-left: 2px solid #808080;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
        `;

        const p2Badge = document.createElement("div");
        p2Badge.textContent = "O : Misheel";
        p2Badge.style.cssText = `
            flex: 1;
            padding: 5px 8px;
            background: #dfdfdf;
            color: #000080;
            border-top: 2px solid #808080;
            border-left: 2px solid #808080;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
        `;

        playersBar.appendChild(p1Badge);
        playersBar.appendChild(p2Badge);

        const grid = document.createElement("div");
        grid.id = "doctor-xo-grid";
        grid.style.cssText = `
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 6px;
            padding: 8px;
            background: #808080;
            border-top: 2px solid #404040;
            border-left: 2px solid #404040;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
        `;

        for (let i = 0; i < 9; i++) {
            const cell = document.createElement("button");
            cell.type = "button";
            cell.dataset.index = i;
            cell.style.cssText = `
                aspect-ratio: 1 / 1;
                background: #c0c0c0;
                color: #000000;
                border-top: 2px solid #ffffff;
                border-left: 2px solid #ffffff;
                border-right: 2px solid #404040;
                border-bottom: 2px solid #404040;
                font-family: Tahoma, Arial, sans-serif;
                font-size: 30px;
                font-weight: bold;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                user-select: none;
            `;
            cell.addEventListener("click", () => handleDoctorCellClick(i));
            grid.appendChild(cell);
        }

        const status = document.createElement("div");
        status.id = "doctor-xo-status";
        status.style.cssText = `
            margin-top: 10px;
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

        const restartBtn = document.createElement("button");
        restartBtn.type = "button";
        restartBtn.id = "doctor-xo-restart";
        restartBtn.textContent = "Дахин тоглох";
        restartBtn.className = "hidden";
        restartBtn.style.cssText = `
            margin-top: 10px;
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
        restartBtn.addEventListener("click", startDoctorVsMisheelGame);

        bodyBox.appendChild(playersBar);
        bodyBox.appendChild(grid);
        bodyBox.appendChild(status);
        bodyBox.appendChild(restartBtn);

        panel.appendChild(titleBar);
        panel.appendChild(bodyBox);
        xoWrapper.appendChild(panel);
    }

    xoWrapper.classList.remove("hidden");
    return panel;
}

/* ==========================================
   WINDOWS 98 БАЯРЫН ЦОНХ + ЗӨӨЛӨН САЛЮТ
========================================== */

function stopFireworks() {
    if (fireworkRafId !== null) {
        cancelAnimationFrame(fireworkRafId);
        fireworkRafId = null;
    }
    if (fireworkBurstTimer !== null) {
        clearInterval(fireworkBurstTimer);
        fireworkBurstTimer = null;
    }
    if (fireworkResizeHandler !== null) {
        window.removeEventListener("resize", fireworkResizeHandler);
        fireworkResizeHandler = null;
    }
}

function startFireworksCanvas(canvas) {
    stopFireworks();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = [
        "#ff5c8a",
        "#ffd166",
        "#06d6a0",
        "#4ea8de",
        "#c77dff",
        "#ff9f1c",
        "#a8e6cf",
        "#ffffff"
    ];
    const particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    fireworkResizeHandler = resizeCanvas;
    window.addEventListener("resize", fireworkResizeHandler);

    function spawnBurst(cx, cy) {
        const count = 38;
        const burstColor = palette[Math.floor(Math.random() * palette.length)];

        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
            const speed = 1.1 + Math.random() * 2.8;
            const useAccent = Math.random() < 0.3;
            particles.push({
                x: cx,
                y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                gravity: 0.028,
                drag: 0.989,
                alpha: 1,
                decay: 0.0055 + Math.random() * 0.0045,
                size: 2.2 + Math.random() * 2.6,
                color: useAccent ? palette[Math.floor(Math.random() * palette.length)] : burstColor,
                twinkle: Math.random() < 0.35
            });
        }
    }

    resizeCanvas();
    spawnBurst(canvas.width * 0.25, canvas.height * 0.34);
    spawnBurst(canvas.width * 0.75, canvas.height * 0.34);

    fireworkBurstTimer = setInterval(() => {
        spawnBurst(
            canvas.width * (0.16 + Math.random() * 0.68),
            canvas.height * (0.18 + Math.random() * 0.45)
        );
    }, 560);

    function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.vx *= p.drag;
            p.vy = p.vy * p.drag + p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                particles.splice(i, 1);
                continue;
            }

            const flicker = p.twinkle ? (0.78 + 0.22 * Math.sin(Date.now() * 0.012 + i)) : 1;

            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha * flicker);
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 7;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        fireworkRafId = requestAnimationFrame(tick);
    }

    fireworkRafId = requestAnimationFrame(tick);
}

// Таны илгээсэн бор долгионтой үстэй, цагаан цамц, хар өмдтэй pixel art дүрийг SVG data URL болгож нөөцөд хадгалсан
function createFallbackPixelCharacterDataUrl() {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128" shape-rendering="crispEdges">
        <rect width="64" height="64" fill="#ffffff"/>
        <!-- Бор долгионтой үс (ар тал) -->
        <rect x="20" y="6" width="24" height="6" fill="#4a2e1b"/>
        <rect x="16" y="10" width="32" height="8" fill="#5c3a21"/>
        <rect x="14" y="18" width="36" height="16" fill="#4a2e1b"/>
        <rect x="12" y="24" width="6" height="14" fill="#5c3a21"/>
        <rect x="46" y="24" width="6" height="14" fill="#5c3a21"/>
        <rect x="14" y="34" width="6" height="6" fill="#3b2314"/>
        <rect x="44" y="34" width="6" height="6" fill="#3b2314"/>
        <!-- Нүүр -->
        <rect x="20" y="14" width="24" height="18" fill="#ffd8be"/>
        <!-- Урд талын үс -->
        <rect x="20" y="12" width="24" height="5" fill="#5c3a21"/>
        <rect x="18" y="15" width="6" height="7" fill="#4a2e1b"/>
        <rect x="38" y="15" width="6" height="6" fill="#4a2e1b"/>
        <!-- Нүд болон хацар -->
        <rect x="24" y="22" width="4" height="5" fill="#18181b"/>
        <rect x="36" y="22" width="4" height="5" fill="#18181b"/>
        <rect x="25" y="23" width="1" height="2" fill="#ffffff"/>
        <rect x="37" y="23" width="1" height="2" fill="#ffffff"/>
        <rect x="21" y="27" width="3" height="2" fill="#f9a8d4"/>
        <rect x="40" y="27" width="3" height="2" fill="#f9a8d4"/>
        <!-- Инээмсэглэл -->
        <rect x="30" y="29" width="4" height="1" fill="#be123c"/>
        <!-- Цагаан цамц -->
        <rect x="28" y="32" width="8" height="3" fill="#ffd8be"/>
        <rect x="20" y="35" width="24" height="10" fill="#f8fafc"/>
        <rect x="31" y="35" width="2" height="10" fill="#cbd5e1"/>
        <!-- Ханцуй болон гар -->
        <rect x="15" y="36" width="5" height="8" fill="#f8fafc"/>
        <rect x="44" y="36" width="5" height="8" fill="#f8fafc"/>
        <rect x="15" y="44" width="5" height="4" fill="#ffd8be"/>
        <rect x="44" y="44" width="5" height="4" fill="#ffd8be"/>
        <!-- Хар өргөн өмд -->
        <rect x="21" y="45" width="22" height="11" fill="#18181b"/>
        <rect x="31" y="49" width="2" height="7" fill="#09090b"/>
        <!-- Цагаан/хар пүүз -->
        <rect x="20" y="56" width="9" height="4" fill="#ffffff"/>
        <rect x="20" y="59" width="9" height="1" fill="#18181b"/>
        <rect x="35" y="56" width="9" height="4" fill="#ffffff"/>
        <rect x="35" y="59" width="9" height="1" fill="#18181b"/>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function loadCelebrationGifWithFallback(gifImg) {
    if (!gifImg) return;

    const candidates = [];
    for (const name of VICTORY_CELEBRATION_GIF_NAMES) {
        candidates.push(DOWNLOADS_BASE + encodeURIComponent(name));
        candidates.push(DOWNLOADS_BASE + name);
        candidates.push("./" + encodeURIComponent(name));
        candidates.push("../enhjin/" + encodeURIComponent(name));
    }
    candidates.push(createFallbackPixelCharacterDataUrl());

    let idx = 0;
    gifImg.style.display = "block";

    gifImg.onerror = () => {
        idx++;
        if (idx < candidates.length) {
            gifImg.src = candidates[idx];
        }
    };

    gifImg.src = candidates[0];
}

function showVictoryFireworksTransition(onComplete) {
    let overlay = document.getElementById("victory-fireworks-overlay");
    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "victory-fireworks-overlay";
        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 20px;
            background: rgba(0, 0, 0, 0.58);
            font-family: "MS Sans Serif", Tahoma, Arial, sans-serif;
            color: #000000;
            text-align: center;
            opacity: 0;
            transition: opacity 0.4s ease;
            overflow: hidden;
        `;

        const canvas = document.createElement("canvas");
        canvas.id = "victory-fireworks-canvas";
        canvas.style.cssText = `
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;

        const win98Window = document.createElement("div");
        win98Window.style.cssText = `
            position: relative;
            z-index: 2;
            width: min(92%, 440px);
            padding: 3px;
            background: #c0c0c0;
            border-top: 2px solid #ffffff;
            border-left: 2px solid #ffffff;
            border-right: 2px solid #404040;
            border-bottom: 2px solid #404040;
            box-shadow: 2px 2px 0 #000000, 8px 10px 24px rgba(0, 0, 0, 0.65);
        `;

        const winTitleBar = document.createElement("div");
        winTitleBar.style.cssText = `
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

        const winTitleText = document.createElement("span");
        winTitleText.textContent = "VICTORY.EXE — STAGE 01 COMPLETE";

        const winBtnBox = document.createElement("div");
        winBtnBox.style.cssText = `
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
        `;
        winBtnBox.textContent = "★";

        winTitleBar.appendChild(winTitleText);
        winTitleBar.appendChild(winBtnBox);

        const winBody = document.createElement("div");
        winBody.style.cssText = `
            padding: 14px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
        `;

        const gifFrame = document.createElement("div");
        gifFrame.style.cssText = `
            width: 132px;
            height: 132px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #ffffff;
            padding: 6px;
            border-top: 2px solid #808080;
            border-left: 2px solid #808080;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
        `;

        const gifImg = document.createElement("img");
        gifImg.id = "victory-celebration-gif";
        gifImg.alt = "Баяр хүргэе GIF";
        gifImg.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: contain;
        `;

        gifFrame.appendChild(gifImg);

        const titleText = document.createElement("div");
        titleText.textContent = "БАЯР ХҮРГЭЕ! ТА ЭХНИЙ ҮЕИЙГ ДАВЛАА";
        titleText.style.cssText = `
            font-size: 16px;
            font-weight: bold;
            color: #000080;
            line-height: 1.4;
        `;

        const statusBar = document.createElement("div");
        statusBar.textContent = "LEVEL 2 — ENHJIN-ИЙ НУУЦ ӨРӨӨ РҮҮ ШИЛЖИЖ БАЙНА...";
        statusBar.style.cssText = `
            width: 100%;
            padding: 6px 8px;
            font-size: 12px;
            font-weight: bold;
            color: #000000;
            background: #dfdfdf;
            border-top: 2px solid #808080;
            border-left: 2px solid #808080;
            border-right: 2px solid #ffffff;
            border-bottom: 2px solid #ffffff;
        `;

        winBody.appendChild(gifFrame);
        winBody.appendChild(titleText);
        winBody.appendChild(statusBar);

        win98Window.appendChild(winTitleBar);
        win98Window.appendChild(winBody);

        overlay.appendChild(canvas);
        overlay.appendChild(win98Window);
        document.body.appendChild(overlay);

        overlay._canvasEl = canvas;
        overlay._gifEl = gifImg;
    }

    loadCelebrationGifWithFallback(overlay._gifEl);

    overlay.classList.remove("hidden");
    startFireworksCanvas(overlay._canvasEl);

    requestAnimationFrame(() => {
        overlay.style.opacity = "1";
    });

    nextCharTimer = setTimeout(() => {
        stopFireworks();
        if (typeof onComplete === "function") onComplete();
    }, 5600);
}

function moveToEnhjinStory() {
    clearTimeout(misheelMoveTimer);
    clearTimeout(nextCharTimer);

    try {
        localStorage.setItem("selectedDoctor", JSON.stringify(NEXT_CHARACTER_ENHJIN));
        localStorage.setItem("resumeDoctorStory", "true");
    } catch (e) {
        // localStorage хадгалах боломжгүй үед алдаа гаргахгүй
    }

    showVictoryFireworksTransition(() => {
        const fallbackUrl = "../enhjin/enhjin.html";
        const mainUrl = "../../index.html";

        try {
            window.location.href = mainUrl;
        } catch (e) {
            window.location.href = fallbackUrl;
            return;
        }

        setTimeout(() => {
            if (window.location.pathname.includes("misheel.html")) {
                window.location.href = fallbackUrl;
            }
        }, 350);
    });
}

function startDoctorVsMisheelGame() {
    stopFireworks();
    clearTimeout(misheelMoveTimer);
    clearTimeout(nextCharTimer);
    ensureXoBoardUI();

    const overlay = document.getElementById("victory-fireworks-overlay");
    if (overlay) {
        overlay.classList.add("hidden");
        overlay.style.opacity = "0";
    }

    xoBoard = Array(9).fill(null);
    xoCurrentTurn = "X";
    xoGameOver = false;

    const grid = document.getElementById("doctor-xo-grid");
    const status = document.getElementById("doctor-xo-status");
    const restartBtn = document.getElementById("doctor-xo-restart");

    if (restartBtn) restartBtn.classList.add("hidden");

    if (grid) {
        grid.querySelectorAll("[data-index]").forEach(cell => {
            cell.textContent = "";
            cell.disabled = false;
            cell.style.background = "#c0c0c0";
            cell.style.color = "#000000";
            cell.style.cursor = "pointer";
            cell.style.borderTop = "2px solid #ffffff";
            cell.style.borderLeft = "2px solid #ffffff";
            cell.style.borderRight = "2px solid #404040";
            cell.style.borderBottom = "2px solid #404040";
        });
    }

    if (status) {
        status.textContent = "Таны ээлж — Эмч (X) нүд дээр дарна уу";
    }
}

function renderCellMark(index, mark) {
    const grid = document.getElementById("doctor-xo-grid");
    if (!grid) return;

    const cell = grid.querySelector(`[data-index="${index}"]`);
    if (!cell) return;

    cell.textContent = mark;
    cell.disabled = true;
    cell.style.cursor = "default";
    cell.style.background = "#dcdcdc";
    cell.style.color = mark === "X" ? "#800020" : "#000080";
    cell.style.borderTop = "2px solid #808080";
    cell.style.borderLeft = "2px solid #808080";
    cell.style.borderRight = "2px solid #ffffff";
    cell.style.borderBottom = "2px solid #ffffff";
}

function checkXoWinner(board) {
    for (const [a, b, c] of WIN_LINES) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

function finishXoRound(message, doctorWon = false) {
    xoGameOver = true;
    clearTimeout(misheelMoveTimer);
    clearTimeout(nextCharTimer);

    const status = document.getElementById("doctor-xo-status");
    const restartBtn = document.getElementById("doctor-xo-restart");
    const grid = document.getElementById("doctor-xo-grid");

    if (status) status.textContent = message;

    if (grid) {
        grid.querySelectorAll("[data-index]").forEach(cell => {
            cell.disabled = true;
            cell.style.cursor = "default";
        });
    }

    if (doctorWon) {
        if (restartBtn) restartBtn.classList.add("hidden");
        nextCharTimer = setTimeout(moveToEnhjinStory, 900);
    } else {
        if (restartBtn) restartBtn.classList.remove("hidden");
    }
}

function handleDoctorCellClick(index) {
    if (xoGameOver || xoCurrentTurn !== "X" || xoBoard[index] !== null) return;

    xoBoard[index] = "X";
    renderCellMark(index, "X");

    const winner = checkXoWinner(xoBoard);
    if (winner === "X") {
        finishXoRound("Эмч (X) яллаа! Баяр хүргэе!", true);
        return;
    }

    if (xoBoard.every(cell => cell !== null)) {
        finishXoRound("Тэнцлээ! Дахин тоглоно уу.", false);
        return;
    }

    xoCurrentTurn = "O";
    const status = document.getElementById("doctor-xo-status");
    if (status) {
        status.textContent = "Misheel-ийн ээлж — Misheel (O) нүүж байна...";
    }

    misheelMoveTimer = setTimeout(performMisheelTurn, 500);
}

function findBestMisheelMove(board) {
    for (const [a, b, c] of WIN_LINES) {
        const line = [board[a], board[b], board[c]];
        if (line.filter(v => v === "O").length === 2 && line.includes(null)) {
            if (board[a] === null) return a;
            if (board[b] === null) return b;
            if (board[c] === null) return c;
        }
    }

    for (const [a, b, c] of WIN_LINES) {
        const line = [board[a], board[b], board[c]];
        if (line.filter(v => v === "X").length === 2 && line.includes(null)) {
            if (board[a] === null) return a;
            if (board[b] === null) return b;
            if (board[c] === null) return c;
        }
    }

    const empty = board
        .map((val, idx) => (val === null ? idx : null))
        .filter(idx => idx !== null);

    if (empty.length === 0) return -1;
    return empty[Math.floor(Math.random() * empty.length)];
}

function performMisheelTurn() {
    if (xoGameOver || xoCurrentTurn !== "O") return;

    const moveIdx = findBestMisheelMove(xoBoard);
    if (moveIdx === -1) return;

    xoBoard[moveIdx] = "O";
    renderCellMark(moveIdx, "O");

    const winner = checkXoWinner(xoBoard);
    if (winner === "O") {
        finishXoRound("Misheel (O) яллаа! Дахин тоглоно уу.", false);
        return;
    }

    if (xoBoard.every(cell => cell !== null)) {
        finishXoRound("Тэнцлээ! Дахин тоглоно уу.", false);
        return;
    }

    xoCurrentTurn = "X";
    const status = document.getElementById("doctor-xo-status");
    if (status) {
        status.textContent = "Таны ээлж — Эмч (X) нүд дээр дарна уу";
    }
}

window.addEventListener("load", initMisheelStory);