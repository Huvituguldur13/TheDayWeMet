/* =========================================================
   DOOGII STORY — яриа -> залуу сонгох -> болзоо -> зөвлөгөө -> төрсөн өдрийн торт (төгсгөл)
   ========================================================= */
const DOWNLOADS_BASE = "../../image_folder/";

const DOOGII_DIALOGUE = [
    // bg = image_folder доторх зургийн нэр
    { speaker: "Doogii", text: "Ёооо, бүр ядарчхлаа.", bg: "doogii_shiree.jpeg" },
    { speaker: "Odnoo", text: "Хха за яасан?", bg: "huu.jpg" },
    { speaker: "Doogii", text: "Би өнөөдөр ахиад шинэ болзоонд явахаар болсон. Хөөрхөн байна уу би? Хха.", bg: "doogii_shiree.jpeg" },
    { speaker: "Odnoo", text: "Хаха за хөөрхөн байнөө. Гэхдээ чи ер яадгийн амьдрал ч сонирхолтой юм аа.", bg: "huu.jpg" },
    { speaker: "Doogii", text: "За байнашдээ. Би уйдаад байна, үерхмээр байна. Гэхдээ яг хэнийг сонгохоо мэдэхгүй байна аа.", bg: "doogii_shiree.jpeg" },
    { speaker: "Doogii", text: "Нэгдүгээрт, намайг дандаа гоё хоолонд оруулдаг, сагс тоглодог, мөнгөтэй, их халамжтай залуу байна. Бүх болзоогоо даана, даарахаар хүрмээ өгнө. Гэхдээ яг миний type биш.", bg: "doogii_shiree.jpeg" },
    { speaker: "Odnoo", text: "Хаха чи залуу сонгох гээд байна уу, эсвэл үнэгүй хоолны эрх авах гээд байна уу?", bg: "huu.jpg" },
    { speaker: "Doogii", text: "хха. Хоёрдугаарт, хөгжимчин, их мэдрэмжтэй залуу байна. Хааяа тоглолтод үнэгүй дагуулж явна, орой гэрт хүргэж өгнө. Гэхдээ бас ирээдүй нь жаахан бүрхэг.", bg: "doogii_shiree.jpeg" },
    { speaker: "Doogii", text: "Гуравдугаарт, надаас жаахан дүү, царайлаг, цэвэрхэн хувцасладаг, их сэтгэлтэй залуу байна. Өдөр болгон бичнэ, анхаарал халамж ихтэй. Гэхдээ заримдаа би өөрөө том эгч нь юм шиг санагддаг.", bg: "doogii_shiree.jpeg" },
    { speaker: "Doogii", text: "Би хэнийг нь сонгох вэ? Яг одоогийн нөхцөл байдалд надад туслаач эмч ээ?", bg: "doogii_shiree.jpeg" },
];

// Залуус: img = image_folder доторх царайны зураг (олдохгүй бол emoji гарна)
const GUYS = [
    { id: "sagschin", name: "Сагсчин", emoji: "🏀", img: "guy_sagschin.jpg",
      look: "Өндөр, спортлог, дандаа цэвэр куртиктай",
      traits: ["Халамжтай", "Мөнгөтэй", "Бүх болзоог даана"], con: "Яг миний type биш" },
    { id: "hogjimchin", name: "Хөгжимчин", emoji: "🎸", img: "guy_hogjimchin.jpg",
      look: "Урт үстэй, уран ааштай, хар хувцастай",
      traits: ["Мэдрэмжтэй", "Тоглолтод дагуулна", "Гэрт хүргэж өгнө"], con: "Ирээдүй нь бүрхэг" },
    { id: "duu", name: "Дүү", emoji: "🧑", img: "guy_duu.jpg",
      look: "Царайлаг, цэвэрхэн хувцасладаг, залуу",
      traits: ["Их сэтгэлтэй", "Өдөр болгон бичнэ", "Анхаарал халамж ихтэй"], con: "Би том эгч нь юм шиг санагддаг" },
];

