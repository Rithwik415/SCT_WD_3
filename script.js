const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const drawScoreEl = document.getElementById("drawScore");

const newGameBtn = document.getElementById("newGameBtn");
const resetBtn = document.getElementById("resetBtn");

const PLAYER = "X";
const COMPUTER = "O";

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

// =======================
// SCORE STORAGE
// =======================

let scores = JSON.parse(
    localStorage.getItem("ticTacToeScores")
) || {
    player:0,
    computer:0,
    draw:0
};

updateScoreboard();

// =======================
// CELL CLICK
// =======================

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

function handleClick(e){

    const index = e.target.dataset.index;

    if(
        board[index] !== "" ||
        !gameActive
    ){
        return;
    }

    makeMove(index, PLAYER);

    if(checkWinner(PLAYER)){
        endGame("🎉 You Win!");
        scores.player++;
        saveScores();
        updateScoreboard();
        return;
    }

    if(checkDraw()){
        endGame("🤝 Draw!");
        scores.draw++;
        saveScores();
        updateScoreboard();
        return;
    }

    statusText.textContent =
        "Computer Thinking...";

    setTimeout(computerMove, 500);
}

// =======================
// MAKE MOVE
// =======================

function makeMove(index, player){

    board[index] = player;

    cells[index].textContent =
        player;

    cells[index].classList.add(
        player.toLowerCase()
    );
}

// =======================
// COMPUTER MOVE
// =======================

function computerMove(){

    if(!gameActive) return;

    const available = [];

    board.forEach((cell,index)=>{

        if(cell===""){
            available.push(index);
        }

    });

    if(available.length===0){
        return;
    }

    const randomMove =
        available[
            Math.floor(
                Math.random()*available.length
            )
        ];

    makeMove(randomMove, COMPUTER);

    if(checkWinner(COMPUTER)){

        endGame("🤖 Computer Wins!");

        scores.computer++;

        saveScores();
        updateScoreboard();

        return;
    }

    if(checkDraw()){

        endGame("🤝 Draw!");

        scores.draw++;

        saveScores();
        updateScoreboard();

        return;
    }

    statusText.textContent =
        "Your Turn (X)";
}

// =======================
// WIN CHECK
// =======================

function checkWinner(player){

    for(let pattern of winningPatterns){

        const [a,b,c] = pattern;

        if(
            board[a]===player &&
            board[b]===player &&
            board[c]===player
        ){

            highlightWinner(pattern);

            return true;
        }
    }

    return false;
}

// =======================
// DRAW CHECK
// =======================

function checkDraw(){

    return board.every(
        cell => cell !== ""
    );
}

// =======================
// HIGHLIGHT WINNER
// =======================

function highlightWinner(pattern){

    pattern.forEach(index=>{

        cells[index].classList.add(
            "winner"
        );

    });
}

// =======================
// END GAME
// =======================

function endGame(message){

    gameActive = false;

    statusText.textContent =
        message;
}

// =======================
// NEW GAME
// =======================

function resetBoard(){

    board = [
        "","","",
        "","","",
        "","",""
    ];

    gameActive = true;

    statusText.textContent =
        "Your Turn (X)";

    cells.forEach(cell=>{

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });
}

// =======================
// SCOREBOARD
// =======================

function updateScoreboard(){

    playerScoreEl.textContent =
        scores.player;

    computerScoreEl.textContent =
        scores.computer;

    drawScoreEl.textContent =
        scores.draw;
}

function saveScores(){

    localStorage.setItem(
        "ticTacToeScores",
        JSON.stringify(scores)
    );
}

// =======================
// BUTTONS
// =======================

newGameBtn.addEventListener(
    "click",
    resetBoard
);

resetBtn.addEventListener(
    "click",
    ()=>{

        scores = {
            player:0,
            computer:0,
            draw:0
        };

        saveScores();
        updateScoreboard();

        resetBoard();
    }
);

// =======================
// INITIAL LOAD
// =======================

resetBoard();