// ============================================
// ULTIMATE TIC TAC TOE
// SCRIPT.JS - PART 1
// ============================================

// ---------- HTML ELEMENTS ----------

const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");

const newGameBtn = document.getElementById("newGameBtn");

const playerBtn = document.getElementById("playerBtn");

const computerBtn = document.getElementById("computerBtn");

const difficultyContainer = document.getElementById("difficultyContainer");

const difficultySelect = document.getElementById("difficulty");

const xScoreDisplay = document.getElementById("xScore");

const oScoreDisplay = document.getElementById("oScore");

const drawScoreDisplay = document.getElementById("drawScore");

// ---------- GAME VARIABLES ----------

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let currentPlayer = "X";

let gameRunning = true;

let vsComputer = false;

// ---------- SCORE ----------

let xScore = Number(localStorage.getItem("xScore")) || 0;

let oScore = Number(localStorage.getItem("oScore")) || 0;

let drawScore = Number(localStorage.getItem("drawScore")) || 0;

// ---------- WINNING PATTERNS ----------

const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

// ============================================
// UPDATE SCOREBOARD
// ============================================

function updateScoreboard(){

    xScoreDisplay.textContent = xScore;

    oScoreDisplay.textContent = oScore;

    drawScoreDisplay.textContent = drawScore;

    localStorage.setItem("xScore",xScore);

    localStorage.setItem("oScore",oScore);

    localStorage.setItem("drawScore",drawScore);

}

updateScoreboard();

// ============================================
// GAME MODE
// ============================================

playerBtn.addEventListener("click",()=>{

    vsComputer = false;

    difficultyContainer.style.display = "none";

    playerBtn.classList.add("active");

    computerBtn.classList.remove("active");

    restartGame();

});

computerBtn.addEventListener("click",()=>{

    vsComputer = true;

    difficultyContainer.style.display = "block";

    computerBtn.classList.add("active");

    playerBtn.classList.remove("active");

    restartGame();

});

// ============================================
// PLAYER CLICK
// ============================================

cells.forEach(cell=>{

    cell.addEventListener("click",cellClicked);

});

function cellClicked(){

    const index = this.dataset.index;

    if(board[index] !== "" || !gameRunning){

        return;

    }

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    this.classList.add(currentPlayer.toLowerCase());

    checkWinner();

}
// ============================================
// PART 2
// GAME LOGIC
// ============================================

function checkWinner(){

    let roundWon = false;
    let winningCells = [];

    for(let pattern of winPatterns){

        const [a,b,c] = pattern;

        if(
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ){

            roundWon = true;
            winningCells = pattern;
            break;

        }

    }

    if(roundWon){

        winningCells.forEach(index=>{

            cells[index].classList.add("win");

        });

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;

        gameRunning = false;

        if(currentPlayer === "X"){

            xScore++;

        }else{

            oScore++;

        }

        updateScoreboard();

        return;

    }

    // Draw

    if(!board.includes("")){

        statusText.textContent = "🤝 It's a Draw!";

        drawScore++;

        updateScoreboard();

        gameRunning = false;

        return;

    }

    // Change Turn

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    // Computer Turn

    if(vsComputer && currentPlayer === "O"){

        setTimeout(computerMove,500);

    }

}

// ============================================
// RESTART ROUND
// ============================================

function restartGame(){

    board = [

        "","","",
        "","","",
        "","",""

    ];

    currentPlayer = "X";

    gameRunning = true;

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell=>{

        cell.textContent = "";

        cell.classList.remove("x");
        cell.classList.remove("o");
        cell.classList.remove("win");

    });

}

// ============================================
// RESTART BUTTON
// ============================================

restartBtn.addEventListener("click",()=>{

    restartGame();

});

// ============================================
// NEW GAME BUTTON
// ============================================

newGameBtn.addEventListener("click",()=>{

    xScore = 0;
    oScore = 0;
    drawScore = 0;

    updateScoreboard();

    restartGame();

});
// ============================================
// PART 3
// EASY & MEDIUM AI
// ============================================

function computerMove(){

    if(!gameRunning) return;

    const difficulty = difficultySelect.value;

    switch(difficulty){

        case "easy":
            easyMove();
            break;

        case "medium":

            // 70% Smart
            if(Math.random() < 0.7){

                hardMove();

            }else{

                easyMove();

            }

            break;

        case "hard":

            hardMove();
            break;

        default:

            easyMove();

    }

}

// ============================================
// EASY AI
// Random Move
// ============================================

function easyMove(){

    let emptyCells = [];

    for(let i = 0; i < board.length; i++){

        if(board[i] === ""){

            emptyCells.push(i);

        }

    }

    if(emptyCells.length === 0) return;

    const randomIndex = Math.floor(Math.random() * emptyCells.length);

    const move = emptyCells[randomIndex];

    board[move] = "O";

    cells[move].textContent = "O";

    cells[move].classList.add("o");

    checkWinner();

}
// ============================================
// PART 4
// HARD AI (MINIMAX)
// ============================================

function hardMove(){

    let bestScore = -Infinity;
    let move = -1;

    for(let i = 0; i < 9; i++){

        if(board[i] === ""){

            board[i] = "O";

            let score = minimax(board, 0, false);

            board[i] = "";

            if(score > bestScore){

                bestScore = score;
                move = i;

            }

        }

    }

    if(move !== -1){

        board[move] = "O";

        cells[move].textContent = "O";

        cells[move].classList.add("o");

        checkWinner();

    }

}

// ============================================
// MINIMAX
// ============================================

function minimax(boardState, depth, isMaximizing){

    let result = evaluateBoard(boardState);

    if(result !== null){

        if(result === "O") return 10 - depth;

        if(result === "X") return depth - 10;

        return 0;

    }

    if(isMaximizing){

        let bestScore = -Infinity;

        for(let i = 0; i < 9; i++){

            if(boardState[i] === ""){

                boardState[i] = "O";

                let score = minimax(boardState, depth + 1, false);

                boardState[i] = "";

                bestScore = Math.max(bestScore, score);

            }

        }

        return bestScore;

    }else{

        let bestScore = Infinity;

        for(let i = 0; i < 9; i++){

            if(boardState[i] === ""){

                boardState[i] = "X";

                let score = minimax(boardState, depth + 1, true);

                boardState[i] = "";

                bestScore = Math.min(bestScore, score);

            }

        }

        return bestScore;

    }

}

// ============================================
// BOARD EVALUATION
// ============================================

function evaluateBoard(boardState){

    for(const pattern of winPatterns){

        const [a,b,c] = pattern;

        if(
            boardState[a] !== "" &&
            boardState[a] === boardState[b] &&
            boardState[b] === boardState[c]
        ){

            return boardState[a];

        }

    }

    if(!boardState.includes("")){

        return "draw";

    }

    return null;

}

// ============================================
// START GAME
// ============================================

restartGame();

statusText.textContent = "Player X's Turn";