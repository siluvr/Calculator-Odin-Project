const divContainer = document.querySelector("#container");
const btn = document.querySelector("#btn");

function btnClicked () {
    const input = prompt("choose grid size between 1 & 100");

    if (input === null) {
        return;
    };

    let size = Math.floor(input)

    while (Number.isNaN(size) || size > 100 || size <= 0) {
        const newInput = prompt("enter a valid number between 1 & 100");

        if (newInput === null) {
            return;
        }

        size = Math.floor(newInput)
    };
    
    divContainer.replaceChildren();

    const divWidth = divContainer.clientWidth;
    const divHeight = divContainer.clientHeight;

    const squareWidth = divWidth / size;
    const squareHeight = divHeight / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.style.width = `${squareWidth}px`;
        square.style.height = `${squareHeight}px`;
        square.addEventListener("mouseover", () => {
        square.style.backgroundColor = "black";
        });
        divContainer.append(square);
        
    };

};

btn.addEventListener("click", btnClicked);

const clearBtn = document.querySelector("#clear-btn");

clearBtn.addEventListener("click", () => {
    const squares = divContainer.querySelectorAll("div");

    squares.forEach((square) => {
        square.style.backgroundColor = "";
    });
});
