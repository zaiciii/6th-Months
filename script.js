const chapters = [
  {
    tag: "01 · SIX MONTHS OF US",
    title: "Look how far we've come baby",
    subtitle: "and how lovely it feels mwhehe",
    emoji: "🎀",
    paragraphs: [
      "Six months already mahal. Sometimes baby I still catch myself smiling at the thought that I get to love you and be loved by you baby ko. What started as two people getting to know each other sa ome HSHHSSHS has become one of the sweetest parts of my life.",
      "We've made memories, learned little things about each other, and found our own ways of making ordinary days special. Six months may be one small chapter in our story bab but I hope it's only the beginning of so many more mwhehee",
      "I'm really really happy that it's you mahal."
    ]
  },
  {
    tag: "02 · MY FAVORITE KIND OF HAPPINESS",
    title: "You make the little things matter baby",
    subtitle: "my everyday favorite hehe",
    emoji: "🌷",
    paragraphs: [
      "It's the good morning messages, the stories about your day, and the conversations that somehow turn into hours (kailan ulit? HSHSHS). It's the way I can be doing something ordinary and still find myself thinking I wish I could tell her this.",
      "You don't have to plan something big or do anything extraordinary to make me happy mahal. Your presence, your time and the little ways you care already mean so much to me po.",
      "I hope I make your ordinary days feel a little sweeter too baby ko."
    ]
  },
  {
    tag: "03 · THINGS I ADORE ABOUT YOU",
    title: "A few of my favorite things mwehhe",
    subtitle: "tap each little note",
    emoji: "🧸",
    paragraphs: [
      "There are so many things I love about you babh and I could probably keep writing until this whole scrapbook runs out of pages HSJDHD. Here are just a few reminders mahal."
    ]
  },
  {
    tag: "04 · OUR LITTLE TREASURE HUNT",
    title: "Three hearts, three reminders",
    subtitle: "find them all baby",
    emoji: "♡",
    paragraphs: [
      "Me hide three little hearts for you baby mwhehe. Each one has a reminder waiting inside po. Tap them all baby ha and collect every message."
    ]
  },
  {
    tag: "05 · A PROMISE FROM ME",
    title: "Let's keep growing together baby ha",
    subtitle: "kahit not perfect, just real po",
    emoji: "💌",
    paragraphs: [
      "I know love isn't about getting everything right all the time baby, there will be busy days, misunderstandings, tired moments, and times when we need a little more patience with each other.",
      "When difficult days come, I want us to keep choosing to talk, listen and  understand each other baby. I want to celebrate your wins, comfort you when things gets heavy, and give you room to be fully yourself baby ko.",
      "I'll keep doing my part to make this relationship feel safe and happy baby."
    ]
  },
  {
    tag: "06 · CATCH MY HEARTS",
    title: "catch five hearts, baby!",
    subtitle: "a tiny game made with lots of love hehe",
    emoji: "💗",
    paragraphs: [
      "hearts incominggg baby! tap the little heart as it hops around the page. catch five and there's a sweet message waiting for you mahal hehe"
    ]
  },
  {
    tag: "07 · AND ALWAYS, YOU",
    title: "Happy 6th Monthsary Mahal!",
    subtitle: "six months down, so many more to go",
    emoji: "💗",
    paragraphs: [
      "Happy 6th monthsary mahal! Six months of us yaayy mwhehehe, and I still feel so lucky that I get to call you mine mwhehe Thank you for every laugh, every conversation, every little effort, and every memory we've made together baby, iloveyouu.",
      "Thank you for being part of my everyday life baby ko and for letting me be part of yours also mwehehe. I hope you know how much you mean to me baby I may not always find the perfect words, but I will always try to show you how loved and important you are to me baby.",
      "Heres to more late night talks, more hugs, more kulit moments, and more months of choosing each other baby. I can't wait to make more memories with you mahal.",
      "Iloveyouu so much baby, always remember that you're my favorite person, my best gift and the one I want beside me through all the chapters still waiting for us, ILOVEYOUUU MWAAAHH! ♡"
    ]
  }
];

const memories = [
  {
    icon: "🌸",
    title: "Your little updates",
    text: "Even the smallest details about your day mahal make me feel close to you. I love being the person you get to tell them to."
  },
  {
    icon: "☁️",
    title: "Our silly moments",
    text: "The random jokes, playful teasing, and conversations that go absolutely everywhere then esmeringhoy JEHSHJAJA I hope we never stop being this silly together baby."
  },
  {
    icon: "🩷",
    title: "The comfort you bring",
    text: "Somehow, talking to you makes a long day feel lighter. You're one of my favorite comforts, and I'm grateful for you mahal."
  }
];

