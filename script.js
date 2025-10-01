// Получаем элементы
const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const modeRadios = document.querySelectorAll('input[name="mode"]');

let board = [];
let currentPlayer = 'X';
let gameOver = false;
let mode = 'human'; // human или bot

// Слушаем изменение режима
modeRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    mode = radio.value;
    init();
  });
});

// Все выигрышные комбинации
const WIN_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Инициализация игры
function init() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  statusEl.textContent = `Ход: ${currentPlayer}`;

  // Сбрасываем все клетки
  document.querySelectorAll('.cell').forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('disabled', 'win');
    cell.addEventListener('click', onCellClick);
  });
}

// Клик по клетке
function onCellClick(e) {
  if (gameOver) return;

  const index = Number(e.currentTarget.dataset.index);
  if (board[index]) return;

  board[index] = currentPlayer;
  renderCell(index);

  const winInfo = checkWin(board, currentPlayer);
  if (winInfo.win) { endGameWin(winInfo.combo); return; }
  if (checkDraw()) { endGameDraw(); return; }

  if(mode === 'bot') {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    botMove();
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusEl.textContent = `Ход: ${currentPlayer}`;
  }
}

// Отрисовка клетки
function renderCell(index) {
  const cell = document.querySelector(`.cell[data-index="${index}"]`);
  cell.textContent = board[index];
  cell.classList.add('disabled');
}

// Проверка победы
function checkWin(bd, player) {
  for(const combo of WIN_COMBOS) {
    const [a,b,c] = combo;
    if(bd[a] === player && bd[b] === player && bd[c] === player) {
      return { win: true, combo };
    }
  }
  return { win: false, combo: null };
}

// Проверка ничьи
function checkDraw() {
  return board.every(cell => cell !== null);
}

// Конец игры победой
function endGameWin(combo) {
  gameOver = true;
  statusEl.textContent = `Победа: ${currentPlayer}!`;
  combo.forEach(i => document.querySelector(`.cell[data-index="${i}"]`).classList.add('win'));
  document.querySelectorAll('.cell').forEach(c => c.classList.add('disabled'));
}

// Конец игры ничьей
function endGameDraw() {
  gameOver = true;
  statusEl.textContent = `Ничья!`;
  document.querySelectorAll('.cell').forEach(c => c.classList.add('disabled'));
}

// Простейший бот — случайный ход
function botMove() {
  const emptyIndexes = board.map((v,i)=>v===null?i:null).filter(v=>v!==null);
  if(emptyIndexes.length === 0) return;

  const randIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];
  board[randIndex] = currentPlayer;
  renderCell(randIndex);

  const winInfo = checkWin(board, currentPlayer);
  if(winInfo.win) { endGameWin(winInfo.combo); return; }
  if(checkDraw()) { endGameDraw(); return; }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusEl.textContent = `Ход: ${currentPlayer}`;
}

// Кнопка "Новая игра"
resetBtn.addEventListener('click', init);

// Старт игры
init();
