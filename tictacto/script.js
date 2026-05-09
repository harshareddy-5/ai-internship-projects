// Game variables
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// Get DOM elements
const cells = document.querySelectorAll('.cell');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const messageBox = document.getElementById('messageBox');
const resetBtn = document.getElementById('resetBtn');

// Winning combinations (indices)
const winningCombinations = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal top-left to bottom-right
    [2, 4, 6]  // diagonal top-right to bottom-left
];

// Initialize game
function initializeGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    messageBox.textContent = '';
    messageBox.className = 'message-box';
    currentPlayerDisplay.textContent = 'X';
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
        cell.addEventListener('click', handleCellClick);
    });
}

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    const index = cell.getAttribute('data-index');
    
    // Check if cell is already filled or game is over
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }
    
    // Update game board and display
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    
    // Check for winner
    if (checkWinner()) {
        messageBox.textContent = `Player ${currentPlayer} Wins! 🎉`;
        messageBox.className = 'message-box winner';
        gameActive = false;
        return;
    }
    
    // Check for draw
    if (checkDraw()) {
        messageBox.textContent = "It's a Draw! 🤝";
        messageBox.className = 'message-box draw';
        gameActive = false;
        return;
    }
    
    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    currentPlayerDisplay.textContent = currentPlayer;
}

// Check if current player won
function checkWinner() {
    return winningCombinations.some(combination => {
        return combination.every(index => gameBoard[index] === currentPlayer);
    });
}

// Check for draw
function checkDraw() {
    return gameBoard.every(cell => cell !== '');
}

// Reset game
resetBtn.addEventListener('click', initializeGame);

// Start game
initializeGame();
