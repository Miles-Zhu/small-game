const boardSize = 20;
const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const bestScoreEl = document.getElementById("best-score");
const statusEl = document.getElementById("status");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");

const bestStorageKey = "snake-best-score";
let bestScore = Number(localStorage.getItem(bestStorageKey) || 0);
let snake;
let direction;
let nextDirection;
let food;
let score;
let gameLoop = null;
let isRunning = false;
let isPaused = false;

bestScoreEl.textContent = bestScore;

function createCell() {
  const cell = document.createElement("div");
  cell.className = "rounded-[6px] bg-slate-800/90";
  board.appendChild(cell);
  return cell;
}

const cells = Array.from({ length: boardSize * boardSize }, createCell);

function getIndex(x, y) {
  return y * boardSize + x;
}

function randomPosition() {
  return {
    x: Math.floor(Math.random() * boardSize),
    y: Math.floor(Math.random() * boardSize),
  };
}

function placeFood() {
  let nextFood = randomPosition();
  while (snake.some((segment) => segment.x === nextFood.x && segment.y === nextFood.y)) {
    nextFood = randomPosition();
  }
  food = nextFood;
}

function initializeGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  isRunning = false;
  isPaused = false;
  scoreEl.textContent = score;
  statusEl.textContent = "准备开始";
  placeFood();
  render();
}

function render() {
  for (const cell of cells) {
    cell.className = "rounded-[6px] bg-slate-800/90 transition-colors duration-75";
  }

  snake.forEach((segment, index) => {
    const cell = cells[getIndex(segment.x, segment.y)];
    cell.className =
      index === 0
        ? "rounded-[8px] bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.7)]"
        : "rounded-[6px] bg-emerald-500";
  });

  cells[getIndex(food.x, food.y)].className =
    "rounded-full bg-rose-500 shadow-[0_0_16px_rgba(244,63,94,0.75)]";
}

function updateScore() {
  scoreEl.textContent = score;
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem(bestStorageKey, String(bestScore));
    bestScoreEl.textContent = bestScore;
  }
}

function gameOver() {
  clearInterval(gameLoop);
  gameLoop = null;
  isRunning = false;
  isPaused = false;
  statusEl.textContent = "游戏结束";
  render();
}

function tick() {
  direction = nextDirection;
  const head = snake[0];
  const newHead = {
    x: head.x + direction.x,
    y: head.y + direction.y,
  };

  const hitWall =
    newHead.x < 0 ||
    newHead.x >= boardSize ||
    newHead.y < 0 ||
    newHead.y >= boardSize;

  const hitSelf = snake.some(
    (segment) => segment.x === newHead.x && segment.y === newHead.y
  );

  if (hitWall || hitSelf) {
    gameOver();
    return;
  }

  snake.unshift(newHead);

  if (newHead.x === food.x && newHead.y === food.y) {
    score += 10;
    updateScore();
    placeFood();
  } else {
    snake.pop();
  }

  render();
}

function startGame() {
  if (gameLoop) {
    clearInterval(gameLoop);
  }
  isRunning = true;
  isPaused = false;
  statusEl.textContent = "进行中";
  gameLoop = setInterval(tick, 140);
}

function resetGame(autoStart = false) {
  if (gameLoop) {
    clearInterval(gameLoop);
    gameLoop = null;
  }
  initializeGame();
  if (autoStart) {
    startGame();
  }
}

function togglePause() {
  if (!isRunning) {
    return;
  }

  if (isPaused) {
    isPaused = false;
    statusEl.textContent = "进行中";
    gameLoop = setInterval(tick, 140);
    return;
  }

  isPaused = true;
  statusEl.textContent = "已暂停";
  clearInterval(gameLoop);
  gameLoop = null;
}

function setDirection(x, y) {
  if (!isRunning && !isPaused) {
    startGame();
  }

  if (direction.x === -x && direction.y === -y) {
    return;
  }
  nextDirection = { x, y };
}

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (
    ["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "w", "a", "s", "d"].includes(key)
  ) {
    event.preventDefault();
  }

  if (key === "arrowup" || key === "w") setDirection(0, -1);
  if (key === "arrowdown" || key === "s") setDirection(0, 1);
  if (key === "arrowleft" || key === "a") setDirection(-1, 0);
  if (key === "arrowright" || key === "d") setDirection(1, 0);
  if (key === " ") togglePause();
});

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    startGame();
  }
});

resetBtn.addEventListener("click", () => resetGame(true));

initializeGame();
