/* =========================================================
   ZOLOO STORY — яриа -> Memory (зургийн хос) -> баярын цонх -> Enhjin
   ========================================================= */
const DOWNLOADS_BASE = "../../image_folder/";
const GIF_NAMES = ["zoloo.gif", "bayar.gif", "emch_bayar.gif"];

const ZOLOO_DIALOGUE = [
    // TODO: ene yariag oorooo oorchilj bichine. bg = image_folder dotorh zuragnii ner
    { speaker: "Zoloo", text: "hi", bg: "zoloo_shiree.jpeg" },
    { speaker: "Odnoo", text: "huuy, Zol nz yu hij yvan", bg: "huu.jpg" },
    { speaker: "Zoloo", text: "Aon enuger ungurch bgal", bg: "zoloo_shiree.jpeg" },
    { speaker: "Zoloo", text: "Us muse ysi shine zasalt turshij bgamu", bg: "zoloo_shiree.jpeg" },
    { speaker: "Odnoo", text: "Harin time nz, jhon gaihad ugure gaihad ugure", bg: "huu.jpg" },
    { speaker: "Zoloo", text: "hahaha (Bayn ineelt) ", bg: "zoloo_shiree.jpeg" },
    { speaker: "Odnoo", text: "Nere tanai h hze ajildag gle, tegj bgd ng ochij jhon tairuuldgimu", bg: "huu.jpg" },
    { speaker: "Zoloo", text: "Uu tegehguyudo 2 doh 3 dah bish bl ajilaal bh shig baidginshd ", bg: "zoloo_shiree.jpeg" },
    { speaker: "Odnoo", text: "Zaza nz, 2la enig togloj uzey", bg: "huu.jpg" }
    
];

// TODO: Huslen-ii daraagiin dürsiig ene deer oorchlono
const NEXT_CHARACTER = { name: "Tuuguu", img: "tuuguu.gif", roomImg: "tuuguu_shiree.jpeg" };

const $ = id => document.getElementById(id);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

let lineIdx = 0;
let memoryStarted = false;
let deck = [], opened = [], matchedPairs = 0, moves = 0, locked = false;
let winTimer = null;
let fwRaf = null, fwTimer = null, fwResize = null;

/* ---------- ЯРИА ---------- */
function setRoomBackground(file) {
    const bg = $("zolooRoomBg");
    if (!file) return;
    bg.style.visibility = "visible";
    bg.onerror = () => { bg.style.visibility = "hidden"; console.warn("Zurag oldsongui:", file); };
    bg.src = DOWNLOADS_BASE + encodeURIComponent(file);
}

function renderLine() {
    const line = ZOLOO_DIALOGUE[lineIdx];
    if (!line) return;
    setRoomBackground(line.bg);
    $("zoloo-speaker").textContent = line.speaker;
    $("zoloo-text").textContent = line.text;
}

$("zoloo-dialogue-box").addEventListener("click", () => {
    if (memoryStarted) return;
    if (lineIdx < ZOLOO_DIALOGUE.length - 1) {
        lineIdx++;
        renderLine();
    } else {
        memoryStarted = true;
        $("zoloo-dialogue-box").classList.add("hidden");
        startMemory();
    }
});

/* ---------- MEMORY (ЗУРГИЙН ХОС) — ТОГЛОГЧ vs ZOLOO, ЭЭЛЖЭЭР ----------
   Карт бүрийн нүүр: emoji эсвэл зургийн нэр (.jpg/.png/.gif/.webp/.jpeg).
   Өөрийн зургаар солих бол image_folder доторх 8 зургийн нэрийг энд бичнэ:
   const CARD_FACES = ["a.jpg","b.jpg", ... 8 ширхэг]; */
const CARD_FACES = ["🐶", "🐱", "🐼", "🦊", "🐸", "🐵", "🦁", "🐰"];
const PAIRS = CARD_FACES.length;

// Zoloo нээгдсэн картыг хэр санах вэ (0..1). Өндөр байх тусам хэцүү.
const ZOLOO_MEMORY_CHANCE = 0.6;

const ZOLOO_REACTIONS = {
    match: ["hehe, hos oloo!", "ene hyalbar bsan!"],
    miss: ["aa, buruu bolloo...", "hmm, haana bsan bil dee"],
    win: ["bi hojloo! dahin togloy?", "haha, bi hurdan bn!"],
    draw: ["tenstslee! dahin togloh uu?"],
    lose: ["chi hojloo... mash sain!"]
};