// Сонголт бүрийн дараах яриа
const REACTIONS = {
    sagschin: [
        { speaker: "Doogii", text: "Сагсчин үү... Дулаахан, найдвартай нь үнэн ээ.", bg: "doogii_shiree.jpeg" },
        { speaker: "Odnoo", text: "Тэгэхээр чи үнэгүй хоолонд биш, халамжид дуртай юм байна даа.", bg: "huu.jpg" },
        { speaker: "Doogii", text: "Хха за, тэгвэл би түүнтэй болзоод ирье. Яаж болохыг харцгаая!", bg: "doogii_shiree.jpeg" },
    ],
    hogjimchin: [
        { speaker: "Doogii", text: "Хөгжимчин... Тоглолт дээр түүний нүд гялалзахыг хараад л боллоо.", bg: "doogii_shiree.jpeg" },
        { speaker: "Odnoo", text: "Ирээдүй нь бүрхэг гэсэн чинь хаачив?", bg: "huu.jpg" },
        { speaker: "Doogii", text: "Хха, бүрхэг ч гэсэн харин л сонин. Болзоод ирье, дараа нь юу болохыг хэлье!", bg: "doogii_shiree.jpeg" },
    ],
    duu: [
        { speaker: "Doogii", text: "Дүү... Өдөр болгон бичдэг нь ямар гоё юм бэ.", bg: "doogii_shiree.jpeg" },
        { speaker: "Odnoo", text: "Том эгч нь болохоор болов уу? Хаха.", bg: "huu.jpg" },
        { speaker: "Doogii", text: "Яв даа! Болзоод ирээд хэлье, хүлээж бай!", bg: "doogii_shiree.jpeg" },
    ],
};


/* ---------- БОЛЗООНЫ ЯРИА, ДҮР, ЗӨВЛӨГӨӨ ---------- */
const D = "doogii_shiree.jpeg", O = "huu.jpg";
const DATES = {
    sagschin: [
        { speaker: "Сагсчин", text: "Даарч байна уу? Хүрмээ өмс. Хоол захиалчихлаа, чиний дуртай нь.", bg: D },
        { speaker: "Doogii", text: "Баярлалаа... Чи үргэлж ийм халамжтай байдаг юм уу?", bg: D },
        { speaker: "Сагсчин", text: "Ажил, дасгал, сагс — миний амьдрал тэр. Төлбөрийг би төлнө, санаа зоволтгүй.", bg: D },
        { speaker: "Doogii", text: "Гэхдээ чи утсаа гурван удаа үзлээ шүү. Надад бага зэрэг завгүй юм шиг байна.", bg: D },
        { speaker: "Сагсчин", text: "Уучлаарай, багийн чат... Мэдрэмжээ ярих надад хэцүү, гэхдээ би үйлдлээрээ харуулдаг.", bg: D },
    ],
    hogjimchin: [
        { speaker: "Хөгжимчин", text: "Өнөөдөр шинэ дуу бичсэн юм. Чамд зориулаад нэг хэсгийг дуулъя уу?", bg: D },
        { speaker: "Doogii", text: "Хха, яг одоо ресторан дээр үү? Хүмүүс харчихна шүү.", bg: D },
        { speaker: "Хөгжимчин", text: "Харвал харг. Чамайг л сонсож байвал болно. Тоглолтын дараа гэрт чинь хүргэж өгнө.", bg: D },
        { speaker: "Doogii", text: "Чи ирэх жил хаана байхаа төлөвлөсөн үү?", bg: D },
        { speaker: "Хөгжимчин", text: "Төлөвлөгөө гэж... Мэдрэмжээ дагаж л явна. Гол нь одоо чамтай байна.", bg: D },
    ],
    duu: [
        { speaker: "Дүү", text: "Эгчээ, өглөөнөөс чамайг л бодсоор байлаа. Миний мессежийг харсан уу?", bg: D },
        { speaker: "Doogii", text: "Хха, харсан. Өдөрт хорин мессеж бичдэг юм байна шүү.", bg: D },
        { speaker: "Дүү", text: "Хэт их байна уу? Би цөөлье... Чи гоё харагдаж байна, хувцас чинь ч яг тохирсон.", bg: D },
        { speaker: "Doogii", text: "Баярлалаа. Гэхдээ яагаад хоолоо ч, замаа ч үргэлж би шийддэг юм бол?", bg: D },
        { speaker: "Дүү", text: "Чи илүү туршлагатай болохоор... Чамд итгэдэг юм.", bg: D },
    ],
};

