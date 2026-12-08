const gameBoard = document.querySelector("#gameboar")
const infoDisplay = document.querySelector("#info")
const startCells = ["", "", "","", "", "","", "", ""]

infoDisplay.textContent = "circle gose first"

function createBoard() {
  startCell.forEach((cell,index) => {
    const cellElement = document.createElement("div")
    cellElement.classList.add("square")
    gameBoard.append(cellElement)
  })
}
createBpard()



    
