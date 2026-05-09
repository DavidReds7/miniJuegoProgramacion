(function () {
  "use strict";

  var POINTS_PER_HIT = 10;
  var INITIAL_LIVES = 3;
  var QUESTIONS_PER_GAME = 10;

  var bank = window.QUESTION_BANK || [];
  var screens = {
    home: document.getElementById("screen-home"),
    game: document.getElementById("screen-game"),
    result: document.getElementById("screen-result"),
  };

  var state = {
    lives: INITIAL_LIVES,
    score: 0,
    session: [],
    index: 0,
    locked: false,
  };

  function showScreen(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle("is-active", key === name);
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function buildSession() {
    if (bank.length === 0) return [];
    var need = Math.min(QUESTIONS_PER_GAME, bank.length);
    var shuffled = shuffle(bank);
    return shuffled.slice(0, need);
  }

  function hearts(n) {
    var s = "";
    for (var i = 0; i < INITIAL_LIVES; i++) {
      s += i < n ? "♥" : "♡";
    }
    return s;
  }

  function updateHud() {
    var total = state.session.length;
    var cur = Math.min(state.index + 1, Math.max(total, 1));
    document.getElementById("hud-level").textContent =
      "NIVEL " + cur + "/" + total;
    document.getElementById("hud-lives").textContent =
      "VIDAS " + hearts(state.lives);
    document.getElementById("hud-score").textContent = "PTS " + state.score;
  }

  function setFeedback(text, kind) {
    var el = document.getElementById("feedback");
    el.textContent = text;
    el.classList.remove("ok", "bad");
    if (kind) el.classList.add(kind);
  }

  function clearFeedback() {
    var el = document.getElementById("feedback");
    el.textContent = "";
    el.classList.remove("ok", "bad");
  }

  function renderQuestion() {
    state.locked = false;
    clearFeedback();
    var q = state.session[state.index];
    if (!q) {
      endGame(true);
      return;
    }
    document.getElementById("question-text").textContent = q.question;
    var opts = document.getElementById("options");
    opts.innerHTML = "";
    q.options.forEach(function (text, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = String.fromCharCode(65 + i) + ") " + text;
      btn.dataset.index = String(i);
      btn.addEventListener("click", onOptionClick);
      opts.appendChild(btn);
    });
    updateHud();
  }

  function onOptionClick(ev) {
    if (state.locked) return;
    var idx = parseInt(ev.currentTarget.dataset.index, 10);
    var q = state.session[state.index];
    if (!q) return;

    state.locked = true;
    var correct = idx === q.correctIndex;

    if (correct) {
      state.score += POINTS_PER_HIT;
      setFeedback("¡Correcto! +" + POINTS_PER_HIT + " puntos.", "ok");
    } else {
      state.lives -= 1;
      setFeedback(
        "Incorrecto. La opción correcta era la " +
          String.fromCharCode(65 + q.correctIndex) +
          "). Pierdes una vida.",
        "bad"
      );
    }

    updateHud();

    var btns = document.querySelectorAll("#options .option-btn");
    btns.forEach(function (b) {
      b.disabled = true;
      var bi = parseInt(b.dataset.index, 10);
      if (bi === q.correctIndex) b.style.borderColor = "var(--neon-green)";
      else if (bi === idx && !correct) b.style.borderColor = "var(--neon-red)";
    });

    window.setTimeout(function () {
      if (state.lives <= 0) {
        endGame(false);
        return;
      }
      state.index += 1;
      if (state.index >= state.session.length) {
        endGame(true);
      } else {
        renderQuestion();
      }
    }, 1400);
  }

  function endGame(won) {
    showScreen("result");
    var title = document.getElementById("result-heading");
    var stats = document.getElementById("result-stats");
    title.classList.remove("win", "lose");
    if (won) {
      title.textContent = "¡VICTORIA!";
      title.classList.add("win");
      stats.textContent =
        "Completaste las " +
        state.session.length +
        " preguntas. Puntuación final: " +
        state.score +
        " pts. Vidas restantes: " +
        state.lives +
        ".";
    } else {
      title.textContent = "GAME OVER";
      title.classList.add("lose");
      stats.textContent =
        "Te quedaste sin vidas. Puntuación final: " +
        state.score +
        " pts. Caíste en la pregunta " +
        (state.index + 1) +
        " de " +
        state.session.length +
        ".";
    }
  }

  function startGame() {
    state.lives = INITIAL_LIVES;
    state.score = 0;
    state.index = 0;
    state.session = buildSession();
    if (state.session.length === 0) {
      alert("No hay preguntas en el banco.");
      return;
    }
    showScreen("game");
    renderQuestion();
  }

  document.getElementById("btn-play").addEventListener("click", startGame);
  document.getElementById("btn-play-again").addEventListener("click", function () {
    showScreen("home");
  });
})();
