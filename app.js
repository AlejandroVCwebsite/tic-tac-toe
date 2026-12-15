const gameBoard = document.querySelector("#gameboard");
const infoDisplay = document.querySelector("#info");
const restartButton = document.querySelector("#restart");

const numberOfBoards = 9;

let boards = [];

// Winning combinations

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

// Create all nine boards

function createBoard() {

    gameBoard.innerHTML = "";
    boards = [];

    for (let i = 0; i < numberOfBoards; i++) {

        const boardContainer = document.createElement("div");
        boardContainer.classList.add("board-container");

        const smallBoard = document.createElement("div");
        smallBoard.classList.add("small-board");

        const status = document.createElement("p");
        status.classList.add("board-status");

        status.textContent = "Circle's turn!";

        const boardData = {
            squares: [],
            turn: "circle",
            gameOver: false,
            status: status
        };

        // Create nine squares inside each board

        for (let j = 0; j < 9; j++) {

            const square = document.createElement("div");

            square.classList.add("square");

            square.addEventListener("click", function() {
                addGo(square, boardData);
            });

            smallBoard.appendChild(square);

            boardData.squares.push(square);
        }

        boardContainer.appendChild(smallBoard);
        boardContainer.appendChild(status);

        gameBoard.appendChild(boardContainer);

        boards.push(boardData);
    }

    infoDisplay.textContent = "Circle goes first on every board!";
}

// Add Circle or Cross

function addGo(square, boardData) {

    if (boardData.gameOver || square.innerHTML !== "") {
        return;
    }

    const goDisplay = document.createElement("div");

    goDisplay.classList.add(boardData.turn);

    square.appendChild(goDisplay);

    // Check for a winner before changing turns

    if (checkScore(boardData)) {
        return;
    }

    // Change player

    boardData.turn =
        boardData.turn === "circle" ? "cross" : "circle";

    boardData.status.textContent =
        boardData.turn === "circle"
            ? "Circle's turn!"
            : "Cross's turn!";

    updateOverallInfo();
}

// Check for a winner or draw

function checkScore(boardData) {

    for (const combo of winningCombos) {

        const circleWins = combo.every(index =>
            boardData.squares[index]
                .firstChild?.classList.contains("circle")
        );

        const crossWins = combo.every(index =>
            boardData.squares[index]
                .firstChild?.classList.contains("cross")
        );

        if (circleWins || crossWins) {

            boardData.gameOver = true;

            boardData.status.textContent = circleWins
                ? "Circle wins! 🎉"
                : "Cross wins! 🎉";

            updateOverallInfo();

            return true;
        }
    }

    // Check for a draw

    const allFilled = boardData.squares.every(square =>
        square.innerHTML !== ""
    );

    if (allFilled) {

        boardData.gameOver = true;

        boardData.status.textContent = "It's a draw!";

        updateOverallInfo();

        return true;
    }

    return false;
}

// Update the overall game information

function updateOverallInfo() {

    const finishedBoards = boards.filter(board =>
        board.gameOver
    ).length;

    if (finishedBoards === 9) {

        infoDisplay.textContent = "All nine games are finished! 🎉";

    } else {

        infoDisplay.textContent =
            `${finishedBoards} of 9 boards finished.`;
    }
}

// Restart all nine games

function restartGame() {

    createBoard();

}

// Restart button

restartButton.addEventListener("click", restartGame);

// Start the game

createBoard();
