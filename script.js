// DOM Selection
const display = document.getElementById('display');
const clearBtn = document.getElementById('clear');
const equalsBtn = document.getElementById('equals');
const operatorBtns = document.querySelectorAll('.operator');
const operationBtns = document.querySelectorAll('.operation');

// State
let currentInput = '';
let previousInput = '';
let operation = null;

// Event Listeners
operatorBtns.forEach(btn => {
    btn.addEventListener('click', () => appendNumber(btn.dataset.value));
});

operationBtns.forEach(btn => {
    btn.addEventListener('click', () => setOperation(btn.dataset.value));
});

equalsBtn.addEventListener('click', calculate);
clearBtn.addEventListener('click', clearDisplay);

// Functions
function appendNumber(num) {
    if (num === '.' && currentInput.includes('.')) return;
    currentInput += num;
    updateDisplay();
}

function setOperation(op) {
    if (currentInput === '') return;
    if (previousInput !== '') calculate();
    operation = op;
    previousInput = currentInput;
    currentInput = '';
}

function calculate() {
    if (!operation || currentInput === '' || previousInput === '') return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = current !== 0 ? prev / current : 0;
            break;
        default:
            return;
    }
    
    currentInput = result.toString();
    operation = null;
    previousInput = '';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operation = null;
    updateDisplay();
}

function updateDisplay() {
    display.value = currentInput;
}