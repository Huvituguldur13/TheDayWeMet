// ===============================
// HUVIA STORY
// ===============================

// image_folder-ийн байж болох замууд. Эхний ажилласан замыг автоматаар сонгоно.
const HUVIA_BASES = [
    "../../image_folder/",
    "../image_folder/",
    "image_folder/",
    "./"
];

const HUVIA_BACKGROUND = "huvia_shiree.jpeg";
const HUVIA_SONG = "durlal_chi_yu_husne_ve.mp3";

// ===============================
// DIALOGUE
// ===============================

const HUVIA_DIALOGUE = [
    { speaker: "Huvia", text: "hi odnoo egch", bg: "huvia_shiree.jpeg" },
    { speaker: "Odnoo", text: "hi2", bg: "huu.jpg" },
    { speaker: "Huvia", text: "yoo bi en ajlaas bur tiired bnaa", bg: "huvia_shiree.jpeg" },
    { speaker: "Odnoo", text: "harin time nza, bi bas odo hedhen uda yvl angli hele duusgala", bg: "huu.jpg" },
    { speaker: "Huvia", text: "Nre ta gitar suri gd bsn, unudrus ehlehu", bg: "huvia_shiree.jpeg" },
    { speaker: "Odnoo", text: "yu odo shudu nza", bg: "huu.jpg" },
    { speaker: "Huvia", text: "mhm mai", bg: "huvia_shiree.jpeg" }
];

// ===============================
// ДАРААГИЙН ДҮР РҮҮ ШИЛЖИХ
// ===============================

// Энэ оноог авбал салют гарч, дараагийн дүр рүү шилжинэ
const HUVIA_PASS_SCORE = 4000;

// Дараагийн дүр (misheel.js-ийн NEXT_CHARACTER_ENHJIN-тэй ижил бүтэцтэй).
// ЭНД дараагийн дүрийнхээ нэр, зургийг бичнэ.
const NEXT_CHARACTER = {
    name: "Hvslen",
    img: "hvslen.gif",
    roomImg: "hvslen_shiree.jpeg"
};

// Салютын дараа очих хуудас (misheel.js-тэй ижил үндсэн хуудас)
const HUVIA_NEXT_URL = "../hvslen/hvslen.html";

// Баярын GIF-ийн нэрс (image_folder дотор байгаа). Олдохгүй бол pixel дүр гарна.
const HUVIA_VICTORY_GIF_NAMES = [
    "huvia.gif",
    "file_000000006c608206a2fab851bcf2d0b3.gif",
    "file_000000006c608206a2fab851bcf2d0b3_2.gif",
    "bayar.gif",
    "emch_bayar.gif"
];

// Дууны үг chord-оосоо хэдэн секунд хоцорч/түрүүлж гарахыг тааруулах (секундээр, + бол хоцрох)
const HUVIA_LYRIC_OFFSET = 0;

// ===============================
// GUITAR SETTINGS  (ЭНД ТОХИРУУЛНА)
// ===============================

// 1 = Em, 2 = F, 3 = C, 4 = G, 5 = Am, 6 = Dm, 7 = D
const GUITAR_CHORDS = [
    { chord: "Em", key: "1" },
    { chord: "F",  key: "2" },
    { chord: "C",  key: "3" },
    { chord: "G",  key: "4" },
    { chord: "Am", key: "5" },
    { chord: "Dm", key: "6" },
    { chord: "D",  key: "7" }
];

// ---- ДУУНЫ CHORD-ИЙН ДАРААЛАЛ (үгийн дагуу, нийт 90 chord) ----
const HUVIA_SONG_CHORDS = [
    "G C G C Am G Am D G C G C Am G Am D",          // Эхний шүлэг
    "G D C G D C Em D C Am C D G",                   // Дахилт 1
    "G C G C Am G Am D",                             // Бадаг 1
    "G C G C Am G Am D",                             // Бадаг 2
    "G D C G D C Em D C Am C D C",                   // Дахилт 2
    "G C G C G C D",                                 // Соло
    "G D C G D C Em D C Am C D C",                   // Дахилт 3
    "G D C G D C Em D C Am D G"                      // Төгсгөл
].join(" ").split(" ");

// ---- Chord бүр хэдэн секундэд эхлэхийг энд хадгална ----
// "⏺ Бичих" товчоор дуугаа тоглуулж, chord бүр солигдох мөчид Space дар.
// Дууссаны дараа гарсан жагсаалтыг доорх массивт хуулж тавина.
// Жишээ: [2.1, 3.9, 5.6, ...]  (HUVIA_SONG_CHORDS-той ижил урттай)
const HUVIA_CHORD_TIMES = [];

// Дээрх жагсаалт хоосон/дутуу үед ашиглах ойролцоо тооцоо:
const HUVIA_SONG_BPM = 100;          // дууны BPM
const HUVIA_FIRST_CHORD_SEC = 2;     // эхний chord хэдэн секундэд гарах
const HUVIA_BEATS_PER_CHORD = 4;     // хэдэн цохилт тутамд chord солигдох

