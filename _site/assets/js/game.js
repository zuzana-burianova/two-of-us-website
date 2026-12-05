(function () {
  var root = document.getElementById("game-root");
  var dataEl = document.getElementById("game-data");
  if (!root || !dataEl) return;

  var t = JSON.parse(root.getAttribute("data-strings"));
  var questions = JSON.parse(dataEl.textContent);
  var ROUND_SIZE = 5;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  var state = {
    order: [],
    index: 0,
    score: 0,
    answered: false,
  };

  var BEST_SCORE_KEY = "twoOfUsQuizBest";

  function getBestScore() {
    try {
      var v = parseInt(localStorage.getItem(BEST_SCORE_KEY), 10);
      return isNaN(v) ? null : v;
    } catch (e) {
      return null;
    }
  }

  function saveBestScore(score, total) {
    try {
      var best = getBestScore();
      if (best === null || score > best) {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      }
    } catch (e) {
      /* localStorage unavailable (private browsing etc.) — skip silently */
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderIntro() {
    var best = getBestScore();
    var bestLine = best !== null
      ? '<p class="game-best-score">' + escapeHtml(t.yourBest) + " " + best + " " + escapeHtml(t.gameOf) + " " + ROUND_SIZE + "</p>"
      : "";
    root.innerHTML =
      '<div class="game-card game-intro">' +
      bestLine +
      '<button class="btn btn--mustard game-start-btn" type="button">' + escapeHtml(t.gameStart) + "</button>" +
      "</div>";
    root.querySelector(".game-start-btn").addEventListener("click", startGame);
  }

  function startGame() {
    var pool = shuffle(questions.map(function (q, i) { return i; }));
    state.order = pool.slice(0, Math.min(ROUND_SIZE, pool.length));
    state.index = 0;
    state.score = 0;
    renderQuestion();
  }

  function renderQuestion() {
    state.answered = false;
    var qIndex = state.order[state.index];
    var q = questions[qIndex];
    var opts = shuffle(q.options);

    root.innerHTML =
      '<div class="game-card">' +
      '<div class="game-progress">' + escapeHtml(t.gameQuestionOf) + " " + (state.index + 1) + " " + escapeHtml(t.gameOf) + " " + state.order.length +
      '<span class="game-score-badge">' + escapeHtml(t.gameScore) + ": " + state.score + "</span>" +
      "</div>" +
      '<button class="game-play-btn" type="button" aria-label="' + escapeHtml(t.gamePlay) + '">' +
      '<span class="game-play-icon">&#9658;</span>' +
      '<span class="game-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      ' <span class="game-play-label">' + escapeHtml(t.gamePlay) + "</span>" +
      "</button>" +
      '<audio id="game-audio" src="' + q.audio + '" preload="auto"></audio>' +
      '<div class="game-options">' +
      opts.map(function (opt) {
        return '<button class="btn btn--outline game-option" type="button" data-answer="' + escapeHtml(opt) + '">' + escapeHtml(opt) + "</button>";
      }).join("") +
      "</div>" +
      '<div class="game-feedback" aria-live="polite"></div>' +
      "</div>";

    var audio = document.getElementById("game-audio");
    var playBtn = root.querySelector(".game-play-btn");
    playBtn.addEventListener("click", function () {
      audio.currentTime = 0;
      audio.play();
    });
    audio.addEventListener("play", function () { playBtn.classList.add("is-playing"); });
    audio.addEventListener("pause", function () { playBtn.classList.remove("is-playing"); });
    audio.addEventListener("ended", function () { playBtn.classList.remove("is-playing"); });
    root.querySelectorAll(".game-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleAnswer(btn, q.answer);
      });
    });
  }

  function handleAnswer(btn, correctAnswer) {
    if (state.answered) return;
    state.answered = true;
    var given = btn.getAttribute("data-answer");
    var isCorrect = given === correctAnswer;
    if (isCorrect) state.score++;

    root.querySelectorAll(".game-option").forEach(function (b) {
      b.disabled = true;
      if (b.getAttribute("data-answer") === correctAnswer) {
        b.classList.add("is-correct");
      } else if (b === btn) {
        b.classList.add("is-incorrect");
      }
    });

    var feedback = root.querySelector(".game-feedback");
    var isLast = state.index === state.order.length - 1;
    var qIndex = state.order[state.index];
    var currentQ = questions[qIndex];
    var watchLink = currentQ.youtubeId
      ? '<p><a class="watch-full-link" href="https://www.youtube.com/watch?v=' + encodeURIComponent(currentQ.youtubeId) + '" target="_blank" rel="noopener">' + escapeHtml(t.watchFullPerformance) + " &#8599;</a></p>"
      : "";
    feedback.innerHTML =
      '<p class="' + (isCorrect ? "game-feedback-correct" : "game-feedback-incorrect") + '">' +
      (isCorrect ? escapeHtml(t.gameCorrect) : escapeHtml(t.gameIncorrect) + " " + escapeHtml(t.gameCorrectWas) + ": " + escapeHtml(correctAnswer)) +
      "</p>" +
      watchLink +
      '<button class="btn btn--mustard game-next-btn" type="button">' + escapeHtml(isLast ? t.gameFinished : t.gameNext) + "</button>";

    feedback.querySelector(".game-next-btn").addEventListener("click", function () {
      if (isLast) {
        renderResults();
      } else {
        state.index++;
        renderQuestion();
      }
    });
  }

  function renderResults() {
    var score = state.score;
    var total = state.order.length;
    saveBestScore(score, total);
    var ratio = score / total;
    var message;
    if (score === total) message = t.gameResultPerfect;
    else if (ratio >= 0.6) message = t.gameResultGood;
    else if (score >= 1) message = t.gameResultOk;
    else message = t.gameResultLow;

    root.innerHTML =
      '<div class="game-card game-results">' +
      '<div class="game-confetti" aria-hidden="true">🎸🎉🎵✨🎶🎤</div>' +
      "<h3>" + escapeHtml(t.gameResultPrefix) + " " + score + " " + escapeHtml(t.gameOf) + " " + total + ".</h3>" +
      "<p>" + escapeHtml(message) + "</p>" +
      '<button class="btn btn--mustard game-again-btn" type="button">' + escapeHtml(t.gamePlayAgain) + "</button>" +
      "</div>";
    root.querySelector(".game-again-btn").addEventListener("click", startGame);

    if (score === state.order.length) {
      fireConfetti();
    }
  }

  function fireConfetti() {
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    var colors = ["#e8972c", "#c4328f", "#2c6e73", "#d9554a", "#5b2a86", "#e2679a"];
    var count = 48;
    for (var i = 0; i < count; i++) {
      var piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.setAttribute("aria-hidden", "true");
      piece.style.left = (Math.random() * 100) + "vw";
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--drift", (Math.random() * 160 - 80) + "px");
      piece.style.setProperty("--spin", (Math.random() * 720 - 360) + "deg");
      var duration = 2.4 + Math.random() * 1.6;
      piece.style.animationDuration = duration + "s";
      piece.style.animationDelay = (Math.random() * 0.6) + "s";
      document.body.appendChild(piece);
      (function (el, totalDelay) {
        setTimeout(function () {
          el.remove();
        }, totalDelay);
      })(piece, (duration + 1) * 1000);
    }
  }

  renderIntro();
})();
