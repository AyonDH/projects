// Function to clear the calculator display
function clearDisplay() {
    const previousOperand = document.querySelector('.previous-operand');
    const currentOperand = document.querySelector('.current-operand');

    if (previousOperand) previousOperand.textContent = '';
    if (currentOperand) currentOperand.textContent = '';
}

document.querySelector('.span-two').addEventListener('click', clearDisplay);

function handleNumberClick(event) {
    const currentOperand = document.querySelector('.current-operand');
    if (currentOperand) {
        currentOperand.textContent += event.target.textContent;
    }
}

const numberButtons = document.querySelectorAll('.buttons button:not(.operator):not(.span-two)');
numberButtons.forEach(button => {
    button.addEventListener('click', handleNumberClick);
});

function handleOperatorClick(event) {
    const previousOperand = document.querySelector('.previous-operand');
    const currentOperand = document.querySelector('.current-operand');
    const operator = event.target.textContent;

    if (currentOperand && currentOperand.textContent !== '') {
        if (previousOperand && previousOperand.textContent !== '') {
            // If there's already a previous operand, perform the calculation first
            calculate();
        }
        previousOperand.textContent = currentOperand.textContent + ' ' + operator;
        currentOperand.textContent = '';
    }
}

// Function to perform the calculation
function calculate() {
    const previousOperand = document.querySelector('.previous-operand');
    const currentOperand = document.querySelector('.current-operand');

    if (previousOperand && currentOperand && previousOperand.textContent !== '') {
        const [prevValue, operator] = previousOperand.textContent.split(' ');
        const currValue = currentOperand.textContent;

        let result;
        switch (operator) {
            case '+':
                result = parseFloat(prevValue) + parseFloat(currValue);
                break;
            case '-':
                result = parseFloat(prevValue) - parseFloat(currValue);
                break;
            case '*':
                result = parseFloat(prevValue) * parseFloat(currValue);
                break;
            case '÷':
                result = currValue === '0' ? 'Error' : parseFloat(prevValue) / parseFloat(currValue);
                break;
            default:
                return;
        }

        currentOperand.textContent = isNaN(result) ? 'Error' : result;
        previousOperand.textContent = '';
    }
}

// Add event listeners to operator buttons
const operatorButtons = document.querySelectorAll('.buttons button.operator');
operatorButtons.forEach(button => {
    button.addEventListener('click', handleOperatorClick);
});

// Add event listener to equals button
const equalsButton = document.querySelector('.buttons button.span-two:last-child');
if (equalsButton) {
    equalsButton.addEventListener('click', calculate);
}

// Function to handle DEL button
function deleteLastCharacter() {
    const currentOperand = document.querySelector('.current-operand');
    if (currentOperand && currentOperand.textContent !== '') {
        currentOperand.textContent = currentOperand.textContent.slice(0, -1);
    }
}

// Add event listener to DEL button
const deleteButton = document.querySelector('.buttons button:nth-child(2)');
if (deleteButton) {
    deleteButton.addEventListener('click', deleteLastCharacter);
}