// ---- ДУУНЫ ҮГ: [мөр, тэр мөрөнд орох chord-ын тоо] ----
// Нийт chord-ын тоо HUVIA_SONG_CHORDS-той (90) тэнцүү байх ёстой.
const HUVIA_LYRICS_RAW = [
    // Эхний шүлэг
    ["Айлчилж ирсэн зүүд чихэнд шивнэсэн үг", 2],
    ["Амьсгаа даран байж сонссон зүрх", 2],
    ["Эргэж харах бүрт биелэлээ олсон зүүд хэд билээ", 3],
    ["Хэн хэлж чадах вэ", 1],
    ["Төөрч явсан салхины аялсан аялгуу", 2],
    ["Тэнгэрт ганцаардаж үлдсэн үүл", 2],
    ["Дэвтэрт бичсэн миний хэдэн шүлгийг уншаад", 3],
    ["Уяран асгарсан", 1],
    // Дахилт 1
    ["Сэрж чадамгүй дурласан зүрхээ", 3],
    ["Сэтгэлдээ би яаж ойлгуулах вэ", 3],
    ["Сэвтээж боломгүй нандин хайр минь", 3],
    ["Чамд би яаж хэлэх вэ", 1],
    ["Дурлал чи надаас юу хүснэ вэ", 3],
    // Бадаг 1
    ["Нууцлаж болдоггүй хайр зүрхэнд минь цохилсон", 2],
    ["Нуурын эрэгт биднийг дуудсан", 2],
    ["Зөөлөн урсгалт цагаан далбаат завь хөвсөөр", 3],
    ["Алсын замд далласан", 1],
    // Бадаг 2
    ["Хайраа илчилсэн үгийг чинь би сонсоод", 2],
    ["Харцаа салгаж ядан зогсоод", 2],
    ["Холдохын аргагүй зүүд намайг ховсдож", 3],
    ["Тэнд үлдэхийг ятгасан", 1],
    // Дахилт 2
    ["Сэрж чадамгүй дурласан зүрхээ", 3],
    ["Сэтгэлдээ би яаж ойлгуулах вэ", 3],
    ["Сэвтээж боломгүй нандин хайр минь", 3],
    ["Чамд би яаж хэлэх вэ", 1],
    ["Дурлал чи надаас юу хүснэ вэ", 3],
    // Соло
    ["♪ ♪ ♪   Соло   ♪ ♪ ♪", 7],
    // Дахилт 3
    ["Сэрж чадамгүй дурласан зүрхээ", 3],
    ["Сэтгэлдээ би яаж ойлгуулах вэ", 3],
    ["Сэвтээж боломгүй нандин хайр минь", 3],
    ["Чамд би яаж хэлэх вэ", 1],
    ["Дурлал чи надаас юу хүснэ вэ", 3],
    // Төгсгөл
    ["Дурлал юу хүснэ вэ", 3],
    ["Сэтгэлд энийг яаж ойлгуулах вэ", 3],
    ["Сэвтээж боломгүй нандин хайр минь", 2],
    ["Чамд яаж хэлэх вэ", 1],
    ["Дурлал чи надаас юу хүснэ вэ", 3]
];

// Мөр бүр хэддүгээр chord-оос эхлэхийг тооцоолно
const HUVIA_LYRICS = (() => {
    let idx = 0;
    const lines = HUVIA_LYRICS_RAW.map(([text, count]) => {
        const line = { text, start: idx, chords: HUVIA_SONG_CHORDS.slice(idx, idx + count) };
        idx += count;
        return line;
    });
    if (idx !== HUVIA_SONG_CHORDS.length) {
        console.warn("Үг ба chord-ын тоо таарахгүй байна:", idx, "vs", HUVIA_SONG_CHORDS.length);
    }
    return lines;
})();

const HUVIA_LYRICS_PER_PAGE = 4;

const HUVIA_LOOKAHEAD = 2.5;         // note хэдэн секундийн өмнөөс гарч эхлэх
const HUVIA_HIT_WINDOW = 0.35;       // ± хэдэн секундэд дарахад тооцох
const HUVIA_PERFECT_WINDOW = 0.15;   // PERFECT-ийн хязгаар
const HUVIA_HIT_X = 18;              // hit line-ийн байрлал (% зүүнээс)

// ===============================
// STANDARD GUITAR CHORD SHAPES
// 6-р утаснаас 1-р утас хүртэл
// 0 = задгай утас, -1 = тоглохгүй
// ===============================

const HUVIA_CHORD_SHAPES = {
    Em: { frets: [0, 2, 2, 0, 0, 0],   fingers: ["", "2", "3", "", "", ""] },
    F:  { frets: [1, 3, 3, 2, 1, 1],   fingers: ["1", "3", "4", "2", "1", "1"] },
    C:  { frets: [-1, 3, 2, 0, 1, 0],  fingers: ["", "3", "2", "", "1", ""] },
    G:  { frets: [3, 2, 0, 0, 0, 3],   fingers: ["2", "1", "", "", "", "3"] },
    Am: { frets: [-1, 0, 2, 2, 1, 0],  fingers: ["", "", "2", "3", "1", ""] },
    Dm: { frets: [-1, -1, 0, 2, 3, 1], fingers: ["", "", "", "2", "3", "1"] },
    D:  { frets: [-1, -1, 0, 2, 3, 2], fingers: ["", "", "", "1", "3", "2"] }
};

// ===============================
// STATE
// ===============================

let currentLineIndex = 0;
let huviaActiveDialogue = HUVIA_DIALOGUE;
let huviaOnDialogueEnd = null;
let guitarGameStarted = false;

let guitarAudio = null;
let huviaBaseIndex = 0;

// idle | loading | countdown | playing | ended
let huviaState = "idle";
let huviaRunId = 0;
let huviaRecording = false;
let huviaLastRecording = false;

let guitarScore = 0;
let guitarCombo = 0;
let guitarMaxCombo = 0;
let guitarMiss = 0;

let huviaChart = [];
let huviaActiveNotes = [];
let huviaSpawnIndex = 0;
let huviaShownNote = null;
let huviaRecorded = [];

