(function () {
  const homeScreen = document.getElementById("home-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const resultsScreen = document.getElementById("results-screen");

  const categoryFilter = document.getElementById("category-filter");
  const gotoInput = document.getElementById("goto-input");

  const questionsCountPill = document.getElementById("questions-count-pill");
  const categoriesCountPill = document.getElementById("categories-count-pill");
  const savedCountPill = document.getElementById("saved-count-pill");

  const practiceBtn = document.getElementById("practice-btn");
  const examBtn = document.getElementById("exam-btn");
  const reviewBtn = document.getElementById("review-btn");
  const clearReviewBtn = document.getElementById("clear-review-btn");
  const gotoBtn = document.getElementById("goto-btn");

  const modeTitle = document.getElementById("mode-title");
  const counter = document.getElementById("counter");
  const timer = document.getElementById("timer");
  const progress = document.getElementById("progress");
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const feedbackEl = document.getElementById("feedback");
  const statusGrid = document.getElementById("status-grid");

  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  const scoreLine = document.getElementById("score-line");
  const correctLine = document.getElementById("correct-line");
  const incorrectLine = document.getElementById("incorrect-line");
  const restartBtn = document.getElementById("restart-btn");
  const resultsReviewBtn = document.getElementById("results-review-btn");

  const STORAGE_KEY = "study_app_incorrect_questions";

  const allQuestions = Array.isArray(window.quizData) ? window.quizData.slice() : [];
  let pool = [];
  let userAnswers = [];
  let currentIndex = 0;
  let mode = "practice";
  let score = 0;

  let countdown = 30 * 60;
  let timerId = null;

  function loadIncorrect() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveIncorrect(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function uniqueByQuestion(list) {
    const seen = new Set();
    return list.filter((q) => {
      if (!q || !q.question || seen.has(q.question)) return false;
      seen.add(q.question);
      return true;
    });
  }

  function getCategories() {
    const set = new Set();
    allQuestions.forEach((q) => {
      const cat = q.category || q.topic;
      if (cat) set.add(cat);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  function updatePills() {
    const categories = getCategories();
    questionsCountPill.textContent = "Preguntas: " + allQuestions.length;
    categoriesCountPill.textContent = "Categorias: " + categories.length;
    savedCountPill.textContent = "Incorrectas guardadas: " + loadIncorrect().length;
    reviewBtn.disabled = loadIncorrect().length === 0;
  }

  function populateCategories() {
    const categories = getCategories();
    categoryFilter.innerHTML = '<option value="">Todas</option>';
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categoryFilter.appendChild(opt);
    });
  }

  function shuffle(array) {
    const out = array.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function getBasePool() {
    const cat = categoryFilter.value;
    if (!cat) return allQuestions.slice();
    return allQuestions.filter((q) => (q.category || q.topic || "") === cat);
  }

  function showHome() {
    stopTimer();
    homeScreen.style.display = "block";
    quizScreen.style.display = "none";
    resultsScreen.style.display = "none";
    updatePills();
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      countdown -= 1;
      const mm = String(Math.floor(countdown / 60)).padStart(2, "0");
      const ss = String(countdown % 60).padStart(2, "0");
      timer.textContent = "Tiempo: " + mm + ":" + ss;
      if (countdown <= 0) {
        stopTimer();
        renderResults();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }

  function startQuiz(newMode, startAt) {
    mode = newMode;
    currentIndex = startAt || 0;
    score = 0;
    feedbackEl.textContent = "";
    feedbackEl.className = "feedback";

    if (mode === "review") {
      pool = loadIncorrect();
      if (pool.length === 0) {
        alert("No hay preguntas incorrectas guardadas.");
        showHome();
        return;
      }
      modeTitle.textContent = "Modo repaso";
      timer.textContent = "Sin tiempo";
    } else {
      const base = getBasePool();
      if (base.length === 0) {
        alert("No hay preguntas para la categoria seleccionada.");
        showHome();
        return;
      }
      if (mode === "exam") {
        pool = shuffle(base).slice(0, Math.min(20, base.length));
        countdown = 30 * 60;
        modeTitle.textContent = "Modo examen";
        startTimer();
      } else {
        pool = base;
        modeTitle.textContent = "Modo practica";
        timer.textContent = "Sin tiempo";
      }
    }

    userAnswers = new Array(pool.length).fill(null);

    if (currentIndex >= pool.length) currentIndex = 0;

    homeScreen.style.display = "none";
    resultsScreen.style.display = "none";
    quizScreen.style.display = "grid";

    renderQuestion();
  }

  function renderQuestion() {
    const q = pool[currentIndex];
    if (!q) {
      renderResults();
      return;
    }

    counter.textContent = "Pregunta " + (currentIndex + 1) + " de " + pool.length;
    const done = userAnswers.filter((a) => a !== null).length;
    progress.style.width = pool.length ? (done * 100) / pool.length + "%" : "0%";

    questionEl.textContent = (currentIndex + 1) + ". " + q.question;
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "";
    feedbackEl.className = "feedback";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.textContent = opt;
      btn.addEventListener("click", () => pickOption(opt));
      optionsEl.appendChild(btn);
    });

    const answered = userAnswers[currentIndex] !== null;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = !answered;

    if (answered) {
      paintAnswer();
    }

    renderStatusGrid();
  }

  function pickOption(opt) {
    if (userAnswers[currentIndex] !== null) return;
    userAnswers[currentIndex] = opt;
    nextBtn.disabled = false;
    paintAnswer();
    renderStatusGrid();
  }

  function paintAnswer() {
    const q = pool[currentIndex];
    const selected = userAnswers[currentIndex];
    const correct = q.answer;

    Array.from(optionsEl.children).forEach((btn) => {
      btn.disabled = true;
      if (btn.textContent === correct) btn.classList.add("correct");
      if (btn.textContent === selected && selected !== correct) btn.classList.add("incorrect");
    });

    if (selected === correct) {
      feedbackEl.textContent = "Correcto";
      feedbackEl.classList.add("ok");
    } else {
      feedbackEl.textContent = "Incorrecto. Correcta: " + correct;
      feedbackEl.classList.add("bad");
    }
  }

  function renderStatusGrid() {
    statusGrid.innerHTML = "";
    pool.forEach((q, idx) => {
      const box = document.createElement("div");
      box.className = "status-box";
      box.textContent = idx + 1;
      if (idx === currentIndex) box.classList.add("current");

      const answer = userAnswers[idx];
      if (answer !== null) {
        box.classList.add(answer === q.answer ? "good" : "bad");
      }

      box.addEventListener("click", () => {
        currentIndex = idx;
        renderQuestion();
      });

      statusGrid.appendChild(box);
    });
  }

  function nextQuestion() {
    const done = userAnswers.filter((a) => a !== null).length;
    if (done === pool.length && currentIndex === pool.length - 1) {
      renderResults();
      return;
    }

    if (currentIndex < pool.length - 1) {
      currentIndex += 1;
    } else {
      const firstOpen = userAnswers.findIndex((a) => a === null);
      if (firstOpen >= 0) currentIndex = firstOpen;
    }
    renderQuestion();
  }

  function prevQuestion() {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  }

  function renderResults() {
    stopTimer();

    const incorrectNow = [];
    let good = 0;

    userAnswers.forEach((ans, i) => {
      const q = pool[i];
      if (ans === q.answer) good += 1;
      else if (ans !== null) incorrectNow.push(q);
    });

    score = good;

    let saved = loadIncorrect();
    if (mode === "review") {
      // Si se acierta en repaso, se elimina del banco de pendientes.
      const wrongSet = new Set(incorrectNow.map((q) => q.question));
      saved = saved.filter((q) => wrongSet.has(q.question));
    } else {
      saved = uniqueByQuestion(saved.concat(incorrectNow));
    }
    saveIncorrect(saved);

    const percent = pool.length ? Math.round((good * 100) / pool.length) : 0;

    scoreLine.textContent = "Puntaje: " + percent + "%";
    correctLine.textContent = "Correctas: " + good;
    incorrectLine.textContent = "Incorrectas: " + (pool.length - good);

    homeScreen.style.display = "none";
    quizScreen.style.display = "none";
    resultsScreen.style.display = "block";

    resultsReviewBtn.disabled = loadIncorrect().length === 0;
    updatePills();
  }

  // API para Android (MainActivity)
  window.startQuiz = function (newMode, startAt) {
    if (!["practice", "exam", "review"].includes(newMode)) newMode = "practice";
    startQuiz(newMode, Number.isInteger(startAt) ? startAt : parseInt(startAt || "0", 10) || 0);
  };

  window.quickStart = window.startQuiz;

  practiceBtn.addEventListener("click", () => startQuiz("practice", 0));
  examBtn.addEventListener("click", () => startQuiz("exam", 0));
  reviewBtn.addEventListener("click", () => startQuiz("review", 0));

  clearReviewBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    updatePills();
    alert("Incorrectas limpiadas.");
  });

  gotoBtn.addEventListener("click", () => {
    const base = getBasePool();
    const n = parseInt(gotoInput.value || "1", 10);
    if (Number.isNaN(n) || n < 1 || n > base.length) {
      alert("Numero invalido. Rango: 1 - " + base.length);
      return;
    }
    startQuiz("practice", n - 1);
  });

  prevBtn.addEventListener("click", prevQuestion);
  nextBtn.addEventListener("click", nextQuestion);

  restartBtn.addEventListener("click", showHome);
  resultsReviewBtn.addEventListener("click", () => startQuiz("review", 0));

  populateCategories();
  updatePills();
  showHome();
})();
