
/* =========================
   DATA SOAL MATEMATIKA
========================= */

const levels = [
  {
    name: "Level 1",
    topic: "Eksponen",
    questions: [
      {
        q: "Berapakah hasil dari 2³?",
        a: ["6", "8", "9", "12"],
        correct: 1
      },
      {
        q: "Hasil dari 3² × 3 adalah ...",
        a: ["9", "18", "27", "36"],
        correct: 2
      }
    ]
  },

  {
    name: "Level 2",
    topic: "Bentuk Akar",
    questions: [
      {
        q: "Berapakah hasil dari √64?",
        a: ["6", "7", "8", "9"],
        correct: 2
      },
      {
        q: "Bentuk sederhana dari √50 adalah ...",
        a: ["5√2", "2√5", "10√2", "25√2"],
        correct: 0
      }
    ]
  },

  {
    name: "Level 3",
    topic: "Logaritma",
    questions: [
      {
        q: "Nilai dari log₂ 8 adalah ...",
        a: ["2", "3", "4", "8"],
        correct: 1
      },
      {
        q: "Nilai dari log₁₀ 100 adalah ...",
        a: ["1", "2", "10", "100"],
        correct: 1
      }
    ]
  },

  {
    name: "Level 4",
    topic: "Persamaan Kuadrat",
    questions: [
      {
        q: "Akar-akar dari x² - 5x + 6 = 0 adalah ...",
        a: ["1 dan 6", "2 dan 3", "3 dan 4", "1 dan 5"],
        correct: 1
      },
      {
        q: "Berapakah nilai x dari x² = 25?",
        a: ["5 saja", "-5 saja", "5 dan -5", "25"],
        correct: 2
      }
    ]
  }
];

/* =========================
   VARIABEL GAME
========================= */

let currentLevel = 0;
let currentQuestion = 0;
let unlockedLevel = 0;
let answered = false;

/* =========================
   PINDAH HALAMAN
========================= */

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =========================
   MULAI GAME
========================= */

function startGame() {
  showScreen("levels");
  renderLevels();
}

/* =========================
   TAMPILKAN LEVEL
========================= */

function renderLevels() {
  const grid = document.getElementById("levelGrid");

  grid.innerHTML = "";

  levels.forEach((level, index) => {
    const button = document.createElement("button");

    button.className = "level-card";

    const locked = index > unlockedLevel;
    const completed = index < unlockedLevel;

    button.disabled = locked;

    let symbol = "⭐";

    if (locked) {
      symbol = "🔒";
    } else if (completed) {
      symbol = "🏆";
    }

    button.innerHTML = `
      <span>${symbol}</span>
      ${level.name}
      <br>
      <small>${locked ? "Belum terbuka" : level.topic}</small>
    `;

    if (!locked) {
      button.addEventListener("click", () => {
        startLevel(index);
      });
    }

    grid.appendChild(button);
  });
}

/* =========================
   MULAI LEVEL
========================= */

function startLevel(index) {
  currentLevel = index;
  currentQuestion = 0;

  showScreen("quiz");
  loadQuestion();
}

/* =========================
   TAMPILKAN SOAL
========================= */

function loadQuestion() {
  answered = false;

  const level = levels[currentLevel];
  const question = level.questions[currentQuestion];

  document.getElementById("levelName").textContent =
    level.name.toUpperCase();

  document.getElementById("topicName").textContent =
    level.topic;

  document.getElementById("questionNumber").textContent =
    `QUESTION ${currentQuestion + 1} / ${level.questions.length}`;

  document.getElementById("questionText").textContent =
    question.q;

  const progress =
    ((currentQuestion + 1) / level.questions.length) * 100;

  document.getElementById("progressBar").style.width =
    progress + "%";

  document.getElementById("feedback").textContent = "";

  document.getElementById("nextQuestion").classList.add("hidden");

  const answerArea = document.getElementById("answers");

  answerArea.innerHTML = "";

  question.a.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-btn";
    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index, button);
    });

    answerArea.appendChild(button);
  });
}

