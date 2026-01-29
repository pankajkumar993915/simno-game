const pads = document.querySelectorAll(".pad");
const title = document.getElementById("title");
const startBtn = document.getElementById("start");

const colors = ["green", "red", "yellow", "blue"];

let sequence = [];
let playerIndex = 0;
let level = 0;
let acceptingInput = false;

startBtn.onclick = startGame;
pads.forEach(pad => pad.onclick = handlePadClick);

function startGame() {
  resetGame();
  nextLevel();
}

function resetGame() {
  sequence = [];
  level = 0;
  title.textContent = "Watch carefully...";
}

function nextLevel() {
  level++;
  title.textContent = `Level ${level}`;
  playerIndex = 0;
  acceptingInput = false;

  sequence.push(randomColor());
  playSequence();
}

function playSequence() {
  padsDisable(true);

  sequence.forEach((color, i) => {
    setTimeout(() => flash(color), 600 * (i + 1));
  });

  setTimeout(() => {
    acceptingInput = true;
    padsDisable(false);
  }, 600 * sequence.length + 200);
}

function handlePadClick(e) {
  if (!acceptingInput) return;

  const color = e.target.dataset.color;
  flash(color);

  if (color === sequence[playerIndex]) {
    playerIndex++;
    if (playerIndex === sequence.length) {
      setTimeout(nextLevel, 800);
    }
  } else {
    gameOver();
  }
}

function flash(color) {
  const pad = document.querySelector(`.${color}`);
  pad.classList.add("active");
  setTimeout(() => pad.classList.remove("active"), 200);
}

function gameOver() {
  title.textContent = "Game Over 💀 Press Start";
  padsDisable(true);
}

function padsDisable(state) {
  pads.forEach(pad => pad.classList.toggle("disabled", state));
}

function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}
