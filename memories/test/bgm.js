/* Дэвсгэр хөгжим (BGM) — бүх хуудсанд ижил ажиллана.
   <script src="bgm.js" data-src="зам/файл.mp3"></script> гэж холбоно.
   Хуудас дээр өөр дуу/хөгжим (жишээ нь гитарын дуу) тоглох үед BGM өөрөө зогсч,
   дуусмагц үргэлжилнэ — тиймээс бусад кодыг ХЭЗЭЭ Ч засах шаардлагагүй. */
(function () {
    const tag = document.currentScript;
    const audio = new Audio(tag.dataset.src);
    audio.loop = true;
    audio.volume = 0.4;
    audio.preload = "auto";

    // ---- Өөр дуу тоглоход BGM-ийг зогсоох ----
    const others = new Set();
    const otherActive = () => [...others].some(el => !el.paused && !el.ended);
    let resumeTimer = null;

    // "Эхлүүлэх" дарснаас гитарын дуу дуустал BGM бүрэн чимээгүй байна
    let hold = false, holdFail = null;
    const blocked = () => hold || otherActive();

    document.addEventListener("click", e => {
        const b = e.target.closest && e.target.closest("#huvia-start-btn, #huvia-record-btn, #huvia-restart-btn");
        if (!b) return;
        hold = true;
        clearTimeout(resumeTimer);
        audio.pause();
        // Дуу ачаалагдаагүй/эхлээгүй бол 15 секундийн дараа хөгжмийг буцаана
        clearTimeout(holdFail);
        holdFail = setTimeout(() => {
            if (!otherActive()) { hold = false; scheduleResume(); }
        }, 15000);
    }, true);

    function scheduleResume() {
        clearTimeout(resumeTimer);
        // Богино завсарлагаанд (pause -> play) BGM гэнэт гарахаас сэргийлж хүлээнэ
        resumeTimer = setTimeout(() => {
            if (!blocked() && !audio.muted) audio.play().catch(() => {});
        }, 700);
    }

    function track(el) {
        if (el === audio || el.__bgmTracked) return;
        el.__bgmTracked = true;
        others.add(el);
        el.addEventListener("pause", scheduleResume);
        el.addEventListener("ended", () => { hold = false; clearTimeout(holdFail); scheduleResume(); });
    }

    const origPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
        if (this !== audio) {
            track(this);
            clearTimeout(resumeTimer);
            audio.pause();
            // Нэг дууг хоёр Audio объектоор зэрэг тоглуулбал хуучныг нь зогсооно (давхар дуугарахаас сэргийлнэ)
            for (const el of others) {
                if (el !== this && !el.paused && el.src && el.src === this.src) el.pause();
            }
        }
        return origPlay.apply(this, arguments);
    };

    // ---- Өмнөх хуудсанд хаана хүртэл тоглосныг үргэлжлүүлнэ ----
    try {
        const t = parseFloat(localStorage.getItem("bgmTime"));
        if (t > 0) audio.addEventListener("loadedmetadata", () => {
            if (t < audio.duration) audio.currentTime = t;
        }, { once: true });
    } catch (e) {}

    let muted = false;
    try { muted = localStorage.getItem("bgmMuted") === "1"; } catch (e) {}
    audio.muted = muted;

    // ---- 🔊 / 🔇 товч ----
    const btn = document.createElement("button");
    btn.type = "button";
    btn.title = "Хөгжим асаах/унтраах";
    btn.style.cssText = "position:fixed;top:10px;right:10px;z-index:99999;width:36px;height:30px;" +
        "font-size:16px;cursor:pointer;background:#c0c0c0;color:#000;" +
        "border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #404040;border-bottom:2px solid #404040;";
    const paint = () => { btn.textContent = audio.muted ? "🔇" : "🔊"; };
    paint();
    btn.addEventListener("click", e => {
        e.stopPropagation();
        audio.muted = !audio.muted;
        try { localStorage.setItem("bgmMuted", audio.muted ? "1" : "0"); } catch (err) {}
        paint();
        if (!audio.muted && !blocked()) audio.play().catch(() => {});
    });
    document.addEventListener("DOMContentLoaded", () => document.body.appendChild(btn));
    if (document.body) document.body.appendChild(btn);

    // ---- Browser автоматаар тоглуулахыг хориглодог тул эхний дарахад эхлүүлнэ ----
    function start() {
        if (blocked()) return;
        audio.play().then(() => {
            ["pointerdown", "keydown", "touchstart"].forEach(ev => window.removeEventListener(ev, start));
        }).catch(() => {});
    }
    audio.play().catch(() => {});
    ["pointerdown", "keydown", "touchstart"].forEach(ev => window.addEventListener(ev, start));

    // ---- Хуудас солигдоход үргэлжлүүлэхийн тулд байрлалыг хадгална ----
    const save = () => { try { localStorage.setItem("bgmTime", String(audio.currentTime)); } catch (e) {} };
    setInterval(save, 1000);
    window.addEventListener("pagehide", save);
})();
