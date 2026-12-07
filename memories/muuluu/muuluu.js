// ===============================
// MUULUU STORY  (muuluu.js-аас бүтээсэн: chord-ын оронд 6 утас, 1-6 товч)
// ===============================

const MUULUU_BASES = [
    "../../image_folder/",
    "../image_folder/",
    "image_folder/",
    "./"
];

const MUULUU_BACKGROUND = "muuluu_shiree.jpeg";

// ЭНД дууны файлын нэрээ бич (image_folder дотор байх ёстой)
const MUULUU_SONG = "undertale_asgore.mp3";

// ===============================
// DIALOGUE  (өөрийнхөөрөө солино)
// ===============================

const MUULUU_DIALOGUE = [
    { speaker: "Muuluu", text: "Сайна уу эмчээ?", bg: "muuluu_shiree.jpeg" },
    { speaker: "Odnoo", text: "Өө Мөөлхөн найз юу байна?", bg: "huu.jpg" },
    { speaker: "Muuluu", text: "Та юу хийж байгаа юм?", bg: "muuluu_shiree.jpeg" },
    { speaker: "Odnoo", text: "Би энэ аяийг сурах гээд чадахгүй байна,", bg: "huu.jpg" },
    { speaker: "Odnoo", text: "Яах вэ? Чи яаж гитар сурж байсан юм? ", bg: "huu.jpg" },
    { speaker: "Muuluu", text: "Би түгүүл нэг ая заагаад өгөх үү?", bg: "muuluu_shiree.jpeg" },
    { speaker: "Odnoo", text: "Тэгий Мөөлхөөн", bg: "huu.jpg" }
];

// ===============================
// ДАРААГИЙН ДҮР
// ===============================

// Нийт боломжит онооны хэдэн хувийг авбал тэнцэх вэ (0.6 = 60%)
const MUULUU_PASS_RATIO = 0.6;

const NEXT_CHARACTER = {
    name: "Doogii",
    img: "doogii.gif",
    roomImg: "doogii_shiree.jpeg"
};

// Салютын дараа очих хуудас (misheel.js-тэй адил үндсэн хуудас). Олдохгүй бол MUULUU_FALLBACK_URL руу орно.
const MUULUU_FALLBACK_URL = "";
const MUULUU_NEXT_URL = "../../index.html";

const MUULUU_VICTORY_GIF_NAMES = [
    "muuluu.gif",
    "bayar.gif"
];

// ===============================
// GUITAR SETTINGS
// ===============================

// 6 утас = 6 товч: 1 = хамгийн нимгэн (дээд), 6 = хамгийн зузаан (доод)
const MUULUU_STRINGS = [1, 2, 3, 4, 5, 6];

