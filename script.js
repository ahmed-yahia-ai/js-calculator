let expression = '';
let justCalculated = false;

const display = document.getElementById('result');
const exprDisplay = document.getElementById('expression');

function append(value) {
  if (justCalculated && !isNaN(value)) {
    expression = '';
    justCalculated = false;
  }
  if (justCalculated && (value === '+' || value === '-' || value === '*' || value === '/')) {
    justCalculated = false;
  }

  // Prevent double operators
  const operators = ['+', '-', '*', '/'];
  const lastChar = expression.slice(-1);
  if (operators.includes(value) && operators.includes(lastChar)) {
    expression = expression.slice(0, -1);
  }

  // Prevent multiple dots in same number
  if (value === '.') {
    const parts = expression.split(/[\+\-\*\/]/);
    if (parts[parts.length - 1].includes('.')) return;
  }

  expression += value;
  updateDisplay();
}

function calculate() {
  if (!expression) return;
  try {
    exprDisplay.textContent = expression + ' =';
    const result = Function('"use strict"; return (' + expression + ')')();
    const rounded = Math.round(result * 1e10) / 1e10;
    display.textContent = rounded;
    expression = String(rounded);
    justCalculated = true;
  } catch {
    display.textContent = 'Error';
    expression = '';
  }
}

function clearAll() {
  expression = '';
  display.textContent = '0';
  exprDisplay.textContent = '';
  justCalculated = false;
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function toggleSign() {
  if (!expression) return;
  if (expression.startsWith('-')) {
    expression = expression.slice(1);
  } else {
    expression = '-' + expression;
  }
  updateDisplay();
}

function updateDisplay() {
  if (!expression) {
    display.textContent = '0';
    exprDisplay.textContent = '';
  } else {
    display.textContent = expression
      .replace(/\*/g, '×')
      .replace(/\//g, '÷')
      .replace(/-/g, '−');
    exprDisplay.textContent = '';
  }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') append(e.key);
  else if (e.key === '+') append('+');
  else if (e.key === '-') append('-');
  else if (e.key === '*') append('*');
  else if (e.key === '/') { e.preventDefault(); append('/'); }
  else if (e.key === '.') append('.');
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearAll();
});