let matchedSetGlobal = new Set();
let playerScore = 0, zolooScore = 0;
let turn = "player";           // "player" | "zoloo"
let memo = {};                 // Zoloo-ийн санаж буй карт: индекс -> нүүр
let gameOver = false;
let timers = [];
let zolooSays = "";

const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

function shuffleDeck() {
    deck = [...CARD_FACES, ...CARD_FACES];
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

function faceHtml(face) {
    if (/\.(jpe?g|png|gif|webp)$/i.test(face)) {
        return `<img src="${DOWNLOADS_BASE + encodeURIComponent(face)}" alt="">`;
    }
    return face;
}

function ensureMemoryUI() {
    const wrap = $("zoloo-memory-wrapper");
    if (!$("memory-panel")) {
        wrap.innerHTML = `
        <div id="memory-panel" class="w98">
            <div class="w98-title"><span>MEMORY.EXE — Та vs Zoloo</span>
                <button type="button" class="w98-btn small" id="memory-close" title="Дахин эхлүүлэх">×</button></div>
            <div class="w98-body">
                <div class="memory-scores">
                    <div id="score-player" class="w98-inset">Та: 0</div>
                    <div id="score-zoloo" class="w98-inset">Zoloo: 0</div>
                </div>
                <div id="memory-board" class="memory-board"></div>
                <div id="memory-status" class="w98-status w98-inset"></div>
                <div style="margin-top:10px"><button type="button" id="memory-shuffle" class="w98-btn">Дахин тоглох</button></div>
            </div>
        </div>`;
        const board = $("memory-board");
        for (let i = 0; i < PAIRS * 2; i++) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "memory-card";
            b.addEventListener("click", () => onCardClick(i));
            board.appendChild(b);
        }
        $("memory-close").addEventListener("click", startMemory);
        $("memory-shuffle").addEventListener("click", startMemory);
    }
    wrap.classList.remove("hidden");
}

function renderCards() {
    const cells = $("memory-board").children;
    for (let i = 0; i < cells.length; i++) {
        const isMatched = matchedSetGlobal.has(i);
        const isOpen = opened.includes(i);
        cells[i].className = "memory-card" + (isMatched ? " match" : isOpen ? " open" : "");
        cells[i].innerHTML = isMatched || isOpen ? faceHtml(deck[i]) : "?";
    }
}

function updateStatus(text) {
    $("score-player").textContent = `Та: ${playerScore}`;
    $("score-zoloo").textContent = `Zoloo: ${zolooScore}`;
    $("score-player").classList.toggle("active", !gameOver && turn === "player");
    $("score-zoloo").classList.toggle("active", !gameOver && turn === "zoloo");

    let msg = text;
    if (!msg) {
        msg = turn === "player" ? "Таны ээлж — 2 карт нээнэ үү" : "Zoloo-гийн ээлж...";
        if (zolooSays) msg += ` · Zoloo: «${zolooSays}»`;
    }
    $("memory-status").textContent = msg;
}

function startMemory() {
    stopFireworks();
    clearTimeout(winTimer);
    clearTimers();
    const ov = $("victory-overlay");
    if (ov) { ov.classList.add("hidden"); ov.style.opacity = "0"; }

    ensureMemoryUI();
    shuffleDeck();
    opened = [];
    matchedSetGlobal = new Set();
    matchedPairs = 0;
    playerScore = 0;
    zolooScore = 0;
    moves = 0;
    memo = {};
    zolooSays = "";
    gameOver = false;
    turn = "player";
    locked = false;
    renderCards();
    updateStatus();
}

/* Карт нээх: Zoloo бүх нээгдсэн картыг харна, гэхдээ заримыг мартана */
function revealCard(i) {
    opened.push(i);
    if (Math.random() < ZOLOO_MEMORY_CHANCE) memo[i] = deck[i];
    renderCards();
}

function onCardClick(i) {
    if (gameOver || turn !== "player" || locked || opened.includes(i) || matchedSetGlobal.has(i)) return;
    revealCard(i);
    if (opened.length === 2) {
        moves++;
        locked = true;
        later(() => resolveTurn("player"), 500);
    }
}

