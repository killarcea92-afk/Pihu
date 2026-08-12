const enterBtn = document.getElementById("enterBtn");
const story = document.getElementById("story");
const musicPlayer = document.getElementById("musicPlayer");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");
const equalizer = document.getElementById("equalizer");
const smileBtn = document.getElementById("smileBtn");
const secret = document.getElementById("secret");

const sections = ["quote", "photos", "message", "final"];

function createStars() {
  const container = document.getElementById("stars");
  for (let i = 0; i < 100; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.opacity = (0.25 + Math.random() * 0.75).toFixed(2);
    s.style.setProperty("--d", (2 + Math.random() * 5).toFixed(2) + "s");
    s.style.animationDelay = (-Math.random() * 5).toFixed(2) + "s";
    container.appendChild(s);
  }
}
createStars();

function revealSection(section) {
  section.classList.remove("hidden");
  setTimeout(() => {
    section.querySelectorAll(".reveal").forEach((el, i) => {
      setTimeout(() => el.classList.add("show"), i * 110);
    });
  }, 80);
}

function showNextSections() {
  sections.forEach((id, i) => {
    setTimeout(() => revealSection(document.getElementById(id)), 900 + i * 900);
  });
}

enterBtn.addEventListener("click", async () => {
  revealSection(story);
  musicPlayer.style.display = "flex";
  document.getElementById("story").scrollIntoView({ behavior: "smooth" });
  showNextSections();

  try {
    await music.play();
    musicBtn.textContent = "❚❚";
    equalizer.classList.add("playing");
    musicStatus.textContent = "Now playing ✦";
  } catch {
    musicStatus.textContent = "Tap ▶ to start your song";
  }
});

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "❚❚";
      equalizer.classList.add("playing");
      musicStatus.textContent = "Now playing ✦";
    } catch {
      musicStatus.textContent = "Could not play the audio";
    }
  } else {
    music.pause();
    musicBtn.textContent = "▶";
    equalizer.classList.remove("playing");
    musicStatus.textContent = "Paused";
  }
});

smileBtn.addEventListener("click", () => {
  secret.classList.add("visible");
  smileBtn.textContent = "There it is. 😌";
  for (let i = 0; i < 28; i++) {
    const spark = document.createElement("span");
    spark.textContent = ["✦", "✧", "•", "♡"][Math.floor(Math.random()*4)];
    spark.style.position = "fixed";
    spark.style.left = "50%";
    spark.style.top = "60%";
    spark.style.color = "#d9b66f";
    spark.style.fontSize = (10 + Math.random()*20) + "px";
    spark.style.pointerEvents = "none";
    spark.style.zIndex = 100;
    document.body.appendChild(spark);
    const x = (Math.random() - .5) * innerWidth;
    const y = (Math.random() - .7) * innerHeight;
    spark.animate([
      { transform: "translate(-50%, -50%) scale(.2)", opacity: 0 },
      { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 1 },
      { transform: `translate(${x*1.2}px, ${y*1.2}px) scale(.3)`, opacity: 0 }
    ], { duration: 1300 + Math.random()*700, easing: "cubic-bezier(.2,.8,.2,1)" });
    setTimeout(() => spark.remove(), 2200);
  }
});

// Make the music player appear only after entering.
// Browser audio autoplay is intentionally triggered by the user's button click.