let huviaCountdownTimer = null;
let huviaRaf = 0;

let huviaLineTimes = [];
let huviaLyricPage = -1;
let huviaLyricCurrent = -1;

let huviaVictoryTimer = null;
let huviaFireworkRaf = null;
let huviaFireworkTimer = null;
let huviaFireworkResize = null;

const HUVIA_RESTART_BUTTON =
    '<button type="button" id="huvia-restart-btn">↻ Дахин эхлүүлэх</button>';

// ===============================
// HELPERS
// ===============================

function getHuviaElement(id) {
    return document.getElementById(id);
}

function setHuviaText(id, text) {
    const el = getHuviaElement(id);
    if (el) el.textContent = text;
}

function setHuviaFeedback(text) {
    setHuviaText("huvia-feedback", text);
}

function huviaUrl(file, baseIndex = huviaBaseIndex) {
    return HUVIA_BASES[baseIndex] + encodeURIComponent(file);
}

function huviaChordByKey(key) {
    return GUITAR_CHORDS.find(c => c.key === key) || null;
}

// ===============================
// ROOM BACKGROUND
// ===============================

function setHuviaBackground(filename) {
    const bg = getHuviaElement("huviaRoomBg");
    if (!bg || !filename) return;

    let attempts = 0;

    // Зам буруу бол дараагийн замыг автоматаар туршина
    bg.onerror = () => {
        attempts++;
        if (attempts >= HUVIA_BASES.length) {
            bg.onerror = null;
            return;
        }
        huviaBaseIndex = (huviaBaseIndex + 1) % HUVIA_BASES.length;
        bg.src = huviaUrl(filename);
    };

    bg.src = huviaUrl(filename);
}

// ===============================
// STORY
// ===============================

function initHuviaStory() {
    currentLineIndex = 0;
    huviaActiveDialogue = HUVIA_DIALOGUE;
    huviaOnDialogueEnd = startHuviaGuitarGame;

    setHuviaBackground(HUVIA_BACKGROUND);
    renderHuviaLine();

    const dialogueBox = getHuviaElement("huvia-dialogue-box");
    if (dialogueBox) {
        dialogueBox.addEventListener("click", nextHuviaLine);
    }

    // Нэг л удаа залгана: innerHTML солигдсон ч товчнууд ажилласаар байна
    const game = getHuviaElement("huvia-guitar-game");
    if (game) {
        game.addEventListener("click", handleHuviaGameClick);
    }

    document.addEventListener("keydown", handleHuviaKey);
}

function renderHuviaLine() {
    const dialogueBox = getHuviaElement("huvia-dialogue-box");

    if (currentLineIndex >= huviaActiveDialogue.length) {
        if (dialogueBox) dialogueBox.classList.add("hidden");

        if (huviaOnDialogueEnd) huviaOnDialogueEnd();
        return;
    }

    const line = huviaActiveDialogue[currentLineIndex];

    if (line.bg) setHuviaBackground(line.bg);

    setHuviaText("huvia-speaker", line.speaker);
    setHuviaText("huvia-text", line.text);
}

function nextHuviaLine() {
    if (guitarGameStarted) return;

    currentLineIndex++;
    renderHuviaLine();
}

// ===============================
// GAME START / UI
// ===============================

function startHuviaGuitarGame() {
    if (guitarGameStarted) return;

    guitarGameStarted = true;

    const game = getHuviaElement("huvia-guitar-game");
    if (game) game.classList.remove("hidden");

    createHuviaLyricsWindow();
    createHuviaGuitarUI();
}

function createHuviaGuitarUI() {
    const game = getHuviaElement("huvia-guitar-game");
    if (!game) return;

    huviaState = "idle";
    huviaShownNote = null;
    huviaActiveNotes = [];

    game.innerHTML = `
        <div class="huvia-guitar-panel">

            <div class="huvia-xp-titlebar">
                <span>🎸 Guitar Player</span>
                <div class="huvia-xp-window-buttons">
                    <span>_</span><span>□</span><span>×</span>
                </div>
            </div>

            <div class="huvia-xp-tabs">
                <button type="button" class="huvia-xp-tab active" data-tab="guitar">Guitar</button>
                <button type="button" class="huvia-xp-tab" data-tab="chords">Chords</button>
            </div>

            <div class="huvia-game-layout" id="huvia-game-layout" data-active-tab="guitar">

                <section class="huvia-game-main" id="huvia-guitar-tab">

                    <div class="huvia-guitar-heading">
                        <h2>🎸 Дурлал чи юу хүснэ вэ?</h2>

                        <div class="huvia-game-info">
                            <span>Score: <b id="huvia-score">0</b></span>
                            <span>Combo: <b id="huvia-combo">0</b></span>
                            <span>Miss: <b id="huvia-miss">0</b></span>
                            <span>Зорилго: <b>${HUVIA_PASS_SCORE}</b></span>
                        </div>
                    </div>

                    <div class="huvia-guitar-controls">
                        <button type="button" id="huvia-start-btn">▶ Эхлүүлэх</button>
                        <button type="button" id="huvia-record-btn">⏺ Бичих</button>
                        <button type="button" id="huvia-restart-btn">↻ Дахин эхлүүлэх</button>
                    </div>

                    <div class="huvia-current-chord">
                        <div id="huvia-chord-name">READY</div>
                        <div id="huvia-chord-key">Дуу эхлэхэд бэлдээрэй!</div>
                    </div>

                    <div class="huvia-fretboard" id="huvia-fretboard">
                        <div id="huvia-countdown" class="huvia-countdown hidden">3</div>

                        <div class="huvia-fret-lines"></div>
                        <div class="huvia-hit-line"></div>

                        <div class="huvia-strings">
                            <div class="huvia-string"></div>
                            <div class="huvia-string"></div>
                            <div class="huvia-string"></div>
                            <div class="huvia-string"></div>
                            <div class="huvia-string"></div>
                            <div class="huvia-string"></div>
                        </div>

                        <div id="huvia-finger-positions" aria-label="Аккордын хурууны байрлал"></div>
                        <div id="huvia-notes"></div>
                    </div>

                    <div id="huvia-feedback">READY</div>

                </section>

                <aside id="huvia-chord-tab" class="huvia-chord-tab">
                    <div class="huvia-chord-tab-heading">
                        <strong>Аккордын барилтууд</strong>
                    </div>
                    <div id="huvia-chord-tab-current" class="huvia-chord-tab-current">
                        Одоогийн аккорд: Em
                    </div>
                    <div id="huvia-chord-list" class="huvia-chord-list"></div>
                </aside>

            </div>
        </div>
    `;

    renderHuviaChordTab();
    renderHuviaFingers("Em");
    setHuviaChordTabCurrent("Em");
    updateHuviaScore();
    setHuviaButtons();
}

