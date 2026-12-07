/* =========================================================
   HVSLEN STORY — яриа -> Klotski (1-15) puzzle -> баярын цонх -> Enhjin
   ========================================================= */
const DOWNLOADS_BASE = "../../image_folder/";
const GIF_NAMES = ["hvslen.gif", "bayar.gif", "emch_bayar.gif"];

const HVSLEN_DIALOGUE = [
    // TODO: ene yariag oorooo oorchilj bichine. bg = image_folder dotorh zuragnii ner
    { speaker: "Hvslen", text: "hi", bg: "hvslen_shiree.jpeg" },
    { speaker: "Odnoo", text: "hi, yu hiij ywa ble", bg: "huu.jpg" },
    { speaker: "Hvslen", text: "Aan yumgue, ta maraphondo beldej bga ymu", bg: "hvslen_shiree.jpeg" },
    { speaker: "Hvslen", text: "Bi unuudur guihged beltgelin huvtsastaiga irsen", bg: "hvslen_shiree.jpeg" },
    { speaker: "Odnoo", text: "Uu egch ni medsen bl avd irdeg bj", bg: "huu.jpg" },
    { speaker: "Hvslen", text: "Gue ta inged l puuz nemj umsud guichech", bg: "hvslen_shiree.jpeg" },
    { speaker: "Odnoo", text: "Iim huurhun egch ni yu gj iim huvtsastai guij bhvde time mini duu", bg: "huu.jpg" },
    { speaker: "Odnoo", text: "nud ni gyltganah*", bg: "huu.jpg" },
    { speaker: "Hvslen", text: "...", bg: "hvslen_shiree.jpeg" },
    { speaker: "Hvslen", text: "Hoo en nere heni puzzle iin, bi baga bhda evluldeg bsn", bg: "hvslen_shiree.jpeg" },
    { speaker: "Odnoo", text: "Dorjo ahin urunus hustsin chi tegvel yj evlulehig ni zagad ugchuch", bg: "huu.jpg" },
];

// TODO: Huslen-ii daraagiin dürsiig ene deer oorchlono
const NEXT_CHARACTER = { name: "Zoloo", img: "zoloo.gif", roomImg: "zoloo_shiree.jpeg" };

const $ = id => document.getElementById(id);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

let lineIdx = 0;
let puzzleStarted = false;
let tiles = [];            // 16 нүд: 1..15, 0 = хоосон
let moves = 0;
let solved = false;
let winTimer = null;
let fwRaf = null, fwTimer = null, fwResize = null;

/* ---------- ЯРИА ---------- */
function setRoomBackground(file) {
    const bg = $("hvslenRoomBg");
    if (!file) return;
    bg.style.visibility = "visible";
    bg.onerror = () => { bg.style.visibility = "hidden"; console.warn("Zurag oldsongui:", file); };
    bg.src = DOWNLOADS_BASE + encodeURIComponent(file);
}

function renderLine() {
    const line = HVSLEN_DIALOGUE[lineIdx];
    if (!line) return;
    setRoomBackground(line.bg);
    $("hvslen-speaker").textContent = line.speaker;
    $("hvslen-text").textContent = line.text;
}

$("hvslen-dialogue-box").addEventListener("click", () => {
    if (puzzleStarted) return;
    if (lineIdx < HVSLEN_DIALOGUE.length - 1) {
        lineIdx++;
        renderLine();
    } else {
        puzzleStarted = true;
        $("hvslen-dialogue-box").classList.add("hidden");
        startPuzzle();
    }
});

/* ---------- KLOTSKI PUZZLE ---------- */
function neighbors(i) {
    const r = Math.floor(i / 4), c = i % 4, out = [];
    if (r > 0) out.push(i - 4);
    if (r < 3) out.push(i + 4);
    if (c > 0) out.push(i - 1);
    if (c < 3) out.push(i + 1);
    return out;
}