// Харилцааны дүн: дүр (character), үзүүлэлтүүд, Doogii-н сэтгэл хангалуун байдал
const REVEAL = {
    sagschin: {
        character: "Найдвартай, өгөөмөр. Гэхдээ бүх зүйлийг мөнгө, үйлдлээр шийддэг; сэтгэлээ ярихдаа хэцүү, ажилдаа хэт өгөгдсөн.",
        stats: [["Халамж", 95], ["Сэтгэлийн холбоо", 50], ["Ирээдүй", 75], ["Doogii-н type", 40]],
        satisfaction: 62, verdict: "Аюулгүй, дулаахан. Гэхдээ сэтгэл бүрэн дүүрээгүй.",
    },
    hogjimchin: {
        character: "Мэдрэмжтэй, романтик, мөч бүрийг гоё болгоно. Гэхдээ амлалт, төлөвлөгөөнөөс зугтдаг; ирээдүйн тухай ярихад сэдвээ өөрчилдөг.",
        stats: [["Халамж", 70], ["Сэтгэлийн холбоо", 92], ["Ирээдүй", 30], ["Doogii-н type", 88]],
        satisfaction: 78, verdict: "Сэтгэл татна, гэхдээ тогтвортой байдал нь эргэлзээтэй.",
    },
    duu: {
        character: "Сэтгэлтэй, цэвэрхэн, хүндэтгэлтэй. Гэхдээ хараат болох хандлагатай, шийдвэр гаргахаас зайлсхийдэг учир Doogii дандаа удирдагч болчихдог.",
        stats: [["Халамж", 90], ["Сэтгэлийн холбоо", 68], ["Ирээдүй", 55], ["Doogii-н type", 45]],
        satisfaction: 50, verdict: "Үнэнч, хөөрхөн. Гэхдээ Doogii ээжийн үүрэгт орчихоод байна.",
    },
};

// Эмчийн зөвлөгөө (Odnoo = эмч)
const ADVICE = {
    sagschin: [
        { speaker: "Doogii", text: "Ингээд л болсон доо. Эмчээ, одоо надад юу гэж зөвлөх вэ?", bg: D },
        { speaker: "Odnoo", text: "Тэр чамд халамж өгдөг ч сэтгэлийг чинь сонсдоггүй. «Утсаа орхиод надтай ярь» гэж шууд хэл. Халамж, сэтгэл хоёр өөр зүйл шүү.", bg: O },
        { speaker: "Doogii", text: "Зөв ээ, түүнд боломж өгөөд үзье. Баярлалаа эмч ээ! Хөөх, энэ юу вэ?!", bg: D },
    ],
    hogjimchin: [
        { speaker: "Doogii", text: "Тоглолтонд дуртай ч ирээдүйнх нь талаар сэтгэл түгшиж байна. Эмчээ, юу гэх вэ?", bg: D },
        { speaker: "Odnoo", text: "Мэдрэмж чинь үнэн. Харин ирэх жилийн тухай нь чамтай шууд ярилц. Хариулт нь чиний шийдвэрийн суурь болно.", bg: O },
        { speaker: "Doogii", text: "Хха, зоригтой асууя. Баярлалаа эмч ээ! Хөөх, энэ юу вэ?!", bg: D },
    ],
    duu: [
        { speaker: "Doogii", text: "Дүүд сэтгэл байгаа ч би өөрөө эгч нь болчихоод байна. Эмчээ, яах вэ?", bg: D },
        { speaker: "Odnoo", text: "Ямар хоол идэхээс эхлээд түүнд сонголт өг. Тэр өөрөө шийдэж чаддаг болбол харилцаа тэгшхэн болно.", bg: O },
        { speaker: "Doogii", text: "Тийм юм аа, сонсоод үзье. Баярлалаа эмч ээ! Хөөх, энэ юу вэ?!", bg: D },
    ],
};

const $ = id => document.getElementById(id);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

let lines = DOOGII_DIALOGUE;
let phase = "intro";      // intro -> choice -> reaction -> date -> reveal -> advice -> end
let chosen = null;
let lineIdx = 0;
let puzzleStarted = false;
let fwRaf = null, fwTimer = null, fwResize = null;

/* ---------- ЯРИА ---------- */
function setRoomBackground(file) {
    const bg = $("doogiiRoomBg");
    if (!file) return;
    bg.style.visibility = "visible";
    bg.onerror = () => { bg.style.visibility = "hidden"; console.warn("Zurag oldsongui:", file); };
    bg.src = DOWNLOADS_BASE + encodeURIComponent(file);
}

function renderLine() {
    const line = lines[lineIdx];
    if (!line) return;
    setRoomBackground(line.bg);
    $("doogii-speaker").textContent = line.speaker;
    $("doogii-text").textContent = line.text;
    renderGuySprite(line);
}

