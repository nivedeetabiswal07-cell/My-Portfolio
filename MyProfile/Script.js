// Animate skill bars on load
window.addEventListener("load", () => {
  document.querySelectorAll(".skill-fill").forEach(bar => {
    const width = bar.style.width;
    bar.style.width = "0";
    setTimeout(() => {
      bar.style.width = width;
    }, 300);
  });
});

// Cherry Blossom Animation
const canvas = document.getElementById("blossoms");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let petals = [];

for (let i = 0; i < 30; i++) {
  petals.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4 + 4,
    d: Math.random() * 1 + 1
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,182,193,0.8)";
  ctx.beginPath();
  petals.forEach(p => {
    ctx.moveTo(p.x, p.y);
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
  });
  ctx.fill();
  move();
}

function move() {
  petals.forEach(p => {
    p.y += p.d;
    p.x += Math.sin(p.y * 0.01);
    if (p.y > canvas.height) {
      p.y = 0;
      p.x = Math.random() * canvas.width;
    }
  });
}

setInterval(draw, 40);