function setHuviaButtons() {
    const idle = huviaState === "idle";

    const startBtn = getHuviaElement("huvia-start-btn");
    const recordBtn = getHuviaElement("huvia-record-btn");

    if (startBtn) startBtn.disabled = !idle;
    if (recordBtn) recordBtn.disabled = !idle;
}

// ===============================
// CLICK HANDLING (delegation)
// ===============================

function handleHuviaGameClick(event) {

    const tabBtn = event.target.closest(".huvia-xp-tab");

    if (tabBtn) {
        const layout = getHuviaElement("huvia-game-layout");

        document.querySelectorAll(".huvia-xp-tab")
            .forEach(t => t.classList.toggle("active", t === tabBtn));

        if (layout) layout.dataset.activeTab = tabBtn.dataset.tab;
        return;
    }

    const card = event.target.closest("[data-huvia-chord]");

    if (card) {
        renderHuviaFingers(card.dataset.huviaChord);
        setHuviaChordTabCurrent(card.dataset.huviaChord);
        return;
    }

    const btn = event.target.closest("button");
    if (!btn) return;

    if (btn.id === "huvia-start-btn") startHuviaRun(false);
    else if (btn.id === "huvia-record-btn") startHuviaRun(true);
    else if (btn.id === "huvia-restart-btn") restartHuviaRun();
}

// ===============================
// CHORD DIAGRAMS (Chords tab)
// ===============================

function createHuviaChordDiagram(chordName) {
    const shape = HUVIA_CHORD_SHAPES[chordName];
    if (!shape) return "";

    // Стандарт диаграм: зүүн талд 6-р утас (бага E), баруун талд 1-р утас
    const frets = shape.frets;
    const fingers = shape.fingers;

    const strings = Array.from({ length: 6 }, (_, i) => {
        const x = 12 + i * 15;
        return `<line x1="${x}" y1="24" x2="${x}" y2="88" class="huvia-diagram-string"/>`;
    }).join("");

    const fretLines = Array.from({ length: 4 }, (_, i) => {
        const y = 24 + i * 16;
        return `<line x1="12" y1="${y}" x2="87" y2="${y}" class="huvia-diagram-fret"/>`;
    }).join("");

    const markers = frets.map((fret, i) => {
        const x = 12 + i * 15;

        if (fret === -1) {
            return `<text x="${x}" y="15" text-anchor="middle" class="huvia-diagram-muted">×</text>`;
        }

        if (fret === 0) {
            return `<circle cx="${x}" cy="13" r="3.5" class="huvia-diagram-open"/>`;
        }

        const y = 24 + (fret - 0.5) * 16;

        return `
            <circle cx="${x}" cy="${y}" r="5.5" class="huvia-diagram-dot"/>
            <text x="${x}" y="${y + 2.5}" text-anchor="middle"
                  class="huvia-diagram-finger">${fingers[i] || ""}</text>
        `;
    }).join("");

    return `
        <svg class="huvia-chord-diagram" viewBox="0 0 99 96" role="img"
             aria-label="${chordName} аккордын барилт">
            ${strings}${fretLines}${markers}
        </svg>
    `;
}

function renderHuviaChordTab() {
    const list = getHuviaElement("huvia-chord-list");
    if (!list) return;

    list.innerHTML = Object.keys(HUVIA_CHORD_SHAPES).map(name => `
        <button type="button" class="huvia-chord-card" data-huvia-chord="${name}">
            <span class="huvia-chord-card-name">${name}</span>
            ${createHuviaChordDiagram(name)}
        </button>
    `).join("");
}

function setHuviaChordTabCurrent(chordName) {
    setHuviaText("huvia-chord-tab-current", `Одоогийн аккорд: ${chordName}`);

    document.querySelectorAll(".huvia-chord-card").forEach(card => {
        card.classList.toggle("selected", card.dataset.huviaChord === chordName);
    });
}

// ===============================
// FINGER POSITIONS ON FRETBOARD
// ===============================

