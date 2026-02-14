// FLOATING HEARTS
const heartContainer = document.querySelector(".floating-hearts");

function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = Math.random() > 0.5 ? "🤍" : "🩵";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (6 + Math.random() * 6) + "s";
    heart.style.fontSize = (3 + Math.random() * 3) + "vw";
    heart.style.opacity = 0.8;
    heartContainer.appendChild(heart);
    setTimeout(() => { heart.remove(); }, (6 + Math.random() * 6) * 1000);
}
setInterval(() => { createHeart(); }, 300);

// INDEX.HTML: ENVELOPE CLICK + MUSIC
const flap = document.getElementById("flap");
const music = document.getElementById("bgMusic");

if(flap){
    flap.addEventListener("click", async () => {
        // Play music before navigation (mobile-friendly)
        try {
            await music.play();
        } catch {
            alert("Tap again to play music on mobile.");
        }

        flap.style.transform = "scale(1.1)";
        setTimeout(() => { flap.style.transform = "scale(1)"; }, 200);

        // Navigate after very short delay
        setTimeout(() => { window.location.href = "letter.html"; }, 300);
    });
}

// LETTER.HTML: REVEAL MESSAGE + CONTINUE
const revealBtn = document.getElementById("revealBtn");
if(revealBtn){
    revealBtn.addEventListener("click", () => {
        document.getElementById("message").style.display = "block";
    });
}
const continueBtn = document.getElementById("continueBtn");
if(continueBtn){
    continueBtn.addEventListener("click", () => {
        window.location.href = "gallery.html";
    });
}

// GALLERY.HTML: PHOTO NEXT
let currentPhoto = 1;
const nextBtn = document.getElementById("nextBtn");
if(nextBtn){
    nextBtn.addEventListener("click", () => {
        currentPhoto++;
        if(currentPhoto <= 4){
            const img = document.getElementById("photo");
            img.classList.remove("photo-visible");
            img.src = "pic" + currentPhoto + ".jpg";
            setTimeout(() => { img.classList.add("photo-visible"); }, 50);
        } else {
            nextBtn.style.display = "none";
            document.getElementById("finalMessage").style.display = "block";
        }
    });
}

// Initialize first gallery photo fade-in
window.addEventListener("load", () => {
    const img = document.getElementById("photo");
    if(img) setTimeout(() => img.classList.add("photo-visible"), 100);
});