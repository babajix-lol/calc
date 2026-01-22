const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let previousInput = '';
let operator = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value >= '0' && value <= '9') {
            currentInput += value;
            display.textContent = currentInput;
        } else if (value === '.') {
            if (!currentInput.includes('.')) {
                currentInput += value;
                display.textContent = currentInput;
            }
        } else if (value === 'AC') {
            currentInput = '';
            previousInput = '';
            operator = null;
            display.textContent = '0';
        } else if (value === '+/-') {
            if (currentInput) {
                currentInput = (parseFloat(currentInput) * -1).toString();
                display.textContent = currentInput;
            }
        } else if (value === '%') {
            if (currentInput) {
                currentInput = (parseFloat(currentInput) / 100).toString();
                display.textContent = currentInput;
            }
        } else if (['+', '−', '×', '÷'].includes(value)) {
            if (currentInput || previousInput) {
                if (previousInput && currentInput && operator) {
                    calculate();
                }
                operator = value;
                previousInput = currentInput || previousInput;
                currentInput = '';
            }
        } else if (value === '=') {
            if (previousInput && currentInput && operator) {
                calculate();
                operator = null;
            }
        }
    });
});

function calculate() {
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '−':
            result = prev - curr;
            break;
        case '×':
            result = prev * curr;
            break;
        case '÷':
            result = prev / curr;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    display.textContent = currentInput;
    previousInput = '';
}
