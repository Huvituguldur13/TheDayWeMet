/* =========================================================
   MUNGUNDUL STORY — яриа -> Jigsaw 6x6 (анатомийн зураг) -> баярын цонх -> Enhjin
   ========================================================= */
const DOWNLOADS_BASE = "../../image_folder/";
const GIF_NAMES = ["mungundul.gif", "bayar.gif", "emch_bayar.gif"];

const MUNGUNDUL_DIALOGUE = [
    // TODO: ene yariag oorooo oorchilj bichine. bg = image_folder dotorh zuragnii ner
    { speaker: "Mungundul", text: "За юу байна", bg: "mungundul_shiree.jpeg" },
    { speaker: "Odnoo", text: "Тайвандаа, чамаар сонин сайхан", bg: "huu.jpg" },
    { speaker: "Mungundul", text: "Би нээрээ хуучин анатомийн зурагаа олоод та үзэх үү?", bg: "mungundul_shiree.jpeg" },
    { speaker: "Odnoo", text: "Хүүе тийм үү, Алив би харъя", bg: "huu.jpg" },
    { speaker: "Odnoo", text: "Өө энэ чинь бүр эвдэрчихсэн байна би засаад өгье", bg: "huu.jpg" }
];

// TODO: Huslen-ii daraagiin dürsiig ene deer oorchlono
const NEXT_CHARACTER = { name: "Muuluu", img: "muuluu.gif", roomImg: "muuluu_shiree.jpeg" };

const $ = id => document.getElementById(id);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

let lineIdx = 0;
let puzzleStarted = false;
let deck = [], opened = [], matchedPairs = 0, moves = 0, locked = false;
let winTimer = null;
let fwRaf = null, fwTimer = null, fwResize = null;

/* ---------- ЯРИА ---------- */
function setRoomBackground(file) {
    const bg = $("mungundulRoomBg");
    if (!file) return;
    bg.style.visibility = "visible";
    bg.onerror = () => { bg.style.visibility = "hidden"; console.warn("Zurag oldsongui:", file); };
    bg.src = DOWNLOADS_BASE + encodeURIComponent(file);
}

function renderLine() {
    const line = MUNGUNDUL_DIALOGUE[lineIdx];
    if (!line) return;
    setRoomBackground(line.bg);
    $("mungundul-speaker").textContent = line.speaker;
    $("mungundul-text").textContent = line.text;
}

$("mungundul-dialogue-box").addEventListener("click", () => {
    if (puzzleStarted) return;
    if (lineIdx < MUNGUNDUL_DIALOGUE.length - 1) {
        lineIdx++;
        renderLine();
    } else {
        puzzleStarted = true;
        $("mungundul-dialogue-box").classList.add("hidden");
        startPuzzle();
    }
});

/* ---------- JIGSAW 6x6 — АНАТОМИЙН ЗУРАГ ----------
   Өөрийн анатомийн зургаар солих бол image_folder доторх зургийн нэрийг энд бичнэ
   (дөрвөлжин, жишээ нь 1000x1000 зураг хамгийн сайн): const IMAGE_FILE = "anatomy.jpg";
   Хоосон орхивол доорх кодоор зурсан зүрхний анатоми ашиглагдана. */
const IMAGE_FILE = "";
const GRID = 6;
const TOTAL = GRID * GRID;

const HEART_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8ee"/><stop offset="1" stop-color="#f1e2c8"/></linearGradient><clipPath id="hc"><path d="M300 530 C180 450 125 335 158 255 C185 195 255 205 300 255 C345 205 425 195 452 262 C478 342 415 455 300 530Z"/></clipPath></defs><rect width="600" height="600" fill="url(#bg)"/><rect x="6" y="6" width="588" height="588" fill="none" stroke="#b8996a" stroke-width="4"/><text x="300" y="38" font-family="Tahoma,Arial,sans-serif" font-size="24" font-weight="bold" text-anchor="middle" fill="#5a3d1e">HEART ANATOMY</text><g clip-path="url(#hc)"><rect x="100" y="180" width="200" height="380" fill="#4a69b5"/><rect x="300" y="180" width="200" height="380" fill="#b83232"/></g><path d="M300 255 C 292 340 296 440 300 530" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/><path d="M300 530 C180 450 125 335 158 255 C185 195 255 205 300 255 C345 205 425 195 452 262 C478 342 415 455 300 530Z" fill="none" stroke="#5a1c1c" stroke-width="5"/><ellipse cx="222" cy="285" rx="58" ry="52" fill="#6f93e0" stroke="#233a78" stroke-width="4"/><ellipse cx="400" cy="262" rx="46" ry="46" fill="#e87a7a" stroke="#6b1d1d" stroke-width="4"/><path d="M232 235 L232 90" stroke="#4a69b5" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M222 478 L222 575" stroke="#4a69b5" stroke-width="32" stroke-linecap="round" fill="none"/><path d="M330 235 C335 150 345 110 400 105 C455 100 470 150 470 215" stroke="#b83232" stroke-width="38" stroke-linecap="round" fill="none"/><path d="M395 100 L395 62 M430 108 L440 68" stroke="#b83232" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M285 238 C 275 190 285 150 300 130 M300 130 L255 108 M300 130 L350 112" stroke="#6f93e0" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M440 270 L505 300" stroke="#e87a7a" stroke-width="22" stroke-linecap="round"/><g font-family="Tahoma,Arial,sans-serif" font-size="18" fill="#222" font-weight="bold"><text x="16" y="82">Superior</text><text x="16" y="102">vena cava</text><path d="M96 92 L214 92" stroke="#222" stroke-width="2"/><text x="16" y="160">Pulmonary</text><text x="16" y="180">artery</text><path d="M96 168 L258 126" stroke="#222" stroke-width="2"/><text x="16" y="290">Right</text><text x="16" y="310">atrium</text><path d="M72 296 L180 290" stroke="#222" stroke-width="2"/><text x="16" y="430">Right</text><text x="16" y="450">ventricle</text><path d="M96 440 L230 430" stroke="#fff" stroke-width="2"/><text x="16" y="556">Inferior</text><text x="16" y="576">vena cava</text><path d="M100 566 L205 556" stroke="#222" stroke-width="2"/><text x="584" y="70" text-anchor="end">Aorta</text><path d="M500 66 L460 90" stroke="#222" stroke-width="2"/><text x="584" y="230" text-anchor="end">Left</text><text x="584" y="250" text-anchor="end">atrium</text><path d="M520 240 L430 258" stroke="#222" stroke-width="2"/><text x="584" y="340" text-anchor="end">Pulmonary</text><text x="584" y="360" text-anchor="end">veins</text><path d="M590 322 L500 300" stroke="#222" stroke-width="2"/><text x="584" y="420" text-anchor="end">Left</text><text x="584" y="440" text-anchor="end">ventricle</text><path d="M520 430 L400 420" stroke="#fff" stroke-width="2"/></g></svg>`;

