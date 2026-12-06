function add(a, b) {
    return a + b
};

function subtract(a, b) {
    return a - b
};

function multiply(a, b) {
    return a * b
};

function divide(a, b) {
    if (b === 0 || Number.isNaN(a) || Number.isNaN(b)) {
        return "Invalid operation";
    } else {
        return a / b;
    }
}

function operate(op, a, b) {
    if (op === "+") {
        return add(a, b)
    } else if (op === "-") {
        return subtract(a, b)
    } else if (op === "*") {
        return multiply(a, b)
    } else if (op === "/") {
        return divide(a, b)
    } else {
        return "Invalid operator";
    }
};

const display = document.querySelector("#display");
const numpad = document.querySelectorAll("#num-buttons button:not(#decimal-button)");
const clearBtn = document.querySelector("#clear-button");
const backspaceBtn = document.querySelector("#backspace-button");
const decimalBtn = document.querySelector("#decimal-button");
const equalBtn = document.querySelector("#equal-button");

numpad.forEach((button) => {
    button.addEventListener("click", () => {

        if (calculationFinished) {
            display.textContent = "";
            calculationFinished = false;
            firstOperand = null;
            operator = null;
        }

        display.append(button.textContent);
        display.scrollLeft = display.scrollWidth;

    });
});

clearBtn.addEventListener("click", () => {
    display.textContent = "";
    display.scrollLeft = 0;
    firstOperand = null;
    operator = null;
    calculationFinished = false;
});

backspaceBtn.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0, -1);
})

decimalBtn.addEventListener("click", () => {
        if (calculationFinished) {
        display.textContent = "0.";
        calculationFinished = false;
        firstOperand = null;
        operator = null;
        return;
    }
    if (display.textContent.includes(".")) {
        return;
    } else if (display.textContent === "") {
        display.textContent = "0."
    } else {
        display.append(decimalBtn.textContent)
    }
})

// calc



const operatorBtns = document.querySelectorAll("#op-buttons button");

let firstOperand = null;
let operator = null;
let calculationFinished = false;

operatorBtns.forEach((button) => {
    button.addEventListener("click", () => {

        if (display.textContent === "" && firstOperand === null) {
            return;
        }

        // Continue from the previous result
        if (calculationFinished) {
            firstOperand = display.textContent;
            operator = button.dataset.operator;
            display.textContent = "";
            calculationFinished = false;
            return;
        }

        // Handle chained calculations
        if (firstOperand !== null && operator !== null && display.textContent !== "") {

            const secondOperand = Number(display.textContent);

            let result = operate(operator, Number(firstOperand), secondOperand);

            if (typeof result === "number" && Number.isFinite(result)) {
                result = Number(result.toFixed(8));
            }

            display.textContent = result;
            firstOperand = result;

        } else if (firstOperand === null) {
            firstOperand = display.textContent;
        }

        operator = button.dataset.operator;
        display.textContent = "";

    });
});

equalBtn.addEventListener("click", () => {

    if (firstOperand === null || operator === null || display.textContent === "") {
    return;

    }
    let secondOperand = display.textContent;

    const numberA = Number(firstOperand)
    const numberB = Number(secondOperand)

    let result = operate(operator, numberA, numberB);

    if (typeof result === "number" && Number.isFinite(result)) {
    result = Number(result.toFixed(8));
    }

    display.textContent = result;
    calculationFinished = true;
});

