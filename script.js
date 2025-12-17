const container = document.querySelector("#container");
const resetBtn = document.querySelector("#reset");
let rowDiv, squareDiv;
let size = 16;
let gap;

resetBtn.addEventListener("click", () => {
  size = +prompt("Please give a size");
  createSquare();
});

function createSquare(){
  gap = `${Math.round(size*-0.095+11.52)}px`
  container.style.gap = gap;

  container.replaceChildren();
  for(let rowCounter = 0; rowCounter<size; rowCounter++){
    rowDiv = document.createElement("div");
    rowDiv.classList.add("row");
    rowDiv.style.gap = gap;
    container.appendChild(rowDiv);
    for(let columnCounter = 0; columnCounter<size; columnCounter++){
      squareDiv = document.createElement("div");
      squareDiv.classList.add("square");
      rowDiv.appendChild(squareDiv);

      squareDiv.addEventListener("mouseover", (e) => {
        e.target.classList.add("coloured");
      });
    }
  }
}

createSquare();