// ---- НОТУУД: [секунд, утасны дугаар 1-6] ----
// "⏺ Бичих" товчоор дуугаа тоглуулж, дуун дээр нь 1-6 дарж бичнэ.
// Дууссаны дараа гарсан жагсаалтыг энд хуулж тавина.
// Асгорегийн tab-аас автоматаар хөрвүүлсэн (1=e, 2=B, 3=G, 4=D, 5=A, 6=E утас).
const MUULUU_NOTES = [
    [0.16,3],[0.63,2],[1.1,2],[1.73,2],[2.04,2],[2.36,3],[2.67,3],[2.99,3],
    [3.3,2],[3.93,3],[4.4,2],[4.87,2],[5.5,2],[5.81,2],[6.13,3],[6.44,3],
    [6.76,1],[7.07,2],[7.7,2],[8.17,2],[8.8,2],[9.74,1],[10.06,3],[10.37,3],
    [10.84,2],[11.16,2],[11.94,2],[12.57,1],[13.04,1],[13.51,2],[14.3,2],[14.93,2],
    [15.4,2],[15.71,2],[16.34,3],[16.81,2],[17.29,2],[17.91,2],[18.23,2],[18.54,3],
    [18.86,3],[19.17,3],[19.49,2],[20.11,3],[20.59,2],[21.06,2],[21.69,2],[22,2],
    [22.31,3],[22.63,3],[22.94,1],[23.26,2],[23.89,2],[24.36,2],[24.99,2],[25.93,1],
    [26.4,3],[26.71,3],[27.03,2],[27.34,2],[28.13,2],[28.76,1],[29.23,1],[29.86,1],
    [30.17,1],[31.11,2],[31.59,2],[31.9,2],[32.21,3],[32.53,3],[33.18,3],[33.53,3],
    [33.89,3],[34.24,3],[34.59,3],[35.3,3],[35.66,3],[36.01,3],[36.36,1],[36.72,2],
    [37.43,3],[37.78,3],[38.14,3],[38.49,3],[38.84,3],[39.55,3],[39.91,3],[40.26,3],
    [40.61,1],[40.97,2],[41.68,3],[42.03,3],[42.39,3],[42.74,3],[43.09,3],[43.8,3],
    [44.16,3],[44.51,3],[44.86,1],[45.22,2],[45.93,3],[46.46,2],[46.99,2],[47.52,3],
    [47.88,3],[48.23,3],[48.76,3],[49.47,3],[50.18,3],[50.53,3],[50.89,3],[51.24,3],
    [51.59,3],[52.3,3],[52.66,3],[53.01,3],[53.36,1],[53.72,2],[54.43,3],[54.78,3],
    [55.14,3],[55.49,3],[55.84,3],[56.55,3],[56.91,3],[57.26,3],[57.61,1],[57.97,2],
    [58.68,3],[59.03,3],[59.39,3],[59.74,3],[60.09,3],[60.8,3],[61.16,3],[61.51,3],
    [61.86,1],[62.22,2],[62.93,3],[63.46,2],[63.99,2],[64.52,3],[64.88,3],[65.23,3],
    [65.76,3],[66.47,3],[67.18,3],[67.53,3],[67.89,3],[68.24,3],[68.59,3],[69.3,3],
    [69.66,3],[70.01,3],[70.36,1],[70.72,2],[71.43,3],[71.78,3],[72.14,3],[72.49,3],
    [72.84,3],[73.55,3],[73.91,3],[74.26,3],[74.61,1],[74.97,2],[75.68,3],[76.03,3],
    [76.39,3],[76.74,3],[77.09,3],[77.8,3],[78.16,3],[78.51,3],[78.86,1],[79.22,2],
    [79.93,3],[80.46,2],[80.99,2],[81.52,3],[81.88,3],[82.23,3],[82.76,3],[83.47,3],
    [84.15,3],[84.9,4],[85.2,3],[85.51,3],[86.26,3],[86.71,3],[87.16,3],[87.61,3],
    [88.07,3],[88.37,3],[89.12,4],[89.42,4],[89.72,3],[90.02,3],[90.33,2],[90.63,2],
    [91.38,3],[91.83,3],[92.28,2],[92.73,2],[94.09,2],[94.39,2],[94.99,2],[95.3,3],
    [95.6,2],[95.9,3],[96.35,3],[96.65,3],[97.86,2],[98.16,2],[98.76,2],[99.06,3],
    [99.36,2],[99.66,3],[100.27,2],[100.72,2],[101.92,2],[102.22,2],[102.83,2],[103.13,3],
    [103.43,2],[103.73,3],[104.18,3],[104.48,3],[105.08,5],[105.39,5],[105.84,4],[106.14,4],
    [106.74,4],[107.19,4],[107.64,4],[108.1,4],[108.4,4],[109.16,1],[109.64,1],[110.12,2],
    [110.6,2],[111.08,2],[111.57,3],[112.05,3],[112.53,3],[113.01,3],[113.65,4],[114.13,4],
    [114.61,4],[115.42,3],[116.22,2],[116.86,3],[117.66,1],[118.14,1],[118.62,2],[119.1,2],
    [119.58,2],[120.07,3],[120.55,3],[121.03,3],[121.51,3],[122.15,4],[122.63,4],[123.11,4],
    [123.92,4],[124.72,4],[125.2,4],[126.06,1],[126.25,1],[126.43,2],[126.62,2],[126.8,2],
    [126.99,2],[127.17,2],[127.36,2],[127.54,2],[127.85,3],[128.1,3],[128.28,2],[128.46,1],
    [128.65,1],[128.83,2],[129.02,2],[129.2,3],[129.39,1],[129.57,1],[129.76,1],[129.94,1],
    [130.19,1],[130.44,1],[130.81,1],[130.99,1],[131.18,1],[131.36,1],[131.55,1],[131.73,2],
    [131.92,1],[132.1,2],[132.29,2],[132.47,1],[132.66,1],[132.84,2],[133.21,2],[133.39,2],
    [133.58,2],[133.83,1],[134.07,1],[134.32,1],[134.57,2],[134.81,2],[135.06,3],[135.37,1],
    [135.55,1],[135.74,2],[135.92,2],[136.11,2],[136.29,2],[136.48,2],[136.66,2],[136.85,2],
    [137.15,3],[137.4,3],[137.59,2],[137.77,1],[137.96,1],[138.14,2],[138.32,2],[138.51,3],
    [138.69,1],[138.88,1],[139.06,1],[139.25,1],[139.5,1],[139.74,1],[140.11,1],[140.3,1],
    [140.48,1],[140.67,1],[140.85,1],[141.04,2],[141.22,1],[141.41,2],[141.59,2],[141.78,1],
    [141.96,1],[142.15,2],[142.52,2],[142.7,2],[142.89,2],[143.13,2],[143.38,2],[143.56,2],
    [143.99,2],[144.18,2],[144.36,2],[144.61,2],[144.86,2],[145.04,2],[145.35,2],[145.54,2],
    [145.72,2],[145.97,2],[146.21,2],[146.4,2],[146.71,2],[146.89,2],[147.08,2],[147.32,2],
    [147.57,2],[147.75,2],[148.16,2],[148.64,2],[149.12,3],[149.76,2],[150.24,2],[150.72,3],
    [151.68,2],[152.16,2],[152.8,3],[153.28,2],[153.76,2],[154.24,3],[155.04,6],[155.36,4],
    [155.36,6]
];

// Бүх ноотыг хамт түрүүлүүлэх/хоцруулах (секундээр). Нот дуунаас хоцорч байвал сөрөг (-0.2),
// түрүүлж байвал эерэг (0.2) утга тавь.
const MUULUU_NOTE_OFFSET = 0;

