const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createFirework() {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 50; i++) {
        particles.push({
            x,
            y,
            dx: Math.random() * 6 - 3,
            dy: Math.random() * 6 - 3,
            life: 100
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        ctx.fillStyle = "white";
        ctx.fillRect(p.x, p.y, 2, 2);

        if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animateFireworks);
}

function startFireworks() {
    setInterval(createFirework, 600);
    animateFireworks();
}

/* ---- YES / NO GAME ---- */

let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");
let message = document.getElementById("message");
let greeting = document.getElementById("greeting");
let bgMusic = document.getElementById("bgMusic");

let noCount = 0;

noBtn.addEventListener("click", () => {
    noCount++;

    if (noCount === 1) {
        message.innerText = "SORRRY..MAAN JAO NAHHH";
    } else {
        let x = Math.random() * 200 - 100;
        let y = Math.random() * 200 - 100;
        noBtn.style.transform = `translate(${x}px, ${y}px)`;
    }
});

yesBtn.addEventListener("click", () => {
    message.style.display = "none";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    greeting.style.display = "block";
    bgMusic.play();
    startFireworks();
});
