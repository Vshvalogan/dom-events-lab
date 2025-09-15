/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');

/*-------------------------------- Variables --------------------------------*/

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const value = event.target.innerText;
    console.log(value); // testing log

    if (!isNaN(value) || value === ".") {
      handleNumber(value);
    } else if (["+", "-", "*", "/"].includes(value)) {
      handleOperator(value);
    } else if (value === "=") {
      calculate();
    } else if (value === "C") {
      clearCalculator();
    }

    updateDisplay();
  });
});

/*-------------------------------- Functions --------------------------------*/

function handleNumber(num) {
  if (currentInput === "0" || shouldReset) {
    currentInput = num;
    shouldReset = false;
  } else {
    currentInput += num;
  }
}

function handleOperator(op) {
  if (previousInput !== null && !shouldReset) {
    calculate();
  }
  operator = op;
  previousInput = currentInput;
  shouldReset = true;
}

function calculate() {
  if (operator === null || previousInput === null) return;

  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);
  let result = 0;

  switch (operator) {
    case "+": result = prev + curr; break;
    case "-": result = prev - curr; break;
    case "*": result = prev * curr; break;
    case "/": result = curr !== 0 ? prev / curr : "Error"; break;
  }

  currentInput = result.toString();
  operator = null;
  previousInput = null;
  shouldReset = true;
}

function clearCalculator() {
  currentInput = "0";
  previousInput = null;
  operator = null;
  shouldReset = false;
}

function updateDisplay() {
  display.innerText = currentInput;
}