// MUULUU_NOTES хоосон үед ашиглах ТУРШИЛТЫН хэв маяг (жинхэнэ нот биш)
const MUULUU_DEMO_BPM = 100;
const MUULUU_DEMO_START_SEC = 2;
const MUULUU_DEMO_PATTERN = [5, 3, 2, 3, 4, 3, 1, 3];

// Бичих үед дууг удаан тоглуулах (1 = жинхэнэ хурд). Нотыг дарахад хялбар болно.
// Бичсэн цаг нь дууны жинхэнэ цагаар хадгалагдана, тиймээс хурднаас хамаарахгүй.
const MUULUU_RECORD_SPEED = 0.6;

// Сүүлийн нотоос хойш хэдэн секундийн дараа тоглоомыг дуусгах вэ.
// Tab дууны төгсгөл хүртэл биш тул дуу дуусахыг хүлээхгүй.
const MUULUU_END_DELAY = 2;

const MUULUU_LOOKAHEAD = 2.5;         // note хэдэн секундийн өмнөөс гарч эхлэх
const MUULUU_HIT_WINDOW = 0.30;       // ± хэдэн секундэд дарахад тооцох
const MUULUU_PERFECT_WINDOW = 0.12;   // PERFECT-ийн хязгаар
const MUULUU_HIT_X = 18;              // hit line-ийн байрлал (% зүүнээс)

// утас бүрийн босоо байрлал (% fretboard-ын өндрөөс)
function muuluuLaneTop(stringNo) {
    return 12 + (stringNo - 1) * 15.2;
}

// ===============================
// STATE
// ===============================

let currentLineIndex = 0;
let muuluuOnDialogueEnd = null;
let guitarGameStarted = false;

let guitarAudio = null;
let muuluuBaseIndex = 0;

// idle | loading | countdown | playing | ended
let muuluuState = "idle";
let muuluuRunId = 0;
let muuluuRecording = false;
let muuluuLastRecording = false;
let muuluuUsingDemo = false;

let guitarScore = 0;
let guitarCombo = 0;
let guitarMaxCombo = 0;
let guitarMiss = 0;
let muuluuPassScore = 0;

let muuluuChart = [];
let muuluuActiveNotes = [];
let muuluuSpawnIndex = 0;
let muuluuRecorded = [];

let muuluuCountdownTimer = null;
let muuluuRaf = 0;

let muuluuVictoryTimer = null;
let muuluuFireworkRaf = null;
let muuluuFireworkTimer = null;
let muuluuFireworkResize = null;

const MUULUU_RESTART_BUTTON =
    '<button type="button" id="muuluu-restart-btn">↻ Дахин эхлүүлэх</button>';

// ===============================
// HELPERS
// ===============================

function getMuuluuElement(id) {
    return document.getElementById(id);
}

function setMuuluuText(id, text) {
    const el = getMuuluuElement(id);
    if (el) el.textContent = text;
}

function setMuuluuFeedback(text) {
    setMuuluuText("muuluu-feedback", text);
}

function muuluuUrl(file, baseIndex = muuluuBaseIndex) {
    return MUULUU_BASES[baseIndex] + encodeURIComponent(file);
}

// ===============================
// ROOM BACKGROUND
// ===============================

function setMuuluuBackground(filename) {
    const bg = getMuuluuElement("muuluuRoomBg");
    if (!bg || !filename) return;

    let attempts = 0;

    bg.onerror = () => {
        attempts++;
        if (attempts >= MUULUU_BASES.length) {
            bg.onerror = null;
            return;
        }
        muuluuBaseIndex = (muuluuBaseIndex + 1) % MUULUU_BASES.length;
        bg.src = muuluuUrl(filename);
    };

    bg.src = muuluuUrl(filename);
}

// ===============================
// STORY
// ===============================

function initMuuluuStory() {
    currentLineIndex = 0;
    muuluuOnDialogueEnd = startMuuluuGuitarGame;

    setMuuluuBackground(MUULUU_BACKGROUND);
    renderMuuluuLine();

    const dialogueBox = getMuuluuElement("muuluu-dialogue-box");
    if (dialogueBox) dialogueBox.addEventListener("click", nextMuuluuLine);

    const game = getMuuluuElement("muuluu-guitar-game");
    if (game) {
        game.addEventListener("click", handleMuuluuGameClick);
        game.addEventListener("pointerdown", handleMuuluuStringPointer);
    }

    document.addEventListener("keydown", handleMuuluuKey);
}

function renderMuuluuLine() {
    const dialogueBox = getMuuluuElement("muuluu-dialogue-box");

    if (currentLineIndex >= MUULUU_DIALOGUE.length) {
        if (dialogueBox) dialogueBox.classList.add("hidden");
        if (muuluuOnDialogueEnd) muuluuOnDialogueEnd();
        return;
    }

    const line = MUULUU_DIALOGUE[currentLineIndex];

    if (line.bg) setMuuluuBackground(line.bg);

    setMuuluuText("muuluu-speaker", line.speaker);
    setMuuluuText("muuluu-text", line.text);
}

function nextMuuluuLine() {
    if (guitarGameStarted) return;
    currentLineIndex++;
    renderMuuluuLine();
}

// ===============================
// GAME START / UI
// ===============================

