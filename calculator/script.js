class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }

    delete() {
        if (this.currentOperand === 'Error' || this.currentOperand === 'NaN') {
            this.clear();
            return;
        }
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '' && operation !== '-') return; // Allow negative capability?
        
        // Handle basic chained operations
        if (this.currentOperand === '' && this.previousOperand !== '') {
            // Change operation
            this.operation = operation;
            return;
        }

        if (this.previousOperand !== '') {
            this.compute();
        }

        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    computeScientific(action) {
        let computation;
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;

        switch (action) {
            case 'sin':
                computation = Math.sin(current);
                break;
            case 'cos':
                computation = Math.cos(current);
                break;
            case 'tan':
                computation = Math.tan(current);
                break;
            case 'log':
                computation = Math.log10(current);
                break;
            case 'ln':
                computation = Math.log(current);
                break;
            case 'sqrt':
                if (current < 0) {
                    computation = "Error"; // Imaginary numbers not supported simplistic
                } else {
                    computation = Math.sqrt(current);
                }
                break;
            case 'pow':
                // Power is a binary operation, handle like standard math
                this.chooseOperation('^');
                return;
            case 'pi':
                this.currentOperand = Math.PI;
                this.shouldResetScreen = true; // behaves like typing a number
                return; 
            case 'e':
                this.currentOperand = Math.E;
                this.shouldResetScreen = true;
                return;
            case 'fact':
                if (current < 0) computation = "Error";
                else computation = this.factorial(current);
                break;
            default:
                return;
        }

        this.currentOperand = computation;
        this.shouldResetScreen = true;
        this.previousOperand = ''; // Clear previous for unary operations usually
    }

    factorial(n) {
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×': // using the visual symbol
            case '*':
                computation = prev * current;
                break;
            case '÷': // using the visual symbol
            case '/':
                if (current === 0) {
                    computation = 'Error';
                } else {
                    computation = prev / current;
                }
                break;
            case '%':
                 computation = prev % current;
                 break;
            case '^':
                computation = Math.pow(prev, current);
                break;
            default:
                return;
        }
        
        // Fix floating point precision
        if (typeof computation === 'number') {
            computation = Math.round(computation * 10000000000) / 10000000000;
        }
        
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }

    getDisplayNumber(number) {
        if (number === 'Error') return number;
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            this.previousOperandTextElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

const previousOperandTextElement = document.getElementById('previous-operand');
const currentOperandTextElement = document.getElementById('current-operand');

const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

// Event Delegation or Button Selectors
document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    })
});

document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const text = button.innerText;

        switch(action) {
            case 'clear':
                calculator.clear();
                break;
            case 'delete':
                calculator.delete();
                break;
            case 'calculate':
                calculator.compute();
                break;
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                calculator.chooseOperation(text); // Use text visual text?
                break;
            case 'sin':
            case 'cos':
            case 'tan':
            case 'log':
            case 'ln':
            case 'sqrt':
            case 'pow':
            case 'pi':
            case 'e':
            case 'fact':
                calculator.computeScientific(action);
                break;
            case 'percent':
                 // Can be interpreted as module or percent of
                 // Standard calc: % acts as /100 usually for a single number? 
                 // Professional scientific: mod. Let's do mod for now in compute, or /100 if unary.
                 // Let's treat as /100 unary for current operand
                 const curr = parseFloat(calculator.currentOperand);
                 if (!isNaN(curr)) {
                     calculator.currentOperand = curr / 100;
                     calculator.shouldResetScreen = true;
                 }
                break;
        }
        calculator.updateDisplay();
    })
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    let key = e.key;
    if (key >= '0' && key <= '9' || key === '.') {
        calculator.appendNumber(key);
    }
    if (key === '+') calculator.chooseOperation('+');
    if (key === '-') calculator.chooseOperation('-');
    if (key === '*' || key === 'x') calculator.chooseOperation('×');
    if (key === '/') calculator.chooseOperation('÷');
    if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculator.compute();
    }
    if (key === 'Backspace') calculator.delete();
    if (key === 'Escape') calculator.clear();
    
    calculator.updateDisplay();
});