let order = [];          // order[нүд] = тэр нүдэнд байгаа хэсгийн зөв дугаар
let selected = -1;
let solved = false;

function imageUrl() {
    if (IMAGE_FILE) return `url("${DOWNLOADS_BASE + encodeURIComponent(IMAGE_FILE)}")`;
    return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(HEART_SVG)}")`;
}

function correctCount() {
    return order.filter((p, i) => p === i).length;
}

function shuffleOrder() {
    do {
        order = Array.from({ length: TOTAL }, (_, i) => i);
        for (let i = TOTAL - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [order[i], order[j]] = [order[j], order[i]];
        }
    } while (correctCount() > 3);      // хэт бэлэн байхгүй, бүрэн холигдсон
}

function ensurePuzzleUI() {
    const wrap = $("mungundul-puzzle-wrapper");
    if (!$("puzzle-panel")) {
        wrap.innerHTML = `
        <div id="puzzle-panel" class="w98 jig">
            <div class="w98-title"><span>ANATOMY.EXE — зургийг бүтнээр нь эвлүүл</span>
                <button type="button" class="w98-btn small" id="puzzle-close" title="Дахин холих">×</button></div>
            <div class="w98-body">
                <div class="jig-wrap">
                    <div id="puzzle-board" class="jig-board"></div>
                    <div id="puzzle-preview" class="jig-preview hidden"></div>
                </div>
                <div id="puzzle-status" class="w98-status w98-inset"></div>
                <div class="jig-actions">
                    <button type="button" id="puzzle-peek" class="w98-btn">👁 Жишээ зураг</button>
                    <button type="button" id="puzzle-shuffle" class="w98-btn">Дахин холих</button>
                </div>
            </div>
        </div>`;
        const board = $("puzzle-board");
        const img = imageUrl();
        board.style.setProperty("--img", img);
        $("puzzle-preview").style.setProperty("--img", img);
        for (let i = 0; i < TOTAL; i++) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "jig-tile";
            b.addEventListener("click", () => onTileClick(i));
            board.appendChild(b);
        }
        $("puzzle-close").addEventListener("click", startPuzzle);
        $("puzzle-shuffle").addEventListener("click", startPuzzle);
        $("puzzle-peek").addEventListener("click", () => $("puzzle-preview").classList.toggle("hidden"));
    }
    wrap.classList.remove("hidden");
}

function renderPuzzle() {
    const cells = $("puzzle-board").children;
    for (let i = 0; i < TOTAL; i++) {
        const piece = order[i];
        const col = piece % GRID, row = Math.floor(piece / GRID);
        cells[i].style.backgroundPosition = `${(col / (GRID - 1)) * 100}% ${(row / (GRID - 1)) * 100}%`;
        cells[i].className = "jig-tile" + (piece === i ? " ok" : "") + (i === selected ? " sel" : "");
    }
    $("puzzle-board").classList.toggle("done", solved);
    $("puzzle-status").textContent = solved
        ? "Зураг бүтэн боллоо! 🎉"
        : `Нүүдэл: ${moves} · Зөв байрлал: ${correctCount()}/${TOTAL} — 2 хэсэг дарж солино`;
}

function startPuzzle() {
    stopFireworks();
    clearTimeout(winTimer);
    const ov = $("victory-overlay");
    if (ov) { ov.classList.add("hidden"); ov.style.opacity = "0"; }

    ensurePuzzleUI();
    $("puzzle-preview").classList.add("hidden");
    moves = 0;
    selected = -1;
    solved = false;
    shuffleOrder();
    renderPuzzle();
}

function onTileClick(i) {
    if (solved || order[i] === i) return;          // зөв суусан хэсэг түгжигдсэн

    if (selected === -1) {
        selected = i;
    } else if (selected === i) {
        selected = -1;
    } else {
        [order[selected], order[i]] = [order[i], order[selected]];
        selected = -1;
        moves++;
        solved = correctCount() === TOTAL;
    }
    renderPuzzle();
    if (solved) winTimer = setTimeout(showVictory, 1000);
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
                    <div class="victory-title">БАЯР ХҮРГЭЕ! ТА ЭХНИЙ ҮЕИЙГ ДАВЛАА</div>
                    <div id="victory-moves" class="w98-status w98-inset"></div>
                    <div class="w98-status w98-inset">LEVEL 2 — ENHJIN-ИЙ НУУЦ ӨРӨӨ РҮҮ ШИЛЖИЖ БАЙНА...</div>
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
    setRoomBackground("mungundul_shiree.jpeg");
    renderLine();
});
