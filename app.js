
const gameBoard = document.querySelector("#gameboard");
const infoDisplay = document.querySelector("#info");
const restartButton = document.querySelector("#restart");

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

let boards = [];
let currentPlayer = "circle";
let activeBoard = null;
let gameOver = false;


// CREATE ALL NINE BOARDS

function createBoard() {

    gameBoard.innerHTML = "";
    boards = [];

    currentPlayer = "circle";
    activeBoard = null;
    gameOver = false;

    for (let i = 0; i < 9; i++) {

        const smallBoard = document.createElement("div");

        smallBoard.classList.add("small-board");

        const boardData = {
            element: smallBoard,
            squares: [],
            winner: null,
            isDraw: false
        };

        // Create nine squares inside each small board

        for (let j = 0; j < 9; j++) {

            const square = document.createElement("div");

            square.classList.add("square");

            square.addEventListener("click", () => {
                addGo(i, j);
            });

            smallBoard.appendChild(square);

            boardData.squares.push(square);
        }

        gameBoard.appendChild(smallBoard);

        boards.push(boardData);
    }

    updateBoardHighlights();
    updateInfo();
}


// PLAY A MOVE

function addGo(boardIndex, squareIndex) {

    if (gameOver) return;

    const board = boards[boardIndex];

    // Cannot play in a completed board

    if (board.winner || board.isDraw) return;

    // Must play in the highlighted board

    if (activeBoard !== null && boardIndex !== activeBoard) {
        return;
    }

    const square = board.squares[squareIndex];

    // Cannot play in an occupied square

    if (square.innerHTML !== "") return;

    // Place Circle or Cross

    const goDisplay = document.createElement("div");

    goDisplay.classList.add(currentPlayer);

    square.appendChild(goDisplay);

    // Check whether the small board has been won

    checkSmallBoard(board);

    // Check whether the entire game has been won

    if (checkUltimateWinner()) {

        gameOver = true;

        infoDisplay.textContent =
            currentPlayer === "circle"
                ? "Circle wins Ultimate Tic Tac Toe! 🎉"
                : "Cross wins Ultimate Tic Tac Toe! 🎉";

        updateBoardHighlights();

        return;
    }

    // Check whether all nine boards are finished

    const allBoardsFinished = boards.every(board =>
        board.winner !== null || board.isDraw
    );

    if (allBoardsFinished) {

        gameOver = true;

        infoDisplay.textContent =
            "Ultimate Tic Tac Toe is a draw!";

        updateBoardHighlights();

        return;
    }

    // Switch players

    currentPlayer =
        currentPlayer === "circle" ? "cross" : "circle";

    // The square played determines the next board

    // If that board is already finished,
    // the next player can choose any available board.

    if (boards[squareIndex].winner !== null ||
        boards[squareIndex].isDraw) {

        activeBoard = null;

    } else {

        activeBoard = squareIndex;

    }

    updateBoardHighlights();
    updateInfo();
}


// CHECK SMALL BOARD FOR A WIN OR DRAW

function checkSmallBoard(board) {

    for (const combo of winningCombos) {

        const circleWins = combo.every(index =>
            board.squares[index]
                .firstChild?.classList.contains("circle")
        );

        const crossWins = combo.every(index =>
            board.squares[index]
                .firstChild?.classList.contains("cross")
        );

        if (circleWins) {

            board.winner = "circle";

            board.element.classList.add("won-circle");

            return;
        }

        if (crossWins) {

            board.winner = "cross";

            board.element.classList.add("won-cross");

            return;
        }
    }

    // Check for a draw

    const allFilled = board.squares.every(square =>
        square.innerHTML !== ""
    );

    if (allFilled) {

        board.isDraw = true;

        board.element.classList.add("won-draw");
    }
}


// CHECK THE GIANT BOARD FOR A WIN

function checkUltimateWinner() {

    for (const combo of winningCombos) {

        const circleWins = combo.every(index =>
            boards[index].winner === "circle"
        );

        const crossWins = combo.every(index =>
            boards[index].winner === "cross"
        );

        if (circleWins || crossWins) {

            return true;
        }
    }

    return false;
}


// HIGHLIGHT THE BOARD THAT MUST BE PLAYED IN

function updateBoardHighlights() {

    boards.forEach((board, index) => {

        board.element.classList.remove("active-board");

        if (gameOver) return;

        const finished = board.winner !== null || board.isDraw;

        if (finished) return;

        if (activeBoard === null || activeBoard === index) {

            board.element.classList.add("active-board");

        }
    });
}


// UPDATE THE GAME INFORMATION

function updateInfo() {

    const playerName =
        currentPlayer === "circle" ? "Circle" : "Cross";

    if (activeBoard === null) {

        infoDisplay.textContent =
            `${playerName}'s turn! Choose any available board.`;

    } else {

        infoDisplay.textContent =
            `${playerName}'s turn! Play in board ${activeBoard + 1}.`;
    }
}


// RESTART THE GAME

function restartGame() {

    createBoard();

}


// RESTART BUTTON

restartButton.addEventListener("click", restartGame);


// START GAME

createBoard();