function startMuuluuGuitarGame() {
    if (guitarGameStarted) return;
    guitarGameStarted = true;

    const game = getMuuluuElement("muuluu-guitar-game");
    if (game) game.classList.remove("hidden");

    createMuuluuGuitarUI();
}

function createMuuluuGuitarUI() {
    const game = getMuuluuElement("muuluu-guitar-game");
    if (!game) return;

    muuluuState = "idle";
    muuluuActiveNotes = [];

    const stringsHtml = MUULUU_STRINGS.map(n =>
        `<div class="muuluu-string" style="top:${muuluuLaneTop(n)}%"></div>`
    ).join("");

    const labelsHtml = MUULUU_STRINGS.map(n =>
        `<span class="muuluu-string-label" style="top:${muuluuLaneTop(n)}%">${n}</span>`
    ).join("");

    const buttonsHtml = MUULUU_STRINGS.map(n =>
        `<button type="button" class="muuluu-string-btn" data-string="${n}">${n}</button>`
    ).join("");

    game.innerHTML = `
        <div class="muuluu-guitar-panel muuluu-guitar-panel">

            <div class="muuluu-xp-titlebar">
                <span>🎸 Guitar Player — Asgore</span>
                <div class="muuluu-xp-window-buttons">
                    <span>_</span><span>□</span><span>×</span>
                </div>
            </div>

            <div class="muuluu-game-layout">

                <div class="muuluu-guitar-heading">
                    <h2>🎸 Undertale — Asgore</h2>

                    <div class="muuluu-game-info">
                        <span>Score: <b id="muuluu-score">0</b></span>
                        <span>Combo: <b id="muuluu-combo">0</b></span>
                        <span>Miss: <b id="muuluu-miss">0</b></span>
                        <span>Зорилго: <b id="muuluu-goal">-</b></span>
                    </div>
                </div>

                <div class="muuluu-guitar-controls">
                    <button type="button" id="muuluu-start-btn">▶ Эхлүүлэх</button>
                    <button type="button" id="muuluu-record-btn">⏺ Бичих</button>
                    <button type="button" id="muuluu-restart-btn">↻ Дахин эхлүүлэх</button>
                </div>

                <div class="muuluu-current-chord">
                    <div id="muuluu-chord-name">READY</div>
                    <div id="muuluu-chord-key">Утас бүрт 1-6 товч дарна</div>
                </div>

                <div class="muuluu-fretboard" id="muuluu-fretboard">
                    <div id="muuluu-countdown" class="muuluu-countdown hidden">3</div>

                    <div class="muuluu-fret-lines"></div>
                    <div class="muuluu-hit-line"></div>

                    <div class="muuluu-strings muuluu-strings">${stringsHtml}</div>
                    ${labelsHtml}

                    <div id="muuluu-notes" style="position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:9"></div>
                </div>

                <div class="muuluu-string-buttons">${buttonsHtml}</div>

                <div id="muuluu-feedback">READY</div>

            </div>
        </div>
    `;

    updateMuuluuScore();
    setMuuluuButtons();
}

function setMuuluuButtons() {
    const idle = muuluuState === "idle";

    const startBtn = getMuuluuElement("muuluu-start-btn");
    const recordBtn = getMuuluuElement("muuluu-record-btn");

    if (startBtn) startBtn.disabled = !idle;
    if (recordBtn) recordBtn.disabled = !idle;
}

// ===============================
// CLICK / TOUCH HANDLING
// ===============================

function handleMuuluuGameClick(event) {
    const btn = event.target.closest("button");
    if (!btn) return;

    if (btn.id === "muuluu-start-btn") startMuuluuRun(false);
    else if (btn.id === "muuluu-record-btn") startMuuluuRun(true);
    else if (btn.id === "muuluu-restart-btn") restartMuuluuRun();
}

// 1-6 товчийг дарах мөчид (click-ээс илүү хурдан) хариу өгнө
function handleMuuluuStringPointer(event) {
    const btn = event.target.closest(".muuluu-string-btn");
    if (!btn) return;

    event.preventDefault();
    pressMuuluuString(Number(btn.dataset.string));
}

function flashMuuluuButton(stringNo) {
    const btn = document.querySelector(`.muuluu-string-btn[data-string="${stringNo}"]`);
    if (!btn) return;

    btn.classList.add("pressed");
    setTimeout(() => btn.classList.remove("pressed"), 110);
}

// ===============================
// AUDIO LOADING
// ===============================

function tryLoadMuuluuAudio(url) {
    return new Promise((resolve, reject) => {
        const audio = new Audio();
        audio.preload = "auto";

        const timer = setTimeout(() => fail(), 8000);

        function cleanup() {
            clearTimeout(timer);
            audio.removeEventListener("loadedmetadata", ok);
            audio.removeEventListener("error", fail);
        }
        function ok() { cleanup(); resolve(audio); }
        function fail() { cleanup(); reject(new Error(url)); }

        audio.addEventListener("loadedmetadata", ok);
        audio.addEventListener("error", fail);

        audio.src = url;
        audio.load();
    });
}

