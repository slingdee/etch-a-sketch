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

resizeBtn.addEventListener("click", () => {
  const input = prompt("Enter a number from 1 - 100 for your custom grid in pixels");
  const d = Number(input);
  if(input === null || input.length === 0 || !Number.isInteger(d) || d < 1 || d > 100 ){
    return
  }
   createGrid(d)
})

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

grid.addEventListener("mouseover", (e) => {
  if(e.target.classList[0] === "square"){
      let r = Math.floor(Math.random() * 256);
      let g = Math.floor(Math.random() * 256);
      let b = Math.floor(Math.random() * 256);

      e.target.style.backgroundColor = randomOn ? `rgb(${r}, ${g}, ${b})` : "black";
      e.target.style.borderColor = randomOn ? `rgb(${r}, ${g}, ${b})` : "black";
  }
})

clearBtn.addEventListener("click", () => {
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.style.backgroundColor = "white";
    square.style.borderColor = "rgb(232 ,232, 232)";
  });

})
