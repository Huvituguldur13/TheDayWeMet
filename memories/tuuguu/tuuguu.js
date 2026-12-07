/* =========================================================
   TUUGUU STORY — яриа -> Minesweeper (8x14) -> баярын цонх -> Mungundul
   ========================================================= */
const DOWNLOADS_BASE = "../../image_folder/";
const GIF_NAMES = ["tuuguu.gif", "bayar.gif", "emch_bayar.gif"];

const COLS = 8;      // өргөн
const ROWS = 14;     // өндөр
const MINES = 20;    // мина (хүндрэлийг эндээс тохируулна)

const TUUGUU_DIALOGUE = [
    // TODO: ene yariag oorooo oorchilj bichine. bg = image_folder dotorh zuragnii ner
    { speaker: "Tuuguu", text: "hi", bg: "tuuguu_shiree.jpeg" },
    { speaker: "Odnoo", text: "hi, yu hiij bnaa", bg: "huu.jpg" },
    { speaker: "Tuuguu", text: "Minesweeper togloj bna, minag ni taaj chadah uu?", bg: "tuuguu_shiree.jpeg" },
    { speaker: "Odnoo", text: "Hamgiin ehend ni nud neegeed uzie", bg: "huu.jpg" },
];

// Tuuguu-giin daraagiin dürs
const NEXT_CHARACTER = { name: "Mungundul", img: "mungundul.gif", roomImg: "mungundul_shiree.jpeg" };

const $ = id => document.getElementById(id);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

let lineIdx = 0;
let puzzleStarted = false;
let cells = [];           // {mine, open, flag, n}
let firstClick = true;
let over = false;
let won = false;
let flagMode = false;
let flags = 0;
let winTimer = null, loseTimer = null;
let fwRaf = null, fwTimer = null, fwResize = null;

/* ---------- ЯРИА ---------- */
function setRoomBackground(file) {
    const bg = $("tuuguuRoomBg");
    if (!file) return;
    bg.style.visibility = "visible";
    bg.onerror = () => { bg.style.visibility = "hidden"; console.warn("Zurag oldsongui:", file); };
    bg.src = DOWNLOADS_BASE + encodeURIComponent(file);
}

function renderLine() {
    const line = TUUGUU_DIALOGUE[lineIdx];
    if (!line) return;
    setRoomBackground(line.bg);
    $("tuuguu-speaker").textContent = line.speaker;
    $("tuuguu-text").textContent = line.text;
}

$("tuuguu-dialogue-box").addEventListener("click", () => {
    if (puzzleStarted) return;
    if (lineIdx < TUUGUU_DIALOGUE.length - 1) {
        lineIdx++;
        renderLine();
    } else {
        puzzleStarted = true;
        $("tuuguu-dialogue-box").classList.add("hidden");
        startPuzzle();
    }
});

/* ---------- MINESWEEPER ---------- */
function neighbors(i) {
    const r = Math.floor(i / COLS), c = i % COLS, out = [];
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const rr = r + dr, cc = c + dc;
            if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS) out.push(rr * COLS + cc);
        }
    }
    return out;
}

function newBoard() {
    cells = Array.from({ length: COLS * ROWS }, () => ({ mine: false, open: false, flag: false, n: 0 }));
    firstClick = true; over = false; won = false; flags = 0;
}

// Эхний дарсан нүд болон түүний орчимд мина тавихгүй
function placeMines(safe) {
    const banned = new Set([safe, ...neighbors(safe)]);
    const pool = [];
    for (let i = 0; i < cells.length; i++) if (!banned.has(i)) pool.push(i);
    for (let k = 0; k < MINES; k++) {
        const j = Math.floor(Math.random() * pool.length);
        cells[pool.splice(j, 1)[0]].mine = true;
    }
    cells.forEach((c, i) => { c.n = neighbors(i).filter(n => cells[n].mine).length; });
}