const heartNotes = [
  "You are loved on your best days, your hardest days, and every ordinary day in between baby. You never have to earn that love. ♡",
  "I'm proud of you alwayd mahal. I hope you give yourself credit for how far you've come and how much you keep trying po. 🌷",
  "No matter how busy life gets, I hope we always make time for the little things that keep us close baby. I'm excited for every tomorrow with you mwehehe. 💗"
];

const acceptedDates = [
  "december 29 2026", "dec 29 2026", "12/29/2026", "12-29-2026",
  "12292026", "12/29", "12-29", "1229", "29 december 2026",
  "june 29 2026", "06/29/2026", "6/29/2026", "06-29-2026", "06292026"
];

const $ = id => document.getElementById(id);
const music = $("bgMusic");
let current = 0;
let unlockedThrough = 0;
let foundHearts = new Set();
let caughtHearts = 0;
let toastTimer;

function normalizeDate(value) {
  return value.trim().toLowerCase().replace(/,/g, "").replace(/\s+/g, " ");
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function sprinkle(amount = 12) {
  const symbols = ["♡", "✿", "♥", "✧"];
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${8 + Math.random() * 84}vw`;
    heart.style.top = `${48 + Math.random() * 38}vh`;
    heart.style.animationDelay = `${Math.random() * .3}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1900);
  }
}

function enterScrapbook() {
  $("gate").classList.remove("active");
  $("journey").classList.add("active");
  renderChapter();
  window.scrollTo({ top: 0, behavior: "smooth" });
  sprinkle(18);
}

$("unlockForm").addEventListener("submit", event => {
  event.preventDefault();
  const entered = normalizeDate($("dateInput").value);
  if (acceptedDates.includes(entered)) {
    $("gateMsg").textContent = "A little surprise is waiting for you mahal. ♡";
    $("dateInput").blur();
    setTimeout(enterScrapbook, 550);
  } else {
    const input = $("dateInput");
    input.classList.remove("shake");
    void input.offsetWidth;
    input.classList.add("shake");
    $("gateMsg").textContent = "Hmm, try our special date again baby. ♡";
  }
});

$("musicBtn").addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      $("musicBtn").setAttribute("aria-pressed", "true");
      $("musicLabel").textContent = "Now Playing";
    } catch {
      showToast("Add Sure Thing.mp3 beside index.html to play music.");
    }
  } else {
    music.pause();
    $("musicBtn").setAttribute("aria-pressed", "false");
    $("musicLabel").textContent = "Pause";
  }
});

music.addEventListener("ended", () => {
  $("musicBtn").setAttribute("aria-pressed", "false");
  $("musicLabel").textContent = "Play";
});

function renderTrack() {
  $("progressFill").style.width =
    `${(current / (chapters.length - 1)) * 100}%`;

  $("progressDots").innerHTML = chapters.map((chapter, i) => `
    <button
      class="track-dot ${i < current ? "done" : ""} ${i === current ? "current" : ""}"
      type="button"
      aria-label="Go to chapter ${i + 1}"
      aria-current="${i === current ? "step" : "false"}"
      ${i <= unlockedThrough ? `data-go="${i}"` : "disabled"}
    ></button>
  `).join("");

  $("progressDots").querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => goToChapter(Number(button.dataset.go)));
  });
}