function resolveTurn(who) {
    const [a, b] = opened;

    if (deck[a] === deck[b]) {
        // Хос олсон -> дахин өөрөө нээнэ
        matchedSetGlobal.add(a);
        matchedSetGlobal.add(b);
        delete memo[a];
        delete memo[b];
        matchedPairs++;
        if (who === "player") playerScore++; else zolooScore++;
        opened = [];
        zolooSays = who === "zoloo" ? pick(ZOLOO_REACTIONS.match) : "";
        renderCards();

        if (matchedPairs === PAIRS) return finishGame();
        updateStatus();
        if (who === "zoloo") later(zolooTurn, 800);
        else locked = false;
        return;
    }

    // Олсонгүй -> картыг буцааж, ээлж солигдоно
    zolooSays = who === "zoloo" ? pick(ZOLOO_REACTIONS.miss) : "";
    updateStatus();
    later(() => {
        opened = [];
        renderCards();
        if (who === "player") {
            turn = "zoloo";
            updateStatus();
            later(zolooTurn, 500);
        } else {
            turn = "player";
            locked = false;
            updateStatus();
        }
    }, 900);
}

/* ---------- ZOLOO-гийн "тархи" ---------- */
function unmatchedIdx() {
    return deck.map((_, i) => i).filter(i => !matchedSetGlobal.has(i));
}

function zolooPickFirst() {
    // 1) санаж буй хос байвал түүнийг нээнэ
    const byFace = {};
    for (const idx of Object.keys(memo).map(Number)) {
        if (matchedSetGlobal.has(idx)) continue;
        (byFace[memo[idx]] = byFace[memo[idx]] || []).push(idx);
    }
    for (const face in byFace) if (byFace[face].length >= 2) return byFace[face][0];
    // 2) мэдэхгүй картаас санамсаргүй
    const unknown = unmatchedIdx().filter(i => !(i in memo));
    return pick(unknown.length ? unknown : unmatchedIdx());
}

function zolooPickSecond(first) {
    // санаж буй хос байвал
    for (const idx of Object.keys(memo).map(Number)) {
        if (idx !== first && !matchedSetGlobal.has(idx) && memo[idx] === deck[first]) return idx;
    }
    const rest = unmatchedIdx().filter(i => i !== first);
    const unknown = rest.filter(i => !(i in memo));
    return pick(unknown.length ? unknown : rest);
}

function zolooTurn() {
    if (gameOver) return;
    turn = "zoloo";
    locked = true;
    updateStatus();
    later(() => {
        const first = zolooPickFirst();
        revealCard(first);
        later(() => {
            revealCard(zolooPickSecond(first));
            later(() => resolveTurn("zoloo"), 700);
        }, 800);
    }, 700);
}

function finishGame() {
    gameOver = true;
    locked = true;
    if (playerScore > zolooScore) {
        zolooSays = pick(ZOLOO_REACTIONS.lose);
        updateStatus(`Та яллаа! ${playerScore}:${zolooScore} 🎉 · Zoloo: «${zolooSays}»`);
        winTimer = setTimeout(showVictory, 1200);
    } else if (playerScore < zolooScore) {
        zolooSays = pick(ZOLOO_REACTIONS.win);
        updateStatus(`Zoloo яллаа ${zolooScore}:${playerScore} — «${zolooSays}» «Дахин тоглох» дарна уу`);
    } else {
        zolooSays = pick(ZOLOO_REACTIONS.draw);
        updateStatus(`Тэнцлээ ${playerScore}:${zolooScore} — «${zolooSays}»`);
    }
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
                    <div class="victory-title">БАЯР ХҮРГЭЕ! ТА 5 дах ҮЕИЙГ ДАВЛАА</div>
                    <div id="victory-moves" class="w98-status w98-inset"></div>
                    <div class="w98-status w98-inset">LEVEL 6 — Tuuguu-ИЙ НУУЦ ӨРӨӨ РҮҮ ШИЛЖИЖ БАЙНА...</div>
                </div>
            </div>`;
        document.body.appendChild(ov);
    }
    $("victory-moves").textContent = `Оноо — Та: ${playerScore} · Zoloo: ${zolooScore}`;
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
    setRoomBackground("zoloo_shiree.jpeg");
    renderLine();
});