async function loadMuuluuAudio() {
    if (guitarAudio && guitarAudio.readyState >= 1) return guitarAudio;

    const tried = [];

    for (let i = 0; i < MUULUU_BASES.length; i++) {
        const index = (muuluuBaseIndex + i) % MUULUU_BASES.length;
        const url = muuluuUrl(MUULUU_SONG, index);

        try {
            const audio = await tryLoadMuuluuAudio(url);
            muuluuBaseIndex = index;
            guitarAudio = audio;
            return audio;
        } catch (err) {
            tried.push(url);
        }
    }

    console.warn("Дуу олдсонгүй. Шалгасан замууд:", tried);
    throw new Error(tried.join(" | "));
}

// ===============================
// CHART
// ===============================

function buildMuuluuChart(duration) {
    let raw = MUULUU_NOTES.filter(n => Array.isArray(n) && n[1] >= 1 && n[1] <= 6);

    muuluuUsingDemo = raw.length === 0;

    if (muuluuUsingDemo) {
        const step = 60 / MUULUU_DEMO_BPM / 2;       // наймалсан нот
        const end = isFinite(duration) ? duration - 1 : 60;

        raw = [];
        for (let t = MUULUU_DEMO_START_SEC, i = 0; t < end; t += step, i++) {
            raw.push([t, MUULUU_DEMO_PATTERN[i % MUULUU_DEMO_PATTERN.length]]);
        }
    }

    return raw
        .map(([time, string]) => ({ time: time + (muuluuUsingDemo ? 0 : MUULUU_NOTE_OFFSET), string, judged: false, el: null }))
        .filter(n => !isFinite(duration) || n.time < duration);
}

// ===============================
// RUN CONTROL
// ===============================

function stopMuuluuRun() {
    muuluuRunId++;

    clearInterval(muuluuCountdownTimer);
    cancelAnimationFrame(muuluuRaf);

    if (guitarAudio) {
        guitarAudio.onended = null;
        guitarAudio.pause();
        try { guitarAudio.currentTime = 0; } catch (e) { /* ignore */ }
    }
}

function restartMuuluuRun() {
    stopMuuluuRun();
    createMuuluuGuitarUI();
    startMuuluuRun(muuluuLastRecording);
}

async function startMuuluuRun(record) {
    if (muuluuState !== "idle") return;

    muuluuState = "loading";
    muuluuRecording = !!record;
    muuluuLastRecording = muuluuRecording;

    const myRun = ++muuluuRunId;

    setMuuluuButtons();
    setMuuluuFeedback("Дуу ачаалж байна...");

    let audio;

    try {
        audio = await loadMuuluuAudio();
    } catch (err) {
        if (myRun !== muuluuRunId) return;

        muuluuState = "idle";
        setMuuluuButtons();
        setMuuluuFeedback("Дууны файл олдсонгүй! (" + MUULUU_SONG + ") — image_folder-ийн замыг шалга.");
        return;
    }

    if (myRun !== muuluuRunId) return;

    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0.7;
    audio.playbackRate = muuluuRecording ? MUULUU_RECORD_SPEED : 1;
    audio.onended = finishMuuluuRun;

    guitarScore = 0;
    guitarCombo = 0;
    guitarMaxCombo = 0;
    guitarMiss = 0;

    const notesLayer = getMuuluuElement("muuluu-notes");
    if (notesLayer) notesLayer.innerHTML = "";

    muuluuActiveNotes = [];
    muuluuSpawnIndex = 0;
    muuluuRecorded = [];
    muuluuChart = muuluuRecording ? [] : buildMuuluuChart(audio.duration);

    muuluuPassScore = Math.round(muuluuChart.length * 100 * MUULUU_PASS_RATIO);
    setMuuluuText("muuluu-goal", muuluuRecording ? "-" : muuluuPassScore);
    updateMuuluuScore();

    if (muuluuRecording) {
        setMuuluuText("muuluu-chord-name", "REC");
        setMuuluuText("muuluu-chord-key", "Дуу дагаж 1-6 дар");
    } else if (muuluuUsingDemo) {
        setMuuluuText("muuluu-chord-key", "Туршилтын хэв маяг (нот бичигдээгүй)");
    }

    runMuuluuCountdown(myRun);
}

function runMuuluuCountdown(myRun) {
    muuluuState = "countdown";
    setMuuluuButtons();

    const countdown = getMuuluuElement("muuluu-countdown");

    let count = 3;

    if (countdown) {
        countdown.classList.remove("hidden");
        countdown.textContent = count;
    }

    setMuuluuFeedback(muuluuRecording
        ? "Бичих горим: дуу дагаж 1-6 дар"
        : "Бэлдээрэй...");

    muuluuCountdownTimer = setInterval(() => {
        if (myRun !== muuluuRunId) {
            clearInterval(muuluuCountdownTimer);
            return;
        }

        count--;

        if (count > 0) {
            if (countdown) countdown.textContent = count;
            return;
        }

        clearInterval(muuluuCountdownTimer);
        if (countdown) countdown.classList.add("hidden");

        beginMuuluuPlayback(myRun);
    }, 1000);
}

function beginMuuluuPlayback(myRun) {
    guitarAudio.play()
        .then(() => {
            if (myRun !== muuluuRunId) {
                guitarAudio.pause();
                return;
            }

            muuluuState = "playing";
            setMuuluuButtons();
            setMuuluuFeedback(muuluuRecording ? "● Бичиж байна..." : "GO! 🎸");

            muuluuTick();
        })
        .catch(err => {
            console.warn("Audio error:", err);

            if (myRun !== muuluuRunId) return;

            muuluuState = "idle";
            setMuuluuButtons();
            setMuuluuFeedback("Дуу тоглуулах боломжгүй байна. ▶ Эхлүүлэх товчийг дахин дар.");
        });
}