// Залуугийн дүр: зураг олдохгүй бол emoji-оор гарна
function renderGuySprite(line) {
    let sp = $("doogii-guy-sprite");
    if (!sp) {
        sp = document.createElement("div");
        sp.id = "doogii-guy-sprite";
        sp.className = "doogii-guy-sprite hidden";
        sp.innerHTML = '<span class="sprite-emoji"></span><img alt="">';
        $("doogii-story-screen").insertBefore(sp, $("doogii-dialogue-box"));
    }
    const show = phase === "date" && chosen && line.speaker === chosen.name;
    if (show && sp.dataset.id !== chosen.id) {
        sp.dataset.id = chosen.id;
        const img = sp.querySelector("img"), em = sp.querySelector(".sprite-emoji");
        em.textContent = chosen.emoji; em.style.display = "block"; img.style.display = "none";
        img.onload = () => { em.style.display = "none"; img.style.display = "block"; };
        img.onerror = () => { img.style.display = "none"; em.style.display = "block"; };
        img.src = DOWNLOADS_BASE + encodeURIComponent(chosen.img);
    }
    sp.classList.toggle("hidden", !show);
}

$("doogii-dialogue-box").addEventListener("click", () => {
    if (puzzleStarted || phase === "choice" || phase === "reveal") return;
    if (lineIdx < lines.length - 1) {
        lineIdx++;
        renderLine();
    } else if (phase === "intro") {
        showChoice();
    } else if (phase === "reaction") {
        startScene("date", DATES[chosen.id]);
    } else if (phase === "date") {
        showReveal();
    } else {
        puzzleStarted = true;
        phase = "end";
        $("doogii-dialogue-box").classList.add("hidden");
        showBirthday();
    }
});

/* ---------- ЗАЛУУ СОНГОХ ---------- */
function showChoice() {
    phase = "choice";
    $("doogii-dialogue-box").classList.add("hidden");
    let wrap = $("doogii-choice-wrapper");
    if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "doogii-choice-wrapper";
        wrap.className = "doogii-puzzle-wrapper";
        wrap.innerHTML = `
        <div class="w98 choice-panel">
            <div class="w98-title"><span>ЭМЧИЙН ЗӨВЛӨГӨӨ — Хэнийг сонгох вэ?</span><span>♥</span></div>
            <div class="w98-body">
                <div class="choice-list" id="choice-list"></div>
                <div class="w98-status w98-inset">Царай, дүр төрх, зан чанарыг нь хараад Doogii-д зөвлөнө үү</div>
            </div>
        </div>`;
        $("doogii-story-screen").appendChild(wrap);
        const list = $("choice-list");
        GUYS.forEach(g => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "guy-card";
            card.innerHTML = `
                <div class="guy-face w98-inset"><span class="guy-emoji">${g.emoji}</span><img alt="${g.name}"></div>
                <div class="guy-name">${g.name}</div>
                <div class="guy-look">${g.look}</div>
                <ul>${g.traits.map(t => `<li>+ ${t}</li>`).join("")}<li class="con">− ${g.con}</li></ul>`;
            const img = card.querySelector("img");
            img.onload = () => { card.querySelector(".guy-emoji").style.display = "none"; img.style.display = "block"; };
            img.onerror = () => { img.style.display = "none"; };
            img.src = DOWNLOADS_BASE + encodeURIComponent(g.img);
            card.addEventListener("click", () => chooseGuy(g));
            list.appendChild(card);
        });
    }
    wrap.classList.remove("hidden");
}

function chooseGuy(g) {
    try { localStorage.setItem("doogiiChoice", g.id); } catch (e) {}
    chosen = g;
    $("doogii-choice-wrapper").classList.add("hidden");
    startScene("reaction", REACTIONS[g.id]);
}

function startScene(newPhase, arr) {
    phase = newPhase;
    lines = arr;
    lineIdx = 0;
    $("doogii-dialogue-box").classList.remove("hidden");
    renderLine();
}

