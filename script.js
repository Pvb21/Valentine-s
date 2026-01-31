const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");
const celebrate = document.getElementById("celebrate");
const heartsContainer = document.querySelector(".hearts");
const loveSong = document.getElementById("loveSong");


let yesSize = 1;


/* NO button behavior */
noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("touchstart", moveNo);

noBtn.addEventListener("click", () => {
    
    yesSize += 0.4;
    yesBtn.style.transform = `scale(${yesSize})`;
    moveNo();
});

function moveNo() {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* YES button behavior */
yesBtn.addEventListener("click", () => {
    loveSong.volume = 0;
    loveSong.play();

    let vol = 0;
    const fade = setInterval(() => {
        if (vol < 0.6) {
            vol += 0.02;
            loveSong.volume = vol;
        } else {
            clearInterval(fade);
        }
    }, 100);

    card.style.display = "none";
    celebrate.style.display = "block";
    startHearts();
});

/* Heart animation */
function startHearts() {
    setInterval(() => {
        const heart = document.createElement("span");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 15 + "px";
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 300);
}