function openCell(i) {
    const c = cells[i];
    if (over || c.open || c.flag) return;
    if (firstClick) { placeMines(i); firstClick = false; }

    if (c.mine) { return lose(i); }

    const stack = [i];
    while (stack.length) {
        const k = stack.pop(), cell = cells[k];
        if (cell.open || cell.flag) continue;
        cell.open = true;
        if (cell.n === 0) neighbors(k).forEach(n => { if (!cells[n].open) stack.push(n); });
    }
    if (cells.every(x => x.open || x.mine)) return win();
    renderBoard();
}

function toggleFlag(i) {
    const c = cells[i];
    if (over || c.open) return;
    c.flag = !c.flag;
    flags += c.flag ? 1 : -1;
    renderBoard();
}

// Тоон дээр дарахад хажуугийн тугны тоо таарвал ойролцоох нүдүүдийг нээнэ
function chord(i) {
    const c = cells[i];
    if (!c.open || c.n === 0) return;
    const nb = neighbors(i);
    if (nb.filter(n => cells[n].flag).length !== c.n) return;
    nb.forEach(n => { if (!cells[n].flag && !cells[n].open && !over) openCell(n); });
}

function onCellClick(i) {
    if (over) return;
    if (cells[i].open) return chord(i);
    flagMode ? toggleFlag(i) : openCell(i);
}

function lose(hit) {
    over = true;
    cells[hit].boom = true;
    cells.forEach(c => { if (c.mine) c.open = true; });
    renderBoard();
    $("ms-status").textContent = "💥 Дэлбэрлээ! Түр хүлээнэ үү, дахин эхэлнэ...";
    loseTimer = setTimeout(startPuzzle, 1800);
}

function win() {
    over = true; won = true;
    cells.forEach(c => { if (c.mine) c.flag = true; });
    flags = MINES;
    renderBoard();
    winTimer = setTimeout(showVictory, 900);
}

function ensurePuzzleUI() {
    const wrap = $("tuuguu-puzzle-wrapper");
    if (!$("ms-panel")) {
        wrap.innerHTML = `
        <div id="ms-panel" class="w98">
            <div class="w98-title"><span>MINESWEEPER.EXE — 8×14</span>
                <button type="button" class="w98-btn small" id="ms-close" title="Дахин эхлэх">×</button></div>
            <div class="w98-body">
                <div class="ms-top">
                    <div id="ms-mines" class="ms-counter">000</div>
                    <button type="button" id="ms-flagmode" class="w98-btn">🚩 Туг</button>
                    <button type="button" id="ms-restart" class="w98-btn">🙂 Дахин</button>
                </div>
                <div id="ms-board" class="ms-board"></div>
                <div id="ms-status" class="w98-status w98-inset"></div>
            </div>
        </div>`;
        const board = $("ms-board");
        for (let i = 0; i < COLS * ROWS; i++) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "ms-cell";
            b.addEventListener("click", () => onCellClick(i));
            b.addEventListener("contextmenu", e => { e.preventDefault(); toggleFlag(i); });
            board.appendChild(b);
        }
        $("ms-close").addEventListener("click", startPuzzle);
        $("ms-restart").addEventListener("click", startPuzzle);
        $("ms-flagmode").addEventListener("click", () => {
            flagMode = !flagMode;
            $("ms-flagmode").classList.toggle("on", flagMode);
            renderBoard();
        });
    }
    wrap.classList.remove("hidden");
}

function renderBoard() {
    const els = $("ms-board").children;
    cells.forEach((c, i) => {
        const el = els[i];
        let cls = "ms-cell", txt = "";
        if (c.open) {
            cls += " open";
            if (c.mine) { cls += c.boom ? " mine boom" : " mine"; txt = "💣"; }
            else if (c.n > 0) { cls += " n" + c.n; txt = c.n; }
        } else if (c.flag) {
            txt = "🚩";
        }
        el.className = cls;
        el.textContent = txt;
    });
    $("ms-mines").textContent = String(Math.max(0, MINES - flags)).padStart(3, "0");
    if (won) $("ms-status").textContent = "Бүх минийг цэвэрлэлээ! 🎉";
    else if (!over) $("ms-status").textContent = flagMode
        ? "Туг горим: нүд дээр дарж туг тавина/авна"
        : "Нүд нээнэ. Баруун товч эсвэл «Туг» товчоор туг тавина";
}