/* ---------- ХАРИЛЦААНЫ ДҮН (дүр + сэтгэл хангалуун байдал) ---------- */
function showReveal() {
    phase = "reveal";
    $("doogii-dialogue-box").classList.add("hidden");
    $("doogii-guy-sprite").classList.add("hidden");
    const g = chosen, r = REVEAL[g.id];
    let wrap = $("doogii-reveal-wrapper");
    if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "doogii-reveal-wrapper";
        wrap.className = "doogii-puzzle-wrapper";
        $("doogii-story-screen").appendChild(wrap);
    }
    wrap.innerHTML = `
    <div class="w98 reveal-panel">
        <div class="w98-title"><span>ХАРИЛЦААНЫ ДҮН — ${g.name}</span><span>♥</span></div>
        <div class="w98-body">
            <div class="reveal-head">
                <div class="guy-face w98-inset"><span class="guy-emoji">${g.emoji}</span><img alt="${g.name}"></div>
                <p class="reveal-char"><b>Жинхэнэ дүр:</b> ${r.character}</p>
            </div>
            <div class="reveal-stats">${r.stats.map(([n, v]) => `
                <div class="stat-row"><span>${n}</span><div class="bar w98-inset"><i data-w="${v}"></i></div><b>${v}%</b></div>`).join("")}
            </div>
            <div class="stat-row sat"><span>Doogii-н сэтгэл хангалуун байдал</span><div class="bar w98-inset"><i class="sat-fill" data-w="${r.satisfaction}"></i></div><b>${r.satisfaction}%</b></div>
            <div class="w98-status w98-inset">${r.verdict}</div>
            <button type="button" id="reveal-next" class="w98-btn" style="margin-top:10px">Эмчийн зөвлөгөөг өгөх →</button>
        </div>
    </div>`;
    const img = wrap.querySelector("img");
    img.onload = () => { wrap.querySelector(".guy-emoji").style.display = "none"; img.style.display = "block"; };
    img.onerror = () => { img.style.display = "none"; };
    img.src = DOWNLOADS_BASE + encodeURIComponent(g.img);
    wrap.classList.remove("hidden");
    requestAnimationFrame(() => requestAnimationFrame(() =>
        wrap.querySelectorAll("i[data-w]").forEach(el => { el.style.width = el.dataset.w + "%"; })));
    $("reveal-next").addEventListener("click", () => {
        wrap.classList.add("hidden");
        try { localStorage.setItem("doogiiSatisfaction", String(r.satisfaction)); } catch (e) {}
        startScene("advice", ADVICE[g.id]);
    });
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

// Төрсөн өдрийн мэнд: зураг олдохгүй бол 🎂 emoji гарна (cake_img = image_folder доторх зураг)
const BIRTHDAY = {
    cake_img: "tort.png",
    title: "ТӨРСӨН ӨДРИЙН МЭНД, ОДНОО! 🎉",
    wish: "Шинэ нас чамд хайр, жаргал, зөв сонголтуудыг авчирах болтугай. Doogii-гоос ♥",
};

function loadCake(img, emoji) {
    emoji.style.display = "block";
    img.style.display = "none";
    img.onload = () => { emoji.style.display = "none"; img.style.display = "block"; };
    img.onerror = () => { img.style.display = "none"; emoji.style.display = "block"; };
    img.src = DOWNLOADS_BASE + encodeURIComponent(BIRTHDAY.cake_img);
}

function showBirthday() {
    let ov = $("victory-overlay");
    if (!ov) {
        ov = document.createElement("div");
        ov.id = "victory-overlay";
        ov.className = "victory-overlay";
        ov.innerHTML = `
            <canvas id="victory-canvas"></canvas>
            <div class="w98">
                <div class="w98-title"><span>BIRTHDAY.EXE — HAPPY BIRTHDAY</span><span>★</span></div>
                <div class="w98-body">
                    <div class="cake-wrap"><span class="cake-emoji">🎂</span><img id="cake-img" alt="Торт"><span class="cake-spark s1">✨</span><span class="cake-spark s2">✨</span><span class="cake-spark s3">🎈</span></div>
                    <div class="victory-title bday-title">${BIRTHDAY.title}</div>
                    <div class="w98-status w98-inset bday-wish">${BIRTHDAY.wish}</div>
                </div>
            </div>`;
        document.body.appendChild(ov);
    }
    loadCake($("cake-img"), ov.querySelector(".cake-emoji"));
    ov.classList.remove("hidden");
    startFireworks($("victory-canvas"));
    requestAnimationFrame(() => { ov.style.opacity = "1"; });
    // Өөр дүр рүү шилжихгүй — торт, салют дэлгэц дээр үлдэнэ
}

window.addEventListener("load", () => {
    setRoomBackground("doogii_shiree.jpeg");
    renderLine();
});