// ===============================
// MAIN LOOP (дууны цагаар явна)
// ===============================

function muuluuTick() {
    if (muuluuState !== "playing" || !guitarAudio) return;

    const now = guitarAudio.currentTime;

    while (
        muuluuSpawnIndex < muuluuChart.length &&
        muuluuChart[muuluuSpawnIndex].time - now <= MUULUU_LOOKAHEAD
    ) {
        const note = muuluuChart[muuluuSpawnIndex];
        spawnMuuluuNote(note);
        muuluuActiveNotes.push(note);
        muuluuSpawnIndex++;
    }

    for (const note of [...muuluuActiveNotes]) {
        const dt = note.time - now;

        if (!note.judged && dt < -MUULUU_HIT_WINDOW) {
            registerMuuluuMiss(note);
        }

        if (note.judged && dt < -0.7) {
            if (note.el) note.el.remove();
            muuluuActiveNotes.splice(muuluuActiveNotes.indexOf(note), 1);
            continue;
        }

        if (note.el) {
            const left = MUULUU_HIT_X + (dt / MUULUU_LOOKAHEAD) * (100 - MUULUU_HIT_X);
            note.el.style.left = left + "%";
        }
    }

    // Сүүлийн нот өнгөрсний дараа дууг хүлээлгүй дуусгана
    if (
        muuluuChart.length > 0 &&
        muuluuSpawnIndex >= muuluuChart.length &&
        now > muuluuChart[muuluuChart.length - 1].time + MUULUU_END_DELAY
    ) {
        finishMuuluuRun();
        return;
    }

    const next = muuluuActiveNotes.find(n => !n.judged);
    if (next) {
        setMuuluuText("muuluu-chord-name", String(next.string));
        setMuuluuText("muuluu-chord-key", `Дараагийн нот: ${next.string}-р утас`);
    }

    muuluuRaf = requestAnimationFrame(muuluuTick);
}

function spawnMuuluuNote(note) {
    const layer = getMuuluuElement("muuluu-notes");
    if (!layer) return;

    const div = document.createElement("div");
    div.className = "muuluu-note";
    div.style.top = muuluuLaneTop(note.string) + "%";
    div.style.left = "100%";
    div.textContent = note.string;

    layer.appendChild(div);
    note.el = div;
}

// ===============================
// JUDGING
// ===============================

function registerMuuluuHit(note, perfect) {
    note.judged = true;
    if (note.el) note.el.classList.add("hit");

    guitarScore += perfect ? 100 : 60;
    guitarCombo++;
    guitarMaxCombo = Math.max(guitarMaxCombo, guitarCombo);

    updateMuuluuScore();
    setMuuluuFeedback(perfect ? "PERFECT! 🎸" : "GOOD!");
}

function registerMuuluuMiss(note) {
    note.judged = true;
    if (note.el) note.el.classList.add("missed");

    guitarMiss++;
    guitarCombo = 0;

    updateMuuluuScore();
    setMuuluuFeedback("MISS!");
}

// 1-6 дарагдах бүрт (гар болон дэлгэцийн товч хоёулаа энд ирнэ)
function pressMuuluuString(stringNo) {
    if (muuluuState !== "playing" || !guitarAudio) return;
    if (stringNo < 1 || stringNo > 6) return;

    const now = guitarAudio.currentTime;

    flashMuuluuButton(stringNo);

    // Бичих горим: дарсан цаг + утсыг хадгална
    if (muuluuRecording) {
        muuluuRecorded.push([Math.round(now * 100) / 100, stringNo]);
        setMuuluuText("muuluu-chord-name", String(stringNo));
        setMuuluuFeedback(`● ${stringNo}-р утас ✓  (${muuluuRecorded.length})`);
        return;
    }

    // Тухайн утсан дээрх хамгийн ойрын, дарагдаагүй нот
    let target = null;

    for (const n of muuluuActiveNotes) {
        if (n.judged || n.string !== stringNo) continue;
        if (Math.abs(n.time - now) > MUULUU_HIT_WINDOW) continue;
        if (!target || Math.abs(n.time - now) < Math.abs(target.time - now)) target = n;
    }

    if (target) {
        registerMuuluuHit(target, Math.abs(target.time - now) <= MUULUU_PERFECT_WINDOW);
    } else {
        guitarCombo = 0;
        updateMuuluuScore();
        setMuuluuFeedback("× буруу утас");
    }
}

function handleMuuluuKey(event) {
    if (event.repeat) return;
    if (!/^[1-6]$/.test(event.key)) return;

    pressMuuluuString(Number(event.key));
}

function updateMuuluuScore() {
    setMuuluuText("muuluu-score", guitarScore);
    setMuuluuText("muuluu-combo", guitarCombo);
    setMuuluuText("muuluu-miss", guitarMiss);
}

// ===============================
// END GAME
// ===============================