function startPuzzle() {
    stopFireworks();
    clearTimeout(winTimer);
    clearTimeout(loseTimer);
    const ov = $("victory-overlay");
    if (ov) { ov.classList.add("hidden"); ov.style.opacity = "0"; }

    ensurePuzzleUI();
    newBoard();
    renderBoard();
}

/* ---------- САЛЮТ ---------- */
function stopFireworks() {
    if (fwRaf !== null) { cancelAnimationFrame(fwRaf); fwRaf = null; }
    if (fwTimer !== null) { clearInterval(fwTimer); fwTimer = null; }
    if (fwResize !== null) { window.removeEventListener("resize", fwResize); fwResize = null; }
}

function startFireworks(canvas) {
    stopFireworks();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const palette = ["#ff5c8a", "#ffd166", "#06d6a0", "#4ea8de", "#c77dff", "#ff9f1c", "#ffffff"];
    const parts = [];

    fwResize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    window.addEventListener("resize", fwResize);
    fwResize();

    function burst(cx, cy) {
        const color = pick(palette);
        for (let i = 0; i < 38; i++) {
            const a = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.22;
            const s = 1.1 + Math.random() * 2.8;
            parts.push({
                x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
                alpha: 1, decay: 0.0055 + Math.random() * 0.0045,
                size: 2.2 + Math.random() * 2.6,
                color: Math.random() < 0.3 ? pick(palette) : color
            });
        }
    }

    burst(canvas.width * 0.25, canvas.height * 0.34);
    burst(canvas.width * 0.75, canvas.height * 0.34);
    fwTimer = setInterval(() => burst(
        canvas.width * (0.16 + Math.random() * 0.68),
        canvas.height * (0.18 + Math.random() * 0.45)
    ), 560);

    (function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = parts.length - 1; i >= 0; i--) {
            const p = parts[i];
            p.vx *= 0.989;
            p.vy = p.vy * 0.989 + 0.028;
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;
            if (p.alpha <= 0) { parts.splice(i, 1); continue; }
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 7;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        fwRaf = requestAnimationFrame(tick);
    })();
}

function loadGif(img) {
    const urls = GIF_NAMES.map(n => DOWNLOADS_BASE + encodeURIComponent(n));
    let k = 0;
    img.onerror = () => { k++; if (k < urls.length) img.src = urls[k]; else img.style.display = "none"; };
    img.src = urls[0];
}

function showVictory() {
    let ov = $("victory-overlay");
    if (!ov) {
        ov = document.createElement("div");
        ov.id = "victory-overlay";
        ov.className = "victory-overlay";
        ov.innerHTML = `
            <canvas id="victory-canvas"></canvas>
            <div class="w98">
                <div class="w98-title"><span>VICTORY.EXE — STAGE COMPLETE</span><span>★</span></div>
                <div class="w98-body">
                    <div class="victory-gif w98-inset"><img id="victory-gif" alt="Баяр хүргэе"></div>
                    <div class="victory-title">БАЯР ХҮРГЭЕ! ТА МИНЫГ ЦЭВЭРЛЭЛЭЭ</div>
                    <div class="w98-status w98-inset">${NEXT_CHARACTER.name}-ИЙН НУУЦ ӨРӨӨ РҮҮ ШИЛЖИЖ БАЙНА...</div>
                </div>
            </div>`;
        document.body.appendChild(ov);
    }
    loadGif($("victory-gif"));
    ov.classList.remove("hidden");
    startFireworks($("victory-canvas"));
    requestAnimationFrame(() => { ov.style.opacity = "1"; });

    winTimer = setTimeout(() => { stopFireworks(); moveToNextStory(); }, 5600);
}

function moveToNextStory() {
    try {
        localStorage.setItem("selectedDoctor", JSON.stringify(NEXT_CHARACTER));
        localStorage.setItem("resumeDoctorStory", "true");
    } catch (e) {}
    window.location.href = "../../index.html";
}

window.addEventListener("load", () => {
    setRoomBackground("tuuguu_shiree.jpeg");
    renderLine();
});