function renderChapter() {
  const chapter = chapters[current];
  unlockedThrough = Math.max(unlockedThrough, current);

  $("chapterLabel").textContent = chapter.tag;
  $("pageNumber").textContent =
    `${String(current + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
  $("pageCounter").innerHTML =
    `${String(current + 1).padStart(2, "0")} <i>—</i> ${String(chapters.length).padStart(2, "0")}`;

  $("backBtn").disabled = current === 0;
  $("backBtn").style.visibility = current === 0 ? "hidden" : "visible";
  $("nextBtn").innerHTML = current === chapters.length - 1
    ? "<span>Read it again</span> ♡"
    : "<span>Next chapter</span> →";

  renderTrack();

  const paragraphs = chapter.paragraphs
    .map(paragraph => `<p>${paragraph}</p>`)
    .join("");

  let content = current === 6 ? `
    <section class="content-enter final-page">
      <div class="final-sparkle" aria-hidden="true">✧ ♡ ✧</div>
      <p class="overline">${chapter.tag}</p>
      <h3 class="final-title">Happy 6th Monthsary<br><em>Mahal!</em></h3>
      <p class="interaction-hint">${chapter.subtitle}</p>
      <div class="final-message">${paragraphs}</div>
      <p class="final-signoff">me always yours baby ♡</p>
      <div class="final-seal" aria-hidden="true">♡</div>
    </section>
  ` : `
    <section class="content-enter">
      <header class="chapter-heading">
        <div class="chapter-emoji" aria-hidden="true">${chapter.emoji}</div>
        <p class="overline">${chapter.tag}</p>
        <h3>${chapter.title}</h3>
        <p class="subtitle">${chapter.subtitle}</p>
      </header>
      <div class="chapter-copy">${paragraphs}</div>
  `;

  if (current === 2) {
    content += `
      <div class="memory-grid">
        ${memories.map((memory, i) => `
          <button class="memory-card" type="button" aria-pressed="false" data-memory="${i}">
            <span class="memory-inner">
              <span class="memory-face memory-front">
                <span class="memory-icon">${memory.icon}</span>
                <strong class="memory-title">${memory.title}</strong>
                <span class="memory-hint">tap to open ↗</span>
              </span>
              <span class="memory-face memory-back">
                <strong>${memory.title}</strong>
                <span>${memory.text}</span>
              </span>
            </span>
          </button>
        `).join("")}
      </div>
      <p class="interaction-hint">little things about you that I keep close ♡</p>
    `;
  }

  if (current === 3) {
    content += `
      <div class="heart-game">
        ${[0, 1, 2].map(i => `
          <button class="hidden-heart ${foundHearts.has(i) ? "found" : ""}" type="button"
            data-heart="${i}" aria-label="Find hidden heart ${i + 1}">
            ${foundHearts.has(i) ? "♥" : "♡"}
          </button>
        `).join("")}
      </div>
      <div class="game-status" id="gameStatus" aria-live="polite">
        ${foundHearts.size === 3 ? "yay you found every heart babyy ♡" : `${foundHearts.size} of 3 little hearts found`}
      </div>
    `;
  }

  if (current === 4) {
    content += `
      <div class="note-envelope">
        <p>baby i don't expect us to be perfect. I just hope we always feel safe enough to be honest with each otherpo ha even when something is difficult.</p>
        <p>I want to keep learning you baby, what makes you happy, what comforts you, what you're dreaming about, and how I can show up for you better.</p>
        <p>Thank you for growing with me baby. I'll keep choosing patience mahal and I hope we keep choosing each other. ♡</p>
      </div>
    `;
  }

  if (current === 5) {
    content += `
      <div class="catch-game" id="catchGame">
        <div class="catch-game-top">
          <span>♡ heart catcher ♡</span>
          <span class="catch-count" id="catchCount">${caughtHearts} / 5 caught</span>
        </div>
        <div class="catch-playground" id="catchPlayground">
          <span class="game-doodle doodle-one" aria-hidden="true">✿</span>
          <span class="game-doodle doodle-two" aria-hidden="true">✧</span>
          <button class="catch-heart" id="catchHeart" type="button" aria-label="Catch the floating heart" ${caughtHearts === 5 ? "hidden" : ""}>♡</button>
          <span class="playground-note" id="playgroundNote" ${caughtHearts === 5 ? "hidden" : ""}>tap the heart to catch it!</span>
        </div>
        <div class="game-status catch-status" id="catchStatus" aria-live="polite">${caughtHearts === 5 ? " yayy baby you did ittt!! all five hearts are yours mahal! ♡" : "ready baby? let's catch some love!"}</div>
        <div class="catch-reward" id="catchReward" ${caughtHearts === 5 ? "" : "hidden"}>
          <span class="reward-sticker">💌</span>
          <p>you caught all my hearts baby!</p>
          <p>if i could baby, i would send you a thousand more mwhehehe, thankyou for being my favorite person baby koo. iloveyouuuu sooo muchh MWAAAAHH! ♡</p>
        </div>
        <button class="catch-reset" id="catchReset" type="button">start over ♡</button>
      </div>
    `;
  }

  const container = $("slideContent");
  container.innerHTML = content;
  container.querySelectorAll("[data-memory]").forEach(button => {
    button.addEventListener("click", () => {
      const flipped = button.classList.toggle("flipped");
      button.setAttribute("aria-pressed", String(flipped));
      if (flipped) sprinkle(3);
    });
  });
  container.querySelectorAll("[data-heart]").forEach(button => {
    button.addEventListener("click", () => findHeart(Number(button.dataset.heart), button));
  });
  if (current === 5) setupCatchGame();
}

function findHeart(number, button) {
  if (foundHearts.has(number)) return;
  foundHearts.add(number);
  button.classList.add("found");
  button.textContent = "♥";
  button.disabled = true;
  const status = $("gameStatus");
  status.textContent = heartNotes[number];
  sprinkle(7);
  if (foundHearts.size === 3) {
    setTimeout(() => showToast("YAAYY You found all my little reminders baby iloveyouuu! ♡"), 350);
  }
}

function setupCatchGame() {
  const heart = $("catchHeart");
  const playground = $("catchPlayground");
  const count = $("catchCount");
  const status = $("catchStatus");
  const reward = $("catchReward");
  const note = $("playgroundNote");
  const reset = $("catchReset");

  function moveHeart() {
    const maxX = Math.max(8, playground.clientWidth - heart.offsetWidth - 16);
    const maxY = Math.max(8, playground.clientHeight - heart.offsetHeight - 16);
    heart.style.left = `${8 + Math.random() * maxX}px`;
    heart.style.top = `${8 + Math.random() * maxY}px`;
    heart.style.transform = `rotate(${Math.round(Math.random() * 30 - 15)}deg)`;
  }

  function resetGame() {
    caughtHearts = 0;
    count.textContent = "0 / 5 caught";
    status.textContent = "ready baby? let's catch some love!";
    reward.hidden = true;
    heart.hidden = false;
    note.hidden = false;
    moveHeart();
  }

  heart.addEventListener("click", () => {
    if (caughtHearts >= 5) return;
    caughtHearts += 1;
    count.textContent = `${caughtHearts} / 5 caught`;
    sprinkle(3);
    if (caughtHearts === 5) {
      heart.hidden = true;
      note.hidden = true;
      reward.hidden = false;
      status.textContent = "yayy baby you did ittt!! all five hearts are yours mahal! ♡";
      sprinkle(16);
    } else {
      status.textContent = ["yayyy, one more for you! ♡", "you're so good at this baby ah!", "almost there baby go go! 💗", "just one more babyy!!"][caughtHearts - 1];
      moveHeart();
    }
  });
  reset.addEventListener("click", resetGame);
  moveHeart();
}

function goToChapter(number) {
  if (number < 0 || number > unlockedThrough) return;
  current = number;
  renderChapter();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function turnPage(direction) {
  if (current === chapters.length - 1 && direction > 0) {
    current = 0;
    unlockedThrough = 0;
    foundHearts.clear();
    caughtHearts = 0;
    showToast("Back to the beginning of our little story. ♡");
  } else {
    current = Math.max(0, Math.min(chapters.length - 1, current + direction));
  }
  renderChapter();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (direction > 0) sprinkle(4);
}

$("backBtn").addEventListener("click", () => turnPage(-1));
$("nextBtn").addEventListener("click", () => turnPage(1));
$("homeMark").addEventListener("click", event => {
  event.preventDefault();
  goToChapter(0);
});

document.addEventListener("keydown", event => {
  if (!$("journey").classList.contains("active")) return;
  if (event.target.matches("input,button,a,textarea")) return;
  if (event.key === "ArrowRight") turnPage(1);
  if (event.key === "ArrowLeft") turnPage(-1);
});

let touchStartX = null;
$("journey").addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

$("journey").addEventListener("touchend", event => {
  if (touchStartX === null) return;
  const distance = event.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(distance) > 85 && !event.target.closest("button,a,input")) {
    turnPage(distance < 0 ? 1 : -1);
  }
}, { passive: true });

(function createSparkles() {
  const canvas = $("sparkles");
  const context = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, dots = [], animationFrame;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    dots = Array.from({ length: Math.min(65, Math.floor(width * height / 15000)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + .4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * .012 + .003
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    for (const dot of dots) {
      dot.phase += dot.speed;
      context.globalAlpha = .12 + .2 * Math.abs(Math.sin(dot.phase));
      context.fillStyle = "#d783a2";
      context.beginPath();
      context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
    if (!reducedMotion) animationFrame = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrame);
    resize();
    draw();
  });
  resize();
  draw();
})();