function isSolved() {
    for (let i = 0; i < 15; i++) if (tiles[i] !== i + 1) return false;
    return tiles[15] === 0;
}

// Бодогдох боломжтой байхын тулд бодит нүүдлээр холино
function shuffleTiles() {
    tiles = Array.from({ length: 15 }, (_, i) => i + 1).concat(0);
    let blank = 15, last = -1;
    for (let k = 0; k < 300; k++) {
        const opts = neighbors(blank).filter(n => n !== last);
        const m = pick(opts);
        tiles[blank] = tiles[m];
        tiles[m] = 0;
        last = blank;
        blank = m;
    }
    if (isSolved()) shuffleTiles();
}

function ensurePuzzleUI() {
    const wrap = $("hvslen-puzzle-wrapper");
    if (!$("klotski-panel")) {
        wrap.innerHTML = `
        <div id="klotski-panel" class="w98">
            <div class="w98-title"><span>KLOTSKI.EXE — 1-ээс 15 хүртэл дараалуул</span>
                <button type="button" class="w98-btn small" id="klotski-close" title="Дахин холих">×</button></div>
            <div class="w98-body">
                <div id="klotski-board" class="klotski-board"></div>
                <div id="klotski-status" class="w98-status w98-inset"></div>
                <div style="margin-top:10px"><button type="button" id="klotski-shuffle" class="w98-btn">Дахин холих</button></div>
            </div>
        </div>`;
        const board = $("klotski-board");
        for (let i = 0; i < 16; i++) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "klotski-tile";
            b.addEventListener("click", () => onTileClick(i));
            board.appendChild(b);
        }
        $("klotski-close").addEventListener("click", startPuzzle);
        $("klotski-shuffle").addEventListener("click", startPuzzle);
    }
    wrap.classList.remove("hidden");
}

function renderBoard() {
    const cells = $("klotski-board").children;
    for (let i = 0; i < 16; i++) {
        const v = tiles[i];
        cells[i].textContent = v || "";
        cells[i].className = "klotski-tile" + (v === 0 ? " empty" : "") + (solved ? " done" : "");
    }
    $("klotski-status").textContent = solved
        ? "Бүгд зөв байрлалд орлоо! 🎉"
        : `Нүүдэл: ${moves} — хоосон нүдний хажуу дахь тоон дээр дарна уу`;
}

function startPuzzle() {
    stopFireworks();
    clearTimeout(winTimer);
    const ov = $("victory-overlay");
    if (ov) { ov.classList.add("hidden"); ov.style.opacity = "0"; }

    ensurePuzzleUI();
    moves = 0;
    solved = false;
    shuffleTiles();
    renderBoard();
}

function onTileClick(i) {
    if (solved) return;
    const blank = tiles.indexOf(0);
    if (!neighbors(blank).includes(i)) return;

    tiles[blank] = tiles[i];
    tiles[i] = 0;
    moves++;
    solved = isSolved();
    renderBoard();

    if (solved) winTimer = setTimeout(showVictory, 900);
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
                <div class="w98-title"><span>VICTORY.EXE — STAGE 01 COMPLETE</span><span>★</span></div>
                <div class="w98-body">
                    <div class="victory-gif w98-inset"><img id="victory-gif" alt="Баяр хүргэе"></div>
                    <div class="victory-title">БАЯР ХҮРГЭЕ! ТА 4 ҮЕИЙГ ДАВЛАА</div>
                    <div id="victory-moves" class="w98-status w98-inset"></div>
                    <div class="w98-status w98-inset">LEVEL 5 — Zoloo-ИЙ НУУЦ ӨРӨӨ РҮҮ ШИЛЖИЖ БАЙНА...</div>
                </div>
            </div>`;
        document.body.appendChild(ov);
    }
    $("victory-moves").textContent = `Нийт нүүдэл: ${moves}`;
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
    setRoomBackground("hvslen_shiree.jpeg");
    renderLine();
});
