const container = document.querySelector("#container");
const blackBtn = document.querySelector("#black");
const randomBtn = document.querySelector("#random");
const grid = document.querySelector("#grid");
const resizeBtn = document.querySelector("#resize");
const clearBtn = document.querySelector("#clear");

let randomOn = false;

function createGrid (d =16){
  grid.innerHTML = ""
  for(let i = 0; i < d; i++){
    const rowGrid = document.createElement("div");
    rowGrid.classList.add("row-grid");
    for(let j = 0; j < d; j++){
      const square = document.createElement("div");
      square.classList.add("square");
      rowGrid.appendChild(square)
    }
    grid.appendChild(rowGrid)
  }
}
createGrid()

blackBtn.addEventListener("click", () => {
  randomOn = false;
  blackBtn.style.border = "3px solid yellow";
  randomBtn.style.border = "2px solid gray";
});

randomBtn.addEventListener("click", () => {
  randomOn = true;
  blackBtn.style.border = "2px solid gray";
  randomBtn.style.border = "3px solid yellow";
});