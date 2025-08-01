// Calculator state
let currentInput = '0';
let operator = null;
let waitingForNewInput = false;
let firstNumber = null;
let calculationHistory = [];

// DOM elements
const display = document.getElementById('display');
const operationDisplay = document.getElementById('operation-display');
const errorMessage = document.getElementById('error-message');

// Initialize calculator
document.addEventListener('DOMContentLoaded', function() {
    updateDisplay();
    
    // Add keyboard support
    document.addEventListener('keydown', handleKeyboard);
});

// Display functions
function updateDisplay() {
    display.value = currentInput;
}

function updateOperationDisplay(text) {
    operationDisplay.textContent = text;
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 3000);
}

// Number input functions
function appendNumber(digit) {
    if (waitingForNewInput) {
        currentInput = digit;
        waitingForNewInput = false;
    } else {
        currentInput = currentInput === '0' ? digit : currentInput + digit;
    }
    updateDisplay();
}

function appendDecimal() {
    if (waitingForNewInput) {
        currentInput = '0.';
        waitingForNewInput = false;
    } else if (currentInput.indexOf('.') === -1) {
        currentInput += '.';
    }
    updateDisplay();
}

// Clear functions
function clearAll() {
    currentInput = '0';
    operator = null;
    firstNumber = null;
    waitingForNewInput = false;
    updateDisplay();
    updateOperationDisplay('');
}

function clearEntry() {
    currentInput = '0';
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

// Operation functions
function setOperation(op) {
    if (firstNumber === null) {
        firstNumber = parseFloat(currentInput);
    } else if (operator && !waitingForNewInput) {
        const result = performCalculation();
        if (result !== null) {
            currentInput = result.toString();
            firstNumber = result;
        }
    }
    
    operator = op;
    waitingForNewInput = true;
    
    // Update operation display
    const symbols = {
        'add': '+',
        'subtract': '−',
        'multiply': '×',
        'divide': '÷',
        'power': '^',
        'sqrt': '√',
        'percentage': '%'
    };
    
    if (op === 'sqrt') {
        updateOperationDisplay(`√(${firstNumber})`);
    } else {
        updateOperationDisplay(`${firstNumber} ${symbols[op] || op}`);
    }
    
    updateDisplay();
}

function toggleSign() {
    if (currentInput !== '0') {
        currentInput = currentInput.startsWith('-') 
            ? currentInput.substring(1) 
            : '-' + currentInput;
        updateDisplay();
    }
}

// Calculation functions
async function calculate() {
    if (operator && firstNumber !== null) {
        const result = await performCalculation();
        if (result !== null) {
            // Add to history
            const calculation = {
                expression: getExpressionString(),
                result: result,
                timestamp: new Date().toLocaleString()
            };
            calculationHistory.unshift(calculation);
            
            currentInput = result.toString();
            operator = null;
            firstNumber = null;
            waitingForNewInput = true;
            updateOperationDisplay('');
            updateDisplay();
        }
    }
}

async function performCalculation() {
    if (operator === null || firstNumber === null) return null;
    
    const secondNumber = parseFloat(currentInput);
    
    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                operation: operator,
                num1: firstNumber,
                num2: operator === 'sqrt' ? null : secondNumber
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            return data.result;
        } else {
            showError(data.error || 'Calculation error');
            return null;
        }
    } catch (error) {
        showError('Network error. Please try again.');
        return null;
    }
}

function getExpressionString() {
    const symbols = {
        'add': '+',
        'subtract': '−',
        'multiply': '×',
        'divide': '÷',
        'power': '^',
        'sqrt': '√',
        'percentage': '%'
    };
    
    if (operator === 'sqrt') {
        return `√(${firstNumber})`;
    } else {
        return `${firstNumber} ${symbols[operator] || operator} ${currentInput}`;
    }
}

// History functions
function showHistory() {
    const modal = document.getElementById('history-modal');
    const historyList = document.getElementById('history-list');
    
    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<p>No calculations yet.</p>';
    } else {
        historyList.innerHTML = calculationHistory
            .map(calc => `
                <div class="history-item">
                    <div>${calc.expression} = ${calc.result}</div>
                    <small style="color: #666;">${calc.timestamp}</small>
                </div>
            `).join('');
    }
    
    modal.style.display = 'block';
}

function closeHistory() {
    document.getElementById('history-modal').style.display = 'none';
}

// Keyboard support
function handleKeyboard(event) {
    const key = event.key;
    
    // Prevent default for calculator keys
    if ('0123456789+-*/.='.includes(key) || key === 'Enter' || key === 'Escape' || key === 'Backspace') {
        event.preventDefault();
    }
    
    if ('0123456789'.includes(key)) {
        appendNumber(key);
    } else if (key === '.') {
        appendDecimal();
    } else if (key === '+') {
        setOperation('add');
    } else if (key === '-') {
        setOperation('subtract');
    } else if (key === '*') {
        setOperation('multiply');
    } else if (key === '/') {
        setOperation('divide');
    } else if (key === '=' || key === 'Enter') {
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        deleteLast();
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('history-modal');
    if (event.target === modal) {
        closeHistory();
    }
} 