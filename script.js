/* ------------------------------
   SELECTORS
------------------------------ */
const btn = document.getElementById("surpriseBtn");
const msgBox = document.getElementById("messageBox");
const showMsgBtn = document.getElementById("showMsgBtn");
const loveMessage = document.getElementById("loveMessage");

const photoRight = document.getElementById("photoContainer");
const photoLeft = document.getElementById("photoContainerLeft");

const giftRow = document.getElementById("giftRow");
const giftIcons = document.querySelectorAll(".giftIcon");

const popups = document.querySelectorAll(".popupOverlay");
const closeBtns = document.querySelectorAll(".closePopup");

const bgMusic = document.getElementById("bgMusic"); // MUSIC


/* ------------------------------
   SURPRISE BUTTON
------------------------------ */
btn.addEventListener("click", () => {

    msgBox.classList.remove("hidden");
    btn.style.display = "none";

    // START MUSIC (loop)
    bgMusic.volume = 1;
    bgMusic.play().catch(err => console.log("Music play blocked:", err));

    photoRight.classList.remove("hidden");
    photoRight.style.animation = "dropPhoto 1.1s ease-out forwards";

    photoLeft.classList.remove("hidden");
    photoLeft.style.animation = "dropPhoto 1.1s ease-out forwards";

    startHearts();
});


/* ------------------------------
   SHOW MESSAGE
------------------------------ */
showMsgBtn.addEventListener("click", () => {
    showMsgBtn.style.display = "none";
    typeWriter(loveMessage);

    setTimeout(() => {
        giftRow.classList.remove("hidden");
    }, 2000);
});


/* ------------------------------
   TYPEWRITER + GLOW
------------------------------ */
function typeWriter(el) {
    const fullText = el.innerHTML.trim();
    el.innerHTML = "";
    el.classList.remove("hidden");
    el.classList.add("glowPulse");

    let i = 0;

    const interval = setInterval(() => {
        el.innerHTML = fullText.slice(0, i);
        i++;

        if (i > fullText.length) {
            clearInterval(interval);
            el.classList.remove("glowPulse");
            el.classList.add("glow");
        }
    }, 20);
}


/* ------------------------------
   HEARTS
------------------------------ */
function startHearts() {
    setInterval(createHeart, 200);
}

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}


/* ------------------------------
   OPEN POPUPS
------------------------------ */
giftIcons.forEach(icon => {
    icon.addEventListener("click", () => {
        const id = icon.getAttribute("data-popup");
        document.getElementById(id).classList.remove("hidden");
    });
});


/* ------------------------------
   CLOSE POPUPS
------------------------------ */
closeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.parentElement.parentElement.classList.add("hidden");
    });
});