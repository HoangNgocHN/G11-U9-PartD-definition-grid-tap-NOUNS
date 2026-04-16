/* ============================================
   DEFINITION GRID TAP - Game Logic
   Listen to definition audio → tap the correct word
   ============================================ */

(function () {
  // --- DOM ---
  var wordGrid = document.getElementById("wordGrid");
  var playBtn = document.getElementById("playBtn");
  var defAudioPlayer = document.getElementById("defAudioPlayer");
  var wordAudioPlayer = document.getElementById("wordAudioPlayer");
  var scoreDisplay = document.getElementById("scoreDisplay");
  var mistakesDisplay = document.getElementById("mistakesDisplay");
  var timerDisplay = document.getElementById("timerDisplay");
  var progressFill = document.getElementById("progressFill");
  var hintText = document.getElementById("hintText");
  var toast = document.getElementById("toast");
  var startScreen = document.getElementById("startScreen");
  var endScreen = document.getElementById("endScreen");
  var startBtn = document.getElementById("startBtn");
  var replayBtn = document.getElementById("replayBtn");
  var finalMistakes = document.getElementById("finalMistakes");
  var finalTime = document.getElementById("finalTime");

  // --- State ---
  var score = 0;
  var mistakes = 0;
  var timerInterval = null;
  var elapsedSeconds = 0;
  var playOrder = [];
  var currentIndex = 0;
  var currentTarget = null;
  var isLocked = false;
  var hintTimeout = null;

  // --- Utility ---
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function showToast(msg, duration) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, duration || 1500);
  }

  // --- Timer ---
  function startTimer() {
    elapsedSeconds = 0;
    timerDisplay.textContent = "0:00";
    timerInterval = setInterval(function () {
      elapsedSeconds++;
      timerDisplay.textContent = formatTime(elapsedSeconds);
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  // --- Update displays ---
  function updateScore() {
    scoreDisplay.textContent = score + "/16";
    progressFill.style.width = (score / 16) * 100 + "%";
  }

  function updateMistakes() {
    mistakesDisplay.textContent = mistakes;
  }

  // --- Build Grid ---
  function buildGrid() {
    wordGrid.innerHTML = "";
    var gridOrder = shuffle(NOUNS_DATA.map(function (_, i) { return i; }));

    gridOrder.forEach(function (dataIndex) {
      var cell = document.createElement("div");
      cell.className = "word-cell";
      cell.dataset.word = NOUNS_DATA[dataIndex].word;
      cell.textContent = NOUNS_DATA[dataIndex].word;
      cell.addEventListener("click", function () {
        handleCellClick(cell);
      });
      wordGrid.appendChild(cell);
    });
  }

  // --- Show/Hide Hint (manual toggle) ---
  var hintVisible = false;

  function toggleHint() {
    if (!currentTarget) return;

    if (hintVisible) {
      hintText.classList.remove("visible");
      hintText.textContent = "";
      hintVisible = false;
    } else {
      hintText.textContent = currentTarget.definition;
      hintText.classList.add("visible");
      hintVisible = true;
    }
  }

  function hideHint() {
    hintText.classList.remove("visible");
    hintText.textContent = "";
    hintVisible = false;
  }

  // --- Play Definition Audio ---
  function playDefinitionAudio() {
    if (!currentTarget) return;
    defAudioPlayer.src = currentTarget.defAudio;
    defAudioPlayer.play().catch(function () {
      showToast("Audio could not play. Tap Play again.");
    });
  }

  // --- Play Word Audio (on correct answer) ---
  function playWordAudio() {
    if (!currentTarget) return;
    wordAudioPlayer.src = currentTarget.wordAudio;
    wordAudioPlayer.play().catch(function () {});
  }

  // --- Advance to Next Word ---
  function nextWord() {
    if (currentIndex >= playOrder.length) {
      endGame();
      return;
    }

    currentTarget = NOUNS_DATA[playOrder[currentIndex]];
    isLocked = false;
    playBtn.disabled = false;

    setTimeout(function () {
      playDefinitionAudio();
      hideHint();
    }, 800);
  }

  // --- Handle Cell Click ---
  function handleCellClick(cell) {
    if (isLocked) return;
    if (cell.classList.contains("hidden")) return;
    if (!currentTarget) return;

    var tappedWord = cell.dataset.word;

    if (tappedWord === currentTarget.word) {
      // Correct
      isLocked = true;
      cell.classList.add("correct");
      score++;
      updateScore();

      // Play word pronunciation as reward
      playWordAudio();

      hideHint();
      hintText.classList.remove("visible");

      setTimeout(function () {
        cell.classList.add("hidden");
        currentIndex++;
        nextWord();
      }, 750);

    } else {
      // Wrong
      mistakes++;
      updateMistakes();
      cell.classList.add("wrong");

      setTimeout(function () {
        cell.classList.remove("wrong");
      }, 500);
    }
  }

  // --- End Game ---
  function endGame() {
    stopTimer();
    currentTarget = null;
    playBtn.disabled = true;

    hideHint();

    finalMistakes.textContent = mistakes;
    finalTime.textContent = formatTime(elapsedSeconds);

    setTimeout(function () {
      endScreen.classList.add("active");
    }, 400);
  }

  // --- Start / Reset Game ---
  function startGame() {
    score = 0;
    mistakes = 0;
    currentIndex = 0;
    isLocked = false;
    updateScore();
    updateMistakes();

    hideHint();
    hintText.textContent = "";

    startScreen.classList.remove("active");
    endScreen.classList.remove("active");

    buildGrid();
    playOrder = shuffle(NOUNS_DATA.map(function (_, i) { return i; }));

    startTimer();
    playBtn.disabled = false;
    nextWord();
  }

  // --- Events ---
  playBtn.addEventListener("click", function () {
    playDefinitionAudio();
  });

  document.getElementById("hintBtn").addEventListener("click", function () {
    toggleHint();
  });

  startBtn.addEventListener("click", startGame);
  replayBtn.addEventListener("click", startGame);
})();
