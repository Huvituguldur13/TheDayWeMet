const DOWNLOADS_BASE = "../../image_folder/";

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
let finished = false;

function setRoomBackground(filename) {
    const bgEl = document.getElementById("misheelRoomBg");
    if (!bgEl || !filename) return;
    bgEl.src = DOWNLOADS_BASE + encodeURIComponent(filename);
}

function renderMisheelLine() {
    const line = MISHEEL_DIALOGUE[currentLineIndex];
    if (!line) return;
    if (line.bg) setRoomBackground(line.bg);
    document.getElementById("misheel-speaker").textContent = line.speaker;
    document.getElementById("misheel-text").textContent = line.text;
}

// Yaria duusahad Enhjin-ii tuuh ruu shiljine
function moveToEnhjinStory() {
    try {
        localStorage.setItem("selectedDoctor", JSON.stringify(NEXT_CHARACTER_ENHJIN));
        localStorage.setItem("resumeDoctorStory", "true");
    } catch (e) {}
    window.location.href = "../../index.html";
}

document.getElementById("misheel-dialogue-box").addEventListener("click", () => {
    if (finished) return;
    if (currentLineIndex < MISHEEL_DIALOGUE.length - 1) {
        currentLineIndex++;
        renderMisheelLine();
    } else {
        finished = true;
        document.getElementById("misheel-dialogue-box").classList.add("hidden");
        moveToEnhjinStory();
    }
});

window.addEventListener("load", () => {
    setRoomBackground("misheel_shiree.jpeg");
    renderMisheelLine();
});