/* =========================
   PERIKSA JAWABAN
========================= */

function checkAnswer(index, selectedButton) {
  if (answered) return;

  const question =
    levels[currentLevel].questions[currentQuestion];

  const buttons =
    document.querySelectorAll(".answer-btn");

  if (index === question.correct) {

    answered = true;

    selectedButton.classList.add("correct");

    buttons.forEach(button => {
      button.disabled = true;
    });

    document.getElementById("feedback").textContent =
      "✨ Jawaban benar! Hebat sekali! ദ്ദി(ᵔᗜᵔ)";

    const nextButton =
      document.getElementById("nextQuestion");

    nextButton.textContent =
      currentQuestion === 1
        ? "SELESAIKAN LEVEL 🏆"
        : "SOAL BERIKUTNYA →";

    nextButton.classList.remove("hidden");

  } else {

    selectedButton.classList.add("wrong");
    selectedButton.disabled = true;

    document.getElementById("feedback").textContent =
      "Belum tepat! Coba pilihan yang lain ya （꩜ ᯅ ꩜;）⁭ ⁭";
  }
}

/* =========================
   SOAL BERIKUTNYA
========================= */

function nextQuestion() {
  if (!answered) return;

  const totalQuestions =
    levels[currentLevel].questions.length;

  if (currentQuestion < totalQuestions - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    completeLevel();
  }
}

/* =========================
   LEVEL SELESAI
========================= */

function completeLevel() {

  unlockedLevel = Math.max(
    unlockedLevel,
    currentLevel + 1
  );

  const message =
    document.getElementById("clearMessage");

  if (currentLevel === levels.length - 1) {
    message.textContent =
      "LUAR BIASA! Kamu berhasil menyelesaikan semua tantangan matematika!";
  } else {
    message.textContent =
      `Keren! Kamu berhasil menyelesaikan ${levels[currentLevel].name}. Siap untuk tantangan selanjutnya?`;
  }

  showScreen("levelClear");

  confetti();

  playMusic();
}

/* =========================
   LANJUTKAN GAME
========================= */

function continueGame() {

  if (currentLevel === levels.length - 1) {

    showScreen("birthday");

  } else {

    showScreen("levels");

    renderLevels();
  }
}

/* =========================
   UCAPAN ULANG TAHUN
========================= */

function openBirthday() {

  const message =
    document.getElementById("birthdayMessage");

  const button =
    document.getElementById("finalButton");

  message.classList.remove("hidden");

  button.classList.remove("hidden");

  confetti();

  message.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

/* =========================
   FINAL LEVEL UP
========================= */

function showFinal() {

  showScreen("final");

  confetti();
}

/* =========================
   MUSIK
========================= */

function playMusic() {

  const music =
    document.getElementById("bgMusic");

  music.volume = 0.5;

  music.play().catch(() => {
    console.log(
      "Musik belum bisa diputar otomatis. Coba tekan play setelah berinteraksi dengan halaman."
    );
  });
}

/* =========================
   EFEK CONFETTI
========================= */

function confetti() {

  const colors = [
    "#9ed8ff",
    "#c9b8ff",
    "#ffffff",
    "#f8c9df",
    "#a9e6dc"
  ];

  for (let i = 0; i < 65; i++) {

    const piece =
      document.createElement("div");

    piece.className = "confetti";

    piece.style.left =
      Math.random() * 100 + "vw";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay =
      Math.random() * 1.5 + "s";

    piece.style.borderRadius =
      Math.random() > 0.5 ? "50%" : "2px";

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4500);
  }
}

/* =========================
   MAIN LAGI
========================= */

function restartGame() {

  currentLevel = 0;
  currentQuestion = 0;
  unlockedLevel = 0;
  answered = false;

  showScreen("welcome");

  renderLevels();
}