function renderHuviaFingers(chordName) {
    const target = getHuviaElement("huvia-finger-positions");
    const shape = HUVIA_CHORD_SHAPES[chordName];

    if (!target || !shape) return;

    // Хэвтээ fretboard: дээд талд 1-р утас
    const fretsTopToBottom = [...shape.frets].reverse();
    const fingersTopToBottom = [...shape.fingers].reverse();

    target.innerHTML = fretsTopToBottom.map((fret, row) => {
        if (fret <= 0) return "";

        const left = 8 + (fret - 0.5) * 11.5;
        const top = 8.3 + row * 16.65;
        const finger = fingersTopToBottom[row] || "";

        return `
            <span class="huvia-finger-dot"
                  style="left:${left}%;top:${top}%"
                  title="${chordName} — ${fret}-р лад">${finger}</span>
        `;
    }).join("");
}

function showHuviaChord(chordName, keyText) {
    setHuviaText("huvia-chord-name", chordName);
    if (keyText !== undefined) setHuviaText("huvia-chord-key", keyText);

    renderHuviaFingers(chordName);
    setHuviaChordTabCurrent(chordName);
}

// ===============================
// AUDIO LOADING
// ===============================

function tryLoadHuviaAudio(url) {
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

async function loadHuviaAudio() {
    if (guitarAudio && guitarAudio.readyState >= 1) return guitarAudio;

    const tried = [];

    for (let i = 0; i < HUVIA_BASES.length; i++) {
        const index = (huviaBaseIndex + i) % HUVIA_BASES.length;
        const url = huviaUrl(HUVIA_SONG, index);

        try {
            const audio = await tryLoadHuviaAudio(url);
            huviaBaseIndex = index;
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

function getHuviaChordTimes() {
    const seq = HUVIA_SONG_CHORDS;
    const step = (60 / HUVIA_SONG_BPM) * HUVIA_BEATS_PER_CHORD;

    // Бичсэн цагууд + дутуу хэсгийг ижил зайгаар нөхнө
    const times = HUVIA_CHORD_TIMES.slice(0, seq.length);

    while (times.length < seq.length) {
        times.push(times.length
            ? times[times.length - 1] + step
            : HUVIA_FIRST_CHORD_SEC);
    }

    return times;
}

function buildHuviaChart(duration) {
    const times = getHuviaChordTimes();

    return HUVIA_SONG_CHORDS
        .map((name, i) => {
            const c = GUITAR_CHORDS.find(g => g.chord === name);
            if (!c) return null;
            return { time: times[i], key: c.key, chord: name, judged: false, el: null };
        })
        .filter(n => n && (!isFinite(duration) || n.time < duration));
}

// ===============================
// RUN CONTROL
// ===============================

function stopHuviaRun() {
    huviaRunId++;

    clearInterval(huviaCountdownTimer);
    cancelAnimationFrame(huviaRaf);

    if (guitarAudio) {
        guitarAudio.onended = null;
        guitarAudio.pause();
        try { guitarAudio.currentTime = 0; } catch (e) { /* ignore */ }
    }
}

function restartHuviaRun() {
    stopHuviaRun();
    createHuviaGuitarUI();
    startHuviaRun(huviaLastRecording);
}

async function startHuviaRun(record) {
    if (huviaState !== "idle") return;

    huviaState = "loading";
    huviaRecording = !!record;
    huviaLastRecording = huviaRecording;

    const myRun = ++huviaRunId;

    setHuviaButtons();
    setHuviaFeedback("Дуу ачаалж байна...");

    let audio;

    try {
        audio = await loadHuviaAudio();
    } catch (err) {
        if (myRun !== huviaRunId) return;

        huviaState = "idle";
        setHuviaButtons();
        setHuviaFeedback("Дууны файл олдсонгүй! (" + HUVIA_SONG + ") — image_folder-ийн замыг шалга.");
        return;
    }

    if (myRun !== huviaRunId) return;

    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0.7;
    audio.onended = finishHuviaRun;

    // Тоглолтын мэдээллийг шинээр эхлүүлнэ
    guitarScore = 0;
    guitarCombo = 0;
    guitarMaxCombo = 0;
    guitarMiss = 0;
    updateHuviaScore();

    const notesLayer = getHuviaElement("huvia-notes");
    if (notesLayer) notesLayer.innerHTML = "";

    huviaActiveNotes = [];
    huviaSpawnIndex = 0;
    huviaShownNote = null;
    huviaRecorded = [];
    huviaChart = huviaRecording ? [] : buildHuviaChart(audio.duration);

    if (huviaRecording) {
        showHuviaChord(HUVIA_SONG_CHORDS[0], "Chord бүр эхлэх мөчид Space дар");
    }

    const chordTimes = getHuviaChordTimes();
    huviaLineTimes = HUVIA_LYRICS.map(l => chordTimes[l.start] + HUVIA_LYRIC_OFFSET);

    runHuviaCountdown(myRun);
}

function runHuviaCountdown(myRun) {
    huviaState = "countdown";
    setHuviaButtons();

    showHuviaLyrics(true);
    setHuviaLyricLine(huviaRecording ? 0 : -1);

    const countdown = getHuviaElement("huvia-countdown");

    let count = 3;

    if (countdown) {
        countdown.classList.remove("hidden");
        countdown.textContent = count;
    }

    setHuviaFeedback(huviaRecording
        ? "Бичих горим: chord бүр эхлэх мөчид Space дар"
        : "Бэлдээрэй...");

    huviaCountdownTimer = setInterval(() => {
        if (myRun !== huviaRunId) {
            clearInterval(huviaCountdownTimer);
            return;
        }

        count--;

        if (count > 0) {
            if (countdown) countdown.textContent = count;
            return;
        }

        clearInterval(huviaCountdownTimer);
        if (countdown) countdown.classList.add("hidden");

        beginHuviaPlayback(myRun);
    }, 1000);
}

function beginHuviaPlayback(myRun) {
    guitarAudio.play()
        .then(() => {
            if (myRun !== huviaRunId) {
                guitarAudio.pause();
                return;
            }

            huviaState = "playing";
            setHuviaButtons();
            setHuviaFeedback(huviaRecording ? "● Бичиж байна..." : "GO! 🎸");

            huviaTick();
        })
        .catch(err => {
            console.warn("Audio error:", err);

            if (myRun !== huviaRunId) return;

            huviaState = "idle";
            setHuviaButtons();
            setHuviaFeedback("Дуу тоглуулах боломжгүй байна. ▶ Эхлүүлэх товчийг дахин дар.");
        });
}

// ===============================
// MAIN LOOP (дууны цагаар явна)
// ===============================

function huviaTick() {
    if (huviaState !== "playing" || !guitarAudio) return;

    const now = guitarAudio.currentTime;

    // 1) Шинэ note үүсгэх
    while (
        huviaSpawnIndex < huviaChart.length &&
        huviaChart[huviaSpawnIndex].time - now <= HUVIA_LOOKAHEAD
    ) {
        const note = huviaChart[huviaSpawnIndex];
        spawnHuviaNote(note);
        huviaActiveNotes.push(note);
        huviaSpawnIndex++;
    }

    // 2) Байрлал шинэчлэх, алдсан note-ыг MISS болгох, хуучныг арилгах
    for (const note of [...huviaActiveNotes]) {
        const dt = note.time - now;

        if (!note.judged && dt < -HUVIA_HIT_WINDOW) {
            registerHuviaMiss(note);
        }

        if (note.judged && dt < -0.7) {
            if (note.el) note.el.remove();
            huviaActiveNotes.splice(huviaActiveNotes.indexOf(note), 1);
            continue;
        }

        if (note.el) {
            const left = HUVIA_HIT_X + (dt / HUVIA_LOOKAHEAD) * (100 - HUVIA_HIT_X);
            note.el.style.left = left + "%";
        }
    }

    // 2.5) Дууны үг
    updateHuviaLyrics(now);

    // 3) Дараагийн chord-ын барилтыг харуулах
    const next = huviaActiveNotes.find(n => !n.judged);

    if (next && next !== huviaShownNote) {
        huviaShownNote = next;
        showHuviaChord(next.chord, `Дар: ${next.key}`);
    }

    huviaRaf = requestAnimationFrame(huviaTick);
}

function spawnHuviaNote(note) {
    const layer = getHuviaElement("huvia-notes");
    if (!layer) return;

    const laneIndex = GUITAR_CHORDS.findIndex(c => c.key === note.key);

    const div = document.createElement("div");
    div.className = "huvia-moving-chord";
    div.style.top = (10 + laneIndex * 13.3) + "%";
    div.style.left = "100%";
    div.innerHTML = `
        <span class="huvia-note-name">${note.chord}</span>
        <span class="huvia-note-key">${note.key}</span>
    `;

    layer.appendChild(div);
    note.el = div;
}

// ===============================
// JUDGING
// ===============================

function registerHuviaHit(note, perfect) {
    note.judged = true;
    if (note.el) note.el.classList.add("hit");

    guitarScore += perfect ? 100 : 60;
    guitarCombo++;
    guitarMaxCombo = Math.max(guitarMaxCombo, guitarCombo);

    updateHuviaScore();
    setHuviaFeedback(perfect ? "PERFECT! 🎸" : "GOOD!");
}

function registerHuviaMiss(note) {
    note.judged = true;
    if (note.el) note.el.classList.add("missed");

    guitarMiss++;
    guitarCombo = 0;

    updateHuviaScore();
    setHuviaFeedback("MISS!");
}

function handleHuviaKey(event) {
    if (huviaState !== "playing" || !guitarAudio) return;
    if (event.repeat) return;

    const now = guitarAudio.currentTime;

    // Бичих горим: Space / Enter / 1-7 дарах бүрт дараагийн chord-ын эхлэх цагийг хадгална
    if (huviaRecording) {
        if (!(event.key === " " || event.key === "Enter" || /^[1-7]$/.test(event.key))) return;

        event.preventDefault();

        const seq = HUVIA_SONG_CHORDS;
        if (huviaRecorded.length >= seq.length) return;

        huviaRecorded.push(Math.round(now * 100) / 100);

        const done = huviaRecorded.length;
        const next = seq[done];

        setHuviaLyricLine(huviaLyricLineOfChord(Math.min(done, seq.length - 1)));

        setHuviaFeedback(`● ${seq[done - 1]} ✓  (${done}/${seq.length})`);

        if (next) showHuviaChord(next, `Дараагийн: ${next}`);
        else setHuviaText("huvia-chord-key", "Бүх chord бичигдлээ!");

        return;
    }

    if (!/^[1-7]$/.test(event.key)) return;

    // Хамгийн ойрын, дарагдаагүй note
    const target = huviaActiveNotes.find(
        n => !n.judged && Math.abs(n.time - now) <= HUVIA_HIT_WINDOW
    );

    if (!target) return;

    if (event.key === target.key) {
        registerHuviaHit(target, Math.abs(target.time - now) <= HUVIA_PERFECT_WINDOW);
    } else {
        registerHuviaMiss(target);
    }
}

function updateHuviaScore() {
    setHuviaText("huvia-score", guitarScore);
    setHuviaText("huvia-combo", guitarCombo);
    setHuviaText("huvia-miss", guitarMiss);
}

// ===============================
// END GAME
// ===============================

function finishHuviaRun() {
    if (huviaState === "ended") return;

    huviaState = "ended";
    huviaRunId++;

    cancelAnimationFrame(huviaRaf);
    showHuviaLyrics(false);

    if (guitarAudio) guitarAudio.onended = null;

    // Дуу дуусахад дарагдаагүй үлдсэн note-ууд MISS
    for (const note of huviaChart) {
        if (!note.judged) {
            note.judged = true;
            guitarMiss++;
        }
    }

    const game = getHuviaElement("huvia-guitar-game");
    if (!game) return;

    let body;
    let buttons = HUVIA_RESTART_BUTTON;

    if (huviaRecording) {
        const json = JSON.stringify(huviaRecorded);
        const total = HUVIA_SONG_CHORDS.length;

        body = `
            <h2>⏺ Бичлэг дууслаа!</h2>
            <p>${huviaRecorded.length} / ${total} chord бичигдлээ.</p>
            <p>Доорх жагсаалтыг huvia.js доторх <b>HUVIA_CHORD_TIMES</b>-д хуулж тавь:</p>
            <textarea class="huvia-record-output" readonly rows="4">${json}</textarea>
        `;
        console.log("HUVIA_CHORD_TIMES =", json);
    } else if (guitarScore >= HUVIA_PASS_SCORE) {
        body = `
            <h2>🎉 Баяр хүргэе!</h2>
            <p>Score: ${guitarScore}</p>
            <p>Max combo: ${guitarMaxCombo}</p>
            <p>Miss: ${guitarMiss}</p>
            <h3>Чи тэнцлээ! Гайхалтай тоглолоо ❤️</h3>
        `;
        buttons = "";
        huviaVictoryTimer = setTimeout(startHuviaVictory, 900);
    } else {
        body = `
            <h2>🎸 Тоглоом дууслаа!</h2>
            <p>Score: ${guitarScore} / ${HUVIA_PASS_SCORE}</p>
            <p>Max combo: ${guitarMaxCombo}</p>
            <p>Miss: ${guitarMiss}</p>
            <h3>Дараагийн хэсэгт орохын тулд ${HUVIA_PASS_SCORE} оноо авах хэрэгтэй. Дахин оролдоод үз!</h3>
        `;
    }

    game.innerHTML = `
        <div class="huvia-game-result">
            ${body}
            ${buttons}
        </div>
    `;
}

// ===============================
// LYRICS WINDOW (4 мөр тутамд)
// ===============================

function createHuviaLyricsWindow() {
    if (getHuviaElement("huvia-lyrics-window")) return;

    const screen = getHuviaElement("huvia-story-screen");
    if (!screen) return;

    const win = document.createElement("div");
    win.id = "huvia-lyrics-window";
    win.className = "huvia-lyrics-window hidden";
    win.innerHTML = `
        <div class="huvia-xp-titlebar huvia-lyrics-titlebar" id="huvia-lyrics-titlebar">
            <span>📝 LYRICS.TXT — Дурлал чи юу хүснэ вэ</span>
            <div class="huvia-xp-window-buttons"><span id="huvia-lyrics-close">×</span></div>
        </div>
        <div class="huvia-lyrics-body" id="huvia-lyrics-body"></div>
        <div class="huvia-lyrics-page" id="huvia-lyrics-page"></div>
    `;

    screen.appendChild(win);

    // Цонхыг гарчиг дээрээс нь чирж болно
    const bar = getHuviaElement("huvia-lyrics-titlebar");
    let drag = null;

    bar.addEventListener("pointerdown", event => {
        if (event.target.id === "huvia-lyrics-close") return;

        const rect = win.getBoundingClientRect();
        const parent = screen.getBoundingClientRect();

        drag = { dx: event.clientX - rect.left, dy: event.clientY - rect.top, parent };

        win.style.transform = "none";
        win.style.left = (rect.left - parent.left) + "px";
        win.style.top = (rect.top - parent.top) + "px";

        if (bar.setPointerCapture) bar.setPointerCapture(event.pointerId);
    });

    bar.addEventListener("pointermove", event => {
        if (!drag) return;
        win.style.left = (event.clientX - drag.parent.left - drag.dx) + "px";
        win.style.top = (event.clientY - drag.parent.top - drag.dy) + "px";
    });

    bar.addEventListener("pointerup", () => { drag = null; });

    getHuviaElement("huvia-lyrics-close").addEventListener("click", () => {
        win.classList.add("hidden");
    });
}

function showHuviaLyrics(visible) {
    const win = getHuviaElement("huvia-lyrics-window");
    if (!win) return;

    if (visible) {
        huviaLyricPage = -1;
        huviaLyricCurrent = -1;
    }

    win.classList.toggle("hidden", !visible);
}

function renderHuviaLyricsPage(page) {
    const body = getHuviaElement("huvia-lyrics-body");
    if (!body) return;

    const start = page * HUVIA_LYRICS_PER_PAGE;
    const total = Math.ceil(HUVIA_LYRICS.length / HUVIA_LYRICS_PER_PAGE);

    body.innerHTML = HUVIA_LYRICS
        .slice(start, start + HUVIA_LYRICS_PER_PAGE)
        .map((line, i) => `
            <div class="huvia-lyric-line" data-line="${start + i}">
                <span class="huvia-lyric-chords">${line.chords.join(" ")}</span>
                <span class="huvia-lyric-text">${line.text}</span>
            </div>
        `).join("");

    setHuviaText("huvia-lyrics-page", `${page + 1} / ${total}`);

    huviaLyricPage = page;
    huviaLyricCurrent = -2; // дахин тодруулахын тулд
}

// line = одоо дуулж буй мөрийн дугаар (-1 бол хараахан эхлээгүй)
function setHuviaLyricLine(line) {
    const body = getHuviaElement("huvia-lyrics-body");
    if (!body) return;

    const page = line < 0 ? 0 : Math.floor(line / HUVIA_LYRICS_PER_PAGE);

    if (page !== huviaLyricPage) renderHuviaLyricsPage(page);

    if (line === huviaLyricCurrent) return;
    huviaLyricCurrent = line;

    body.querySelectorAll(".huvia-lyric-line").forEach(el => {
        const n = Number(el.dataset.line);
        el.classList.toggle("current", n === line);
        el.classList.toggle("past", n < line);
    });
}

function updateHuviaLyrics(now) {
    let line = -1;

    while (line + 1 < huviaLineTimes.length && huviaLineTimes[line + 1] <= now) {
        line++;
    }

    setHuviaLyricLine(line);
}

// Chord-ын дугаараар нь аль мөрөнд орохыг олох (бичих горимд хэрэгтэй)
function huviaLyricLineOfChord(chordIndex) {
    for (let i = HUVIA_LYRICS.length - 1; i >= 0; i--) {
        if (HUVIA_LYRICS[i].start <= chordIndex) return i;
    }
    return 0;
}

// ===============================
// VICTORY: САЛЮТ + GIF -> ДАРААГИЙН ДҮР
// ===============================

function stopHuviaFireworks() {
    if (huviaFireworkRaf !== null) {
        cancelAnimationFrame(huviaFireworkRaf);
        huviaFireworkRaf = null;
    }
    if (huviaFireworkTimer !== null) {
        clearInterval(huviaFireworkTimer);
        huviaFireworkTimer = null;
    }
    if (huviaFireworkResize !== null) {
        window.removeEventListener("resize", huviaFireworkResize);
        huviaFireworkResize = null;
    }
}

function startHuviaFireworks(canvas) {
    stopHuviaFireworks();

    const ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;

    const palette = ["#ff5c8a", "#ffd166", "#06d6a0", "#4ea8de", "#c77dff", "#ff9f1c", "#a8e6cf", "#ffffff"];
    const particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    huviaFireworkResize = resize;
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

    huviaFireworkTimer = setInterval(() => {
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

        huviaFireworkRaf = requestAnimationFrame(frame);
    }

    huviaFireworkRaf = requestAnimationFrame(frame);
}

// GIF олдохгүй бол ашиглах нөөц pixel art дүр (misheel.js-тэй ижил)
function createHuviaFallbackCharacter() {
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

function loadHuviaVictoryGif(img) {
    // Дуу олдсон замаас эхлэн шалгана
    const bases = [
        ...HUVIA_BASES.slice(huviaBaseIndex),
        ...HUVIA_BASES.slice(0, huviaBaseIndex)
    ];

    const candidates = [];

    for (const base of bases) {
        for (const name of HUVIA_VICTORY_GIF_NAMES) {
            candidates.push(base + encodeURIComponent(name));
        }
    }

    candidates.push(createHuviaFallbackCharacter());

    let i = 0;

    img.onerror = () => {
        i++;
        if (i < candidates.length) img.src = candidates[i];
        else img.onerror = null;
    };

    img.src = candidates[0];
}

function startHuviaVictory() {
    clearTimeout(huviaVictoryTimer);

    showHuviaLyrics(false);

    const overlay = document.createElement("div");
    overlay.id = "huvia-victory-overlay";
    overlay.className = "huvia-victory-overlay";

    const nextName = String(NEXT_CHARACTER.name || "").toUpperCase();
    const status = nextName
        ? `LEVEL 2 — ${nextName}-ИЙН ӨРӨӨ РҮҮ ШИЛЖИЖ БАЙНА...`
        : "ДАРААГИЙН ХЭСЭГ РҮҮ ШИЛЖИЖ БАЙНА...";

    overlay.innerHTML = `
        <canvas class="huvia-fireworks-canvas"></canvas>
        <div class="huvia-victory-window">
            <div class="huvia-xp-titlebar">
                <span>VICTORY.EXE — GUITAR STAGE COMPLETE</span>
                <div class="huvia-xp-window-buttons"><span>★</span></div>
            </div>
            <div class="huvia-victory-body">
                <div class="huvia-victory-gif-frame">
                    <img alt="Баяр хүргэе GIF">
                </div>
                <div class="huvia-victory-title">БАЯР ХҮРГЭЕ! ТА ГИТАРЫН ҮЕИЙГ ДАВЛАА</div>
                <div class="huvia-victory-status">${status}</div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    loadHuviaVictoryGif(overlay.querySelector("img"));
    startHuviaFireworks(overlay.querySelector("canvas"));

    requestAnimationFrame(() => overlay.classList.add("show"));

    huviaVictoryTimer = setTimeout(moveToNextHuviaCharacter, 5600);
}

function moveToNextHuviaCharacter() {
    stopHuviaFireworks();

    try {
        localStorage.setItem("selectedDoctor", JSON.stringify(NEXT_CHARACTER));
        localStorage.setItem("resumeDoctorStory", "true");
    } catch (e) {
        // localStorage ашиглах боломжгүй үед алдаа гаргахгүй
    }

    window.dispatchEvent(new CustomEvent("huvia:complete", {
        detail: { score: guitarScore }
    }));

    if (HUVIA_NEXT_URL) window.location.href = HUVIA_NEXT_URL;
}

// ===============================
// INITIALIZE
// ===============================

document.addEventListener("DOMContentLoaded", initHuviaStory);
