const ROWS = 6;
const COLS = 7;

let board = [];
let currentPlayer = "red";
let gameOver = false;

let player1Name = "Player 1";
let player2Name = "Player 2";

let score1 = 0;
let score2 = 0;

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");

function startGame() {
  player1Name = document.getElementById("player1").value || "Player 1";
  player2Name = document.getElementById("player2").value || "Player 2";

  document.getElementById("score1").innerText = `${player1Name}: ${score1}`;
  document.getElementById("score2").innerText = `${player2Name}: ${score2}`;

  resetBoard();
}

function createBoard() {
  boardDiv.innerHTML = "";
  board = [];

  for (let r = 0; r < ROWS; r++) {
    board[r] = [];
    for (let c = 0; c < COLS; c++) {
      board[r][c] = "";
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.col = c;
      cell.addEventListener("click", handleClick);
      boardDiv.appendChild(cell);
    }
  }
}

function handleClick(e) {
  if (gameOver) return;

  let col = e.target.dataset.col;

  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === "") {
      board[r][col] = currentPlayer;
      updateBoard();

      if (checkWin(r, col)) {
        let winner = currentPlayer === "red" ? player1Name : player2Name;
        statusText.innerText = `${winner} Wins! 🎉`;
        gameOver = true;

        if (currentPlayer === "red") score1++;
        else score2++;

        updateScore();
      } else {
        currentPlayer = currentPlayer === "red" ? "yellow" : "red";
        updateStatus();
      }
      break;
    }
  }
}

function updateBoard() {
  const cells = document.querySelectorAll(".cell");
  let index = 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      cells[index].classList.remove("red", "yellow");
      if (board[r][c]) {
        cells[index].classList.add(board[r][c]);
      }
      index++;
    }
  }
}

function updateStatus() {
  let name = currentPlayer === "red" ? player1Name : player2Name;
  statusText.innerText = `${name}'s Turn`;
}

function updateScore() {
  document.getElementById("score1").innerText = `${player1Name}: ${score1}`;
  document.getElementById("score2").innerText = `${player2Name}: ${score2}`;
}

function checkWin(row, col) {
  function count(dx, dy) {
    let count = 1;

    for (let i = 1; i < 4; i++) {
      let r = row + dx * i;
      let c = col + dy * i;
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS || board[r][c] !== currentPlayer) break;
      count++;
    }

    for (let i = 1; i < 4; i++) {
      let r = row - dx * i;
      let c = col - dy * i;
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS || board[r][c] !== currentPlayer) break;
      count++;
    }

    return count >= 4;
  }

  return (
    count(0,1) ||
    count(1,0) ||
    count(1,1) ||
    count(1,-1)
  );
}

function resetBoard() {
  currentPlayer = "red";
  gameOver = false;
  updateStatus();
  createBoard();
}

function newGame() {
  score1 = 0;
  score2 = 0;
  resetBoard();
  updateScore();
}