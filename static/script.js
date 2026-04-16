const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
            currentInput = '';
            display.value = '';
        } else if (value === '=') {
            calculate();
        } else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});

async function calculate() {
    try {
        const response = await fetch('/api/calc', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ expression: currentInput }),
        });

        const data = await response.json();

        if (response.ok) {
            display.value = data.result;
            currentInput = data.result.toString();
        } else {
            display.value = 'Error';
            currentInput = '';
        }
    } catch (error) {
        display.value = 'Error';
        currentInput = '';
    }
}