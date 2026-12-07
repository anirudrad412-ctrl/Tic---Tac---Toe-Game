
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let statusText = document.querySelector("#status");
let scoreReset = document.querySelector("#score-reset");
let resultIcon = document.querySelector("#result-icon");

let turnO = true;
let count = 0;

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winningCombos = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// Reset game

const resetGame = () => {
    turnO = true;
    count = 0;

    enableBoxes();

    msgContainer.classList.add("hide");

    statusText.innerText = "Player O's Turn";
    statusText.style.color = "#f472b6";
};

// Player click event

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            box.classList.add("o");
            turnO = false;

            statusText.innerText = "Player X's Turn";
            statusText.style.color = "#22d3ee";

        } else {
            box.innerText = "X";
            box.classList.add("x");
            turnO = true;

            statusText.innerText = "Player O's Turn";
            statusText.style.color = "#f472b6";
        }

        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

// Disable all boxes

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable and clear all boxes

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("x", "o", "win");
    }
};

// Update scoreboard

const updateScore = () => {
    document.querySelector("#x-score").innerText = xScore;
    document.querySelector("#o-score").innerText = oScore;
    document.querySelector("#draw-score").innerText = drawScore;
};

// Show winner

const showWinner = (winner) => {

    msg.innerText = `Player ${winner} Wins!`;
    resultIcon.innerText = "🏆";

    statusText.innerText = `Player ${winner} Wins!`;

    statusText.style.color =
        winner === "X" ? "#22d3ee" : "#f472b6";

    if (winner === "X") {
        xScore++;
    } else {
        oScore++;
    }

    updateScore();
    disableBoxes();

    msgContainer.classList.remove("hide");
};

// Draw detection

const gameDraw = () => {
    msg.innerText = "It's a Draw!";
    resultIcon.innerText = "🤝";

    statusText.innerText = "Match Drawn!";
    statusText.style.color = "#fbbf24";

    drawScore++;

    updateScore();
    disableBoxes();

    msgContainer.classList.remove("hide");
};

// Winner detection

const checkWinner = () => {
    for (let pattern of winningCombos) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (
            pos1Val !== "" &&
            pos1Val === pos2Val &&
            pos2Val === pos3Val
        ) {

            for (let index of pattern) {
                boxes[index].classList.add("win");
            }

            showWinner(pos1Val);
            return true;
        }
    }

    return false;
};

// Reset scoreboard

scoreReset.addEventListener("click", () => {
    xScore = 0;
    oScore = 0;
    drawScore = 0;

    updateScore();
    resetGame();
});

// Button events

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
