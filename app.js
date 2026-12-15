
const gameBoard = document.querySelector("#gameboard");
const infoDisplay = document.querySelector("#info");
const restartButton = document.querySelector("#restart");

const startCells = ["", "", "", "", "", "", "", "", "",];
let go = "circle";
let gameOver = false;

infoDisplay.textContent = "Circle goes first!";

function createBoard() {
    gameBoard.innerHTML = "";

    startCells.forEach((cell, index) => {
        const cellElement = document.createElement("div");

        cellElement.classList.add("square");
        cellElement.id = index;

        cellElement.addEventListener("click", addGo);

        gameBoard.append(cellElement);
    });
    
    const startStems = ["", "", "", "", "", "", "", "", "",];

let go = "circle";
let gameOver = false;

infoDisplay.textContent = "Circle goes first!";

function createBoard() {
    gameBoard.innerHTML = "";

    startStems.forEach((stem, index) => {
        const stemElement = document.createElement("div");

        stemElement.classList.add("cuadrado");
        stemElement.id = index;

        stemElement.addEventListener("click", addGo);

        gameBoard.append(stemElement);
    
    });
}

createBoard();

function addGo(e) {
    const goDisplay = document.createElement("div");

    if (gameOver || e.currentTarget.innerHTML !== "") {
        return;
    }

    goDisplay.classList.add(go);

    e.currentTarget.append(goDisplay);

    go = go === "circle" ? "cross" : "circle";

    infoDisplay.textContent =
        go === "circle" ? "Circle's turn!" : "Cross's turn!";

    checkScore();
}

function checkScore() {
    const allSquares = document.querySelectorAll(".square");

    const winningCombos = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    winningCombos.forEach(array => {
        const circleWins = array.every(index =>
            allSquares[index].firstChild?.classList.contains("circle")
        );

        const crossWins = array.every(index =>
            allSquares[index].firstChild?.classList.contains("cross")
        );

        if (circleWins || crossWins) {
            gameOver = true;

            infoDisplay.textContent = circleWins
                ? "Circle wins! 🎉"
                : "Cross wins! 🎉";
        }
    });

    if (!gameOver) {
        const allFilled = [...allSquares].every(square =>
            square.innerHTML !== ""
        );

        if (allFilled) {
            gameOver = true;
            infoDisplay.textContent = "It's a draw!";
        }
    }
}

restartButton.addEventListener("click", restartGame);

function restartGame() {
    startCells.fill("");

    go = "circle";
    gameOver = false;

    infoDisplay.textContent = "Circle goes first!";

    createBoard();
}
createBoard();

function addGo(e) {
    const goDisplay = document.createElement("div");

    if (gameOver || e.currentTarget.innerHTML !== "") {
        return;
    }

    goDisplay.classList.add(go);

    e.currentTarget.append(goDisplay);

    go = go === "circle" ? "cross" : "circle";

    infoDisplay.textContent =
        go === "circle" ? "Circle's turn!" : "Cross's turn!";

    checkScore();
}

function checkScore() {
    const allCuadrados= document.querySelectorAll(".cuadrado");

    const winningCombos = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    winningCombos.forEach(array => {
        const circleWins = array.every(index =>
            allCuadrados[index].firstChild?.classList.contains("circle")
        );

        const crossWins = array.every(index =>
            allCuadrados[index].firstChild?.classList.contains("cross")
        );

        if (circleWins || crossWins) {
            gameOver = true;

            infoDisplay.textContent = circleWins
                ? "Circle wins! 🎉"
                : "Cross wins! 🎉";
        }
    });

    if (!gameOver) {
        const allFilled = [...allCuadrados].every(cuadrado =>
            cuadrado.innerHTML !== ""
        );

        if (allFilled) {
            gameOver = true;
            infoDisplay.textContent = "It's a draw!";
        }
    }
}

restartButton.addEventListener("click", restartGame);

function restartGame() {
    startStem.fill("");

    go = "circle";
    gameOver = false;

    infoDisplay.textContent = "Circle goes first!";

    createBoard();
}
