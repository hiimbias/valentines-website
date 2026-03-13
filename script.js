const content = {
  promises: [
    {
      label: "Soft truth",
      value: "You make life feel less rushed and more worth noticing.",
    },
    {
      label: "Favorite feeling",
      value: "The calm I get when your name appears on my screen.",
    },
    {
      label: "Future plan",
      value: "More ordinary days turned into stories we keep forever.",
    },
  ],
  letter: [
    "If love were only about grand gestures, it would be easy to miss the best parts. Mine usually hides in the smallest moments: the way I want to tell you everything first, the way your voice can settle a noisy day, the way you somehow make even silence feel full.",
    "You have this rare kind of gravity. Not the kind that pulls things down, but the kind that keeps what matters close. Around you, I remember to be softer, more honest, and a little more brave about the life I want to build.",
    "So this is my very simple promise: I will keep choosing the gentle things. The patient conversations. The ridiculous inside jokes. The effort. The tenderness. The version of us that keeps growing because we never stop showing up for each other.",
  ],
  moments: [
    {
      title: "You make room for joy",
      copy: "You turn plain afternoons into the kind of memories that replay at random and still feel warm.",
    },
    {
      title: "You feel like peace",
      copy: "Not boring peace. The kind that lets me breathe deeper and trust what is in front of me.",
    },
    {
      title: "You make love practical",
      copy: "In the best way. In kindness, consistency, and a hundred small decisions that matter.",
    },
  ],
};

const promiseGrid = document.getElementById("promiseGrid");
const letterBody = document.getElementById("letterBody");
const momentList = document.getElementById("momentList");
const replayButton = document.getElementById("replayButton");

function renderContent() {
  promiseGrid.innerHTML = content.promises
    .map(
      ({ label, value }) => `
        <article class="promise-item">
          <span class="promise-label">${label}</span>
          <p class="promise-value">${value}</p>
        </article>
      `
    )
    .join("");

  letterBody.innerHTML = content.letter.map((paragraph) => `<p>${paragraph}</p>`).join("");

  momentList.innerHTML = content.moments
    .map(
      ({ title, copy }, index) => `
        <article class="moment-item">
          <span class="moment-number">0${index + 1}</span>
          <h3>${title}</h3>
          <p class="moment-copy">${copy}</p>
        </article>
      `
    )
    .join("");
}

const canvas = document.getElementById("starfield");
const context = canvas.getContext("2d");
const stars = [];
let animationFrameId = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function createStars() {
  stars.length = 0;
  const count = Math.min(220, Math.floor(window.innerWidth * 0.22));

  for (let index = 0; index < count; index += 1) {
    stars.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.8 + 0.3,
      speed: Math.random() * 0.15 + 0.04,
      alpha: Math.random() * 0.7 + 0.1,
      pulse: Math.random() * Math.PI * 2,
    });
  }
}

function drawSky() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  const gradient = context.createLinearGradient(0, 0, 0, window.innerHeight);
  gradient.addColorStop(0, "rgba(14, 13, 24, 0.1)");
  gradient.addColorStop(1, "rgba(32, 15, 28, 0.28)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, window.innerWidth, window.innerHeight);

  stars.forEach((star) => {
    star.pulse += star.speed;
    const glow = 0.5 + Math.sin(star.pulse) * 0.35;

    context.beginPath();
    context.arc(star.x, star.y, star.radius + glow, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, 239, 228, ${star.alpha})`;
    context.shadowBlur = 18;
    context.shadowColor = "rgba(255, 181, 159, 0.55)";
    context.fill();
  });

  context.shadowBlur = 0;
  animationFrameId = window.requestAnimationFrame(drawSky);
}

function resetSky() {
  window.cancelAnimationFrame(animationFrameId);
  resizeCanvas();
  createStars();
  drawSky();
}

renderContent();
resetSky();

replayButton.addEventListener("click", resetSky);
window.addEventListener("resize", resetSky);