function finishMuuluuRun() {
    if (muuluuState === "ended") return;

    muuluuState = "ended";
    muuluuRunId++;

    cancelAnimationFrame(muuluuRaf);

    if (guitarAudio) {
        guitarAudio.onended = null;
        guitarAudio.pause();
    }

    for (const note of muuluuChart) {
        if (!note.judged) {
            note.judged = true;
            guitarMiss++;
        }
    }

    const game = getMuuluuElement("muuluu-guitar-game");
    if (!game) return;

    let body;
    let buttons = MUULUU_RESTART_BUTTON;

    if (muuluuRecording) {
        const json = JSON.stringify(muuluuRecorded);

        body = `
            <h2>⏺ Бичлэг дууслаа!</h2>
            <p>${muuluuRecorded.length} нот бичигдлээ.</p>
            <p>Доорх жагсаалтыг muuluu.js доторх <b>MUULUU_NOTES</b>-д хуулж тавь:</p>
            <textarea class="muuluu-record-output" readonly rows="5">${json}</textarea>
        `;
        console.log("MUULUU_NOTES =", json);
    } else if (guitarScore >= muuluuPassScore && muuluuChart.length > 0) {
        body = `
            <h2>🎉 Баяр хүргэе!</h2>
            <p>Score: ${guitarScore}</p>
            <p>Max combo: ${guitarMaxCombo}</p>
            <p>Miss: ${guitarMiss}</p>
            <h3>Чи тэнцлээ! Гайхалтай тоглолоо ❤️</h3>
        `;
        buttons = "";
        muuluuVictoryTimer = setTimeout(startMuuluuVictory, 900);
    } else {
        body = `
            <h2>🎸 Тоглоом дууслаа!</h2>
            <p>Score: ${guitarScore} / ${muuluuPassScore}</p>
            <p>Max combo: ${guitarMaxCombo}</p>
            <p>Miss: ${guitarMiss}</p>
            <h3>Тэнцэхийн тулд ${muuluuPassScore} оноо авах хэрэгтэй. Дахин оролдоод үз!</h3>
        `;
    }

    game.innerHTML = `
        <div class="muuluu-game-result">
            ${body}
            ${buttons}
        </div>
    `;
}

// VICTORY: САЛЮТ + GIF -> ДАРААГИЙН ДҮР
// ===============================

function stopMuuluuFireworks() {
    if (muuluuFireworkRaf !== null) {
        cancelAnimationFrame(muuluuFireworkRaf);
        muuluuFireworkRaf = null;
    }
    if (muuluuFireworkTimer !== null) {
        clearInterval(muuluuFireworkTimer);
        muuluuFireworkTimer = null;
    }
    if (muuluuFireworkResize !== null) {
        window.removeEventListener("resize", muuluuFireworkResize);
        muuluuFireworkResize = null;
    }
}

function startMuuluuFireworks(canvas) {
    stopMuuluuFireworks();

    const ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;

    const palette = ["#ff5c8a", "#ffd166", "#06d6a0", "#4ea8de", "#c77dff", "#ff9f1c", "#a8e6cf", "#ffffff"];
    const particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    muuluuFireworkResize = resize;
    window.addEventListener("resize", resize);

    function burst(cx, cy) {
        const count = 38;
        const main = palette[Math.floor(Math.random() * palette.length)];

        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
            const speed = 1.1 + Math.random() * 2.8;
            const accent = Math.random() < 0.3;

            particles.push({
                x: cx, y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                gravity: 0.028,
                drag: 0.989,
                alpha: 1,
                decay: 0.0055 + Math.random() * 0.0045,
                size: 2.2 + Math.random() * 2.6,
                color: accent ? palette[Math.floor(Math.random() * palette.length)] : main,
                twinkle: Math.random() < 0.35
            });
        }
    }

    resize();
    burst(canvas.width * 0.25, canvas.height * 0.34);
    burst(canvas.width * 0.75, canvas.height * 0.34);

    muuluuFireworkTimer = setInterval(() => {
        burst(
            canvas.width * (0.16 + Math.random() * 0.68),
            canvas.height * (0.18 + Math.random() * 0.45)
        );
    }, 560);

    function frame() {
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

        muuluuFireworkRaf = requestAnimationFrame(frame);
    }

    muuluuFireworkRaf = requestAnimationFrame(frame);
}

