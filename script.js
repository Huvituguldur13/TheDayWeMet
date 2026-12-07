/* ==========================================
1. SHORTCUT
========================================== */

const $ = id => document.getElementById(id);


/* ==========================================
2. IMAGE LOCATION
========================================== */

const BASE = "image_folder/";

function imagePath(filename) {
    return BASE + encodeURIComponent(filename);
}


/* ==========================================
3. CHARACTER LIST
========================================== */

const DOCTORS = [
    { name: "Misheel", img: "misheel.gif", roomImg: "misheel_shiree.jpeg" },
    { name: "Enhjin", img: "enhjin.gif", roomImg: "enhjin_shiree.jpeg" },
    { name: "Huvia", img: "huvia.gif", roomImg: "huvia_shiree.jpeg" },
    { name: "Hvslen", img: "hvslen.gif", roomImg: "hvslen_shiree.jpeg" },
    { name: "Zoloo", img: "zoloo.gif", roomImg: "zoloo_shiree.jpeg" },
    { name: "Tuuguu", img: "tuuguu.gif", roomImg: "tuuguu_shiree.jpeg" },
    { name: "Mungundul", img: "mungundul.gif", roomImg: "mungundul_shiree.jpeg" },
    { name: "Doogii", img: "doogii.gif", roomImg: "doogii_shiree.jpeg" },
    { name: "Muuluu", img: "muuluu.gif", roomImg: "muuluu_shiree.jpeg" }
];

let player = null;
let selectedCharacter = null;
let currentScene = 0;


/* ==========================================
4. SCREEN MANAGEMENT
========================================== */

const screens = [
    "boot-screen",
    "desktop-screen",
    "character-screen",
    "story-screen",
    "heart-keeper-screen"
];

function show(screenId) {
    screens.forEach(id => {
        const screen = $(id);

        if (screen) {
            screen.classList.add("hidden");
        }
    });

    const target = $(screenId);

    if (target) {
        target.classList.remove("hidden");
    }
}

// Heart Keeper script-д ашиглах боломжтой болгоно
window.show = show;


/* ==========================================
5. WINDOWS STARTUP
========================================== */

window.addEventListener("load", function () {
    let resumedFromSubPage = false;

    try {
        const shouldResume = localStorage.getItem("resumeDoctorStory") === "true";
        const savedDoctorRaw = localStorage.getItem("selectedDoctor");

        if (shouldResume && savedDoctorRaw) {
            const parsedDoctor = JSON.parse(savedDoctorRaw);
            const matchedDoctor = DOCTORS.find(d => d.name === parsedDoctor.name) || parsedDoctor;

            player = matchedDoctor;
            selectedCharacter = matchedDoctor;
            currentScene = 0;

            localStorage.removeItem("resumeDoctorStory");

            if (matchedDoctor.name === "Enhjin") {
                resumedFromSubPage = true;
                window.location.href = "memories/enhjin/enhjin.html";
                return;
            }

            if (matchedDoctor.name === "Misheel") {
                resumedFromSubPage = true;
                window.location.href = "memories/misheel/misheel.html";
                return;
            }

            resumedFromSubPage = true;
            show("story-screen");
            startStorySequence();
        }
    } catch (e) {
        // localStorage алдаа гарвал хэвийн startup руу орно
    }

    if (!resumedFromSubPage) {
        setTimeout(function () {
            show("desktop-screen");
        }, 4000);
    }

    updateClock();
    setInterval(updateClock, 1000);

    // Downloads хавтсаас зурагнуудыг ачаална
    document.querySelectorAll("[data-img]").forEach(img => {
        img.src = imagePath(img.dataset.img);
    });
});


/* ==========================================
6. WINDOWS CLOCK
========================================== */

function updateClock() {
    const clock = $("clock");

    if (!clock) return;

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    clock.textContent = hours + ":" + minutes;
}


/* ==========================================
7. OPEN THE DAY WE MET
========================================== */

const gameIcon = $("gameIcon");

if (gameIcon) {
    gameIcon.addEventListener("click", function () {
        show("character-screen");
    });

    gameIcon.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            show("character-screen");
        }
    });
}


/* ==========================================
8. CHARACTER SELECTION
========================================== */

const characterList = $("characterList");
const selectButton = $("characterSelectButton");

function createCharacters() {

    if (!characterList) return;

    characterList.innerHTML = "";

    selectedCharacter = null;

    if (selectButton) {
        selectButton.disabled = true;
    }

    DOCTORS.forEach(function (character) {

        // Дүр бүрт тусдаа карт үүсгэнэ
        const card = document.createElement("div");

        card.className = "character-option";

        // Зураг болон нэр
        const img = document.createElement("img");
        img.src = imagePath(character.img);
        img.alt = character.name;

        const name = document.createElement("span");
        name.textContent = character.name;

        card.appendChild(img);
        card.appendChild(name);

        // Дүр сонгох
        card.addEventListener("click", function () {

            // Өмнөх сонголтыг арилгах
            document.querySelectorAll(".character-option").forEach(item => {
                item.classList.remove("selected");
            });

            // Шинэ дүрийг сонгох
            card.classList.add("selected");

            selectedCharacter = character;

            if (selectButton) {
                selectButton.disabled = false;
            }
        });

        characterList.appendChild(card);
    });
}

createCharacters();


