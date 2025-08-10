const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');
let current = '';
let resultDisplayed = false;

const operators = {
  '÷': '/',
  '×': '*',
  '−': '-',
  '+': '+',
};

function updateDisplay(value) {
  display.value = value;
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.textContent;

    if (val === 'C') {
      current = '';
      updateDisplay('');
    } else if (val === '=') {
      try {
        // Sanitize and calculate
        let toEval = current.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-');
        if (toEval.trim() === '') return;
        let evalResult = eval(toEval);
        updateDisplay(evalResult);
        current = evalResult.toString();
        resultDisplayed = true;
      } catch {
        updateDisplay('Error');
        current = '';
      }
    } else {
      if (resultDisplayed && !Object.keys(operators).includes(val)) {
        // Start fresh after result if entering a number/dot
        current = '';
        resultDisplayed = false;
      }
      current += val;
      updateDisplay(current);
    }
  });
});

// BONUS: Keyboard input support
window.addEventListener('keydown', e => {
  let key = e.key;

  if (/\d/.test(key) || key === '.') {
    current += key;
    updateDisplay(current);
  } else if (['+', '-', '*', '/'].includes(key)) {
    let op = key === '*' ? '×' : key === '/' ? '÷' : key === '-' ? '−' : '+';
    current += op;
    updateDisplay(current);
  } else if (key === 'Enter' || key === '=') {
    document.getElementById('equals').click();
  } else if (key === 'Backspace') {
    current = current.slice(0, -1);
    updateDisplay(current);
  } else if (key === 'c' || key === 'C') {
    current = '';
    updateDisplay('');
  }
});