// GIF олдохгүй бол ашиглах нөөц pixel art дүр (misheel.js-тэй ижил)
function createMuuluuFallbackCharacter() {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128" shape-rendering="crispEdges">
        <rect width="64" height="64" fill="#ffffff"/>
        <rect x="20" y="6" width="24" height="6" fill="#4a2e1b"/>
        <rect x="16" y="10" width="32" height="8" fill="#5c3a21"/>
        <rect x="14" y="18" width="36" height="16" fill="#4a2e1b"/>
        <rect x="12" y="24" width="6" height="14" fill="#5c3a21"/>
        <rect x="46" y="24" width="6" height="14" fill="#5c3a21"/>
        <rect x="14" y="34" width="6" height="6" fill="#3b2314"/>
        <rect x="44" y="34" width="6" height="6" fill="#3b2314"/>
        <rect x="20" y="14" width="24" height="18" fill="#ffd8be"/>
        <rect x="20" y="12" width="24" height="5" fill="#5c3a21"/>
        <rect x="18" y="15" width="6" height="7" fill="#4a2e1b"/>
        <rect x="38" y="15" width="6" height="6" fill="#4a2e1b"/>
        <rect x="24" y="22" width="4" height="5" fill="#18181b"/>
        <rect x="36" y="22" width="4" height="5" fill="#18181b"/>
        <rect x="25" y="23" width="1" height="2" fill="#ffffff"/>
        <rect x="37" y="23" width="1" height="2" fill="#ffffff"/>
        <rect x="21" y="27" width="3" height="2" fill="#f9a8d4"/>
        <rect x="40" y="27" width="3" height="2" fill="#f9a8d4"/>
        <rect x="30" y="29" width="4" height="1" fill="#be123c"/>
        <rect x="28" y="32" width="8" height="3" fill="#ffd8be"/>
        <rect x="20" y="35" width="24" height="10" fill="#f8fafc"/>
        <rect x="31" y="35" width="2" height="10" fill="#cbd5e1"/>
        <rect x="15" y="36" width="5" height="8" fill="#f8fafc"/>
        <rect x="44" y="36" width="5" height="8" fill="#f8fafc"/>
        <rect x="15" y="44" width="5" height="4" fill="#ffd8be"/>
        <rect x="44" y="44" width="5" height="4" fill="#ffd8be"/>
        <rect x="21" y="45" width="22" height="11" fill="#18181b"/>
        <rect x="31" y="49" width="2" height="7" fill="#09090b"/>
        <rect x="20" y="56" width="9" height="4" fill="#ffffff"/>
        <rect x="20" y="59" width="9" height="1" fill="#18181b"/>
        <rect x="35" y="56" width="9" height="4" fill="#ffffff"/>
        <rect x="35" y="59" width="9" height="1" fill="#18181b"/>
    </svg>`;

    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function loadMuuluuVictoryGif(img) {
    // Дуу олдсон замаас эхлэн шалгана
    const bases = [
        ...MUULUU_BASES.slice(muuluuBaseIndex),
        ...MUULUU_BASES.slice(0, muuluuBaseIndex)
    ];

    const candidates = [];

    for (const base of bases) {
        for (const name of MUULUU_VICTORY_GIF_NAMES) {
            candidates.push(base + encodeURIComponent(name));
        }
    }

    candidates.push(createMuuluuFallbackCharacter());

    let i = 0;

    img.onerror = () => {
        i++;
        if (i < candidates.length) img.src = candidates[i];
        else img.onerror = null;
    };

    img.src = candidates[0];
}

function startMuuluuVictory() {
    clearTimeout(muuluuVictoryTimer);


    const overlay = document.createElement("div");
    overlay.id = "muuluu-victory-overlay";
    overlay.className = "muuluu-victory-overlay";

    const nextName = String(NEXT_CHARACTER.name || "").toUpperCase();
    const status = nextName
        ? `LEVEL 9 — ${nextName}-ИЙН ӨРӨӨ РҮҮ ШИЛЖИЖ БАЙНА...`
        : "ДАРААГИЙН ХЭСЭГ РҮҮ ШИЛЖИЖ БАЙНА...";

    overlay.innerHTML = `
        <canvas class="muuluu-fireworks-canvas"></canvas>
        <div class="muuluu-victory-window">
            <div class="muuluu-xp-titlebar">
                <span>VICTORY.EXE — GUITAR STAGE COMPLETE</span>
                <div class="muuluu-xp-window-buttons"><span>★</span></div>
            </div>
            <div class="muuluu-victory-body">
                <div class="muuluu-victory-gif-frame">
                    <img alt="Баяр хүргэе GIF">
                </div>
                <div class="muuluu-victory-title">БАЯР ХҮРГЭЕ! ТА ГИТАРЫН ҮЕИЙГ ДАВЛАА</div>
                <div class="muuluu-victory-status">${status}</div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    loadMuuluuVictoryGif(overlay.querySelector("img"));
    startMuuluuFireworks(overlay.querySelector("canvas"));

    requestAnimationFrame(() => overlay.classList.add("show"));

    muuluuVictoryTimer = setTimeout(moveToNextMuuluuCharacter, 5600);
}

function moveToNextMuuluuCharacter() {
    stopMuuluuFireworks();

    // Дараагийн дүрийн нэр өгсөн үед л хадгална (misheel.js-тэй ижил түлхүүрүүд)
    if (NEXT_CHARACTER.name) {
        try {
            localStorage.setItem("selectedDoctor", JSON.stringify(NEXT_CHARACTER));
            localStorage.setItem("resumeDoctorStory", "true");
        } catch (e) {
            // localStorage ашиглах боломжгүй үед алдаа гаргахгүй
        }
    }

    window.dispatchEvent(new CustomEvent("muuluu:complete", {
        detail: { score: guitarScore }
    }));

    try {
        window.location.href = MUULUU_NEXT_URL;
    } catch (e) {
        if (MUULUU_FALLBACK_URL) window.location.href = MUULUU_FALLBACK_URL;
        return;
    }

    setTimeout(() => {
        if (MUULUU_FALLBACK_URL && window.location.pathname.includes("muuluu.html")) {
            window.location.href = MUULUU_FALLBACK_URL;
        }
    }, 350);
}

// ===============================
// INITIALIZE
// ===============================

document.addEventListener("DOMContentLoaded", initMuuluuStory);