/* ==========================================
9. SELECT CHARACTER
========================================== */

if (selectButton) {

    selectButton.addEventListener("click", function () {

        if (!selectedCharacter) return;

        player = selectedCharacter;

        currentScene = 0;

        show("story-screen");

        startStorySequence();
    });
}


/* ==========================================
10. CHARACTER BACK BUTTON
========================================== */

const characterBackButton = $("characterBackButton");

if (characterBackButton) {
    characterBackButton.addEventListener("click", function () {

        selectedCharacter = null;

        if (selectButton) {
            selectButton.disabled = true;
        }

        show("desktop-screen");
    });
}


/* ==========================================
11. STORY SCENES
========================================== */

const storyScenes = [
    {
        background: "2r_bair.jpeg",
        caption: "2-р байр...",
        hideCaption: false,
        hideCharacter: false,
        pose: "lobby"
    },
    {
        background: "haalga.jpeg",
        caption: "",
        hideCaption: true,
        hideCharacter: false,
        pose: "doorway"
    },
    {
        background: "201.jpeg",
        caption: "",
        hideCaption: true,
        hideCharacter: false,
        pose: "knocking",
        action: "knock"
    },
    {
        background: "huu.jpg",
        caption: "өрөөнд орж ирлээ!",
        hideCaption: false,
        hideCharacter: true,
        pose: "room",
        action: "enter"
    }
];


/* ==========================================
12. START STORY SEQUENCE
========================================== */

function startStorySequence() {

    if (!player) return;

    currentScene = 0;

    const storyCharacter = $("storyCharacter");
    const knockText = $("knockText");
    const nextButton = $("storyNextButton");
    const dialogueBox = $("dialogue-box");
    const miniGameBox = $("mini-game-box");

    if (storyCharacter) {
        storyCharacter.src = imagePath(player.img);
        storyCharacter.className = "";
    }

    if (knockText) {
        knockText.classList.add("hidden");
    }

    if (nextButton) {
        nextButton.classList.add("hidden");
    }

    if (dialogueBox) {
        dialogueBox.classList.add("hidden");
    }

    if (miniGameBox) {
        miniGameBox.classList.add("hidden");
    }

    showStoryScene();
}


/* ==========================================
13. CHANGE STORY SCENE
========================================== */

function showStoryScene() {
    const scene = storyScenes[currentScene];
    if (!scene || !player) return;

    const background = $("sceneBackground");
    const character = $("storyCharacter");
    const caption = $("storyCaption");
    const knockText = $("knockText");
    const nextButton = $("storyNextButton");

    // Background
    if (background) {
        background.src = imagePath(scene.background);
    }

    // Caption
    if (caption) {
        if (scene.hideCaption) {
            caption.classList.add("hidden");
        } else {
            caption.classList.remove("hidden");
            caption.textContent = scene.action === "enter"
                ? player.name + " " + scene.caption
                : scene.caption;
        }
    }

    // Character байрлал ба хөдөлгөөн
    if (character) {
        if (scene.hideCharacter) {
            character.className = "hidden";
        } else {
            character.src = imagePath(player.img);
            character.className = scene.pose ? "pose-" + scene.pose : "";
        }
    }

    // Knock text
    if (knockText) {
        if (scene.action === "knock") {
            knockText.classList.remove("hidden");
            knockText.classList.remove("knock-multi-anim");
            void knockText.offsetWidth;
            knockText.classList.add("knock-multi-anim");
        } else {
            knockText.classList.add("hidden");
        }
    }

    // Next button
    if (nextButton) {
        nextButton.classList.remove("hidden");
        nextButton.textContent = currentScene === storyScenes.length - 1
            ? "Өрөөнд орох →"
            : "Дараах →";
    }
}


/* ==========================================
14. STORY NEXT BUTTON
========================================== */

const storyNextButton = $("storyNextButton");

if (storyNextButton) {

    storyNextButton.addEventListener("click", function () {

        if (!player) return;

        // Дараагийн scene рүү шилжих
        if (currentScene < storyScenes.length - 1) {

            currentScene++;

            showStoryScene();

            return;
        }

        // Misheel-ийн тусгай түүх (memories/misheel/misheel.html)
        if (player.name === "Misheel") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/misheel/misheel.html";

            return;
        }

        // Enhjin-ийн тусгай түүх (memories/enhjin/enhjin.html)
        if (player.name === "Enhjin") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/enhjin/enhjin.html";

            return;
        }
        if (player.name === "Huvia") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/huvia/huvia.html";

            return;
        }
        if (player.name === "Hvslen") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/hvslen/hvslen.html";

            return;
        }
        if (player.name === "Zoloo") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/zoloo/zoloo.html";

            return;
        }

        // Mungundul-ийн тоглоом
       if (player.name === "Mungundul") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/mungundul/mungundul.html";

            return;
        }
        if (player.name === "Tuuguu") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/tuuguu/tuuguu.html";

            return;
        }
        if (player.name === "Muuluu") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/muuluu/muuluu.html";

            return;
        }
        if (player.name === "Doogii") {

            localStorage.setItem("selectedDoctor", JSON.stringify(player));

            window.location.href = "memories/doogii/doogii.html";

            return;
        }

        const caption = $("storyCaption");

        if (caption) {
            caption.textContent =
                player.name + " - Бидний түүх үргэлжилнэ...";
        }

    });

}