/* Дэвсгэр хөгжим (BGM) — бүх хуудсанд ижил ажиллана.
   <script src="bgm.js" data-src="зам/файл.mp3"></script> гэж холбоно. */
(function () {
    const tag = document.currentScript;
    const audio = new Audio(tag.dataset.src);
    audio.loop = true;
    audio.volume = 0.4;
    audio.preload = "auto";

    // Өмнөх хуудсанд хаана хүртэл тоглосон байсныг үргэлжлүүлнэ
    try {
        const t = parseFloat(localStorage.getItem("bgmTime"));
        if (t > 0) audio.addEventListener("loadedmetadata", () => {
            if (t < audio.duration) audio.currentTime = t;
        }, { once: true });
    } catch (e) {}

    let muted = false;
    try { muted = localStorage.getItem("bgmMuted") === "1"; } catch (e) {}
    audio.muted = muted;

    // Товч: 🔊 / 🔇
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
        if (!audio.muted) audio.play().catch(() => {});
    });
    document.addEventListener("DOMContentLoaded", () => document.body.appendChild(btn));
    if (document.body) document.body.appendChild(btn);

    // Browser автоматаар тоглуулахыг хориглодог тул эхний дарахад эхлүүлнэ
    function start() {
        audio.play().then(() => {
            ["pointerdown", "keydown", "touchstart"].forEach(ev => window.removeEventListener(ev, start));
        }).catch(() => {});
    }
    audio.play().catch(() => {});
    ["pointerdown", "keydown", "touchstart"].forEach(ev => window.addEventListener(ev, start));

    // Хуудас солигдоход үргэлжлүүлэхийн тулд байрлалыг хадгална
    const save = () => { try { localStorage.setItem("bgmTime", String(audio.currentTime)); } catch (e) {} };
    setInterval(save, 1000);
    window.addEventListener("pagehide", save);
})();
