
const numberButtons = document.querySelectorAll('.number');
const operationButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');

let num1 = null;
let num2 = null;
let operation = null;
let result = null;
let value = null;

const display = document.querySelector('.display');
display.textContent = '0';

numberButtons.forEach((number) => {
  number.addEventListener('click', (event) => {
    value = event.target.textContent;
    console.log(event.target.textContent);

    if (display.textContent === '0') {
      display.textContent = value;
    } else {
      display.textContent = display.textContent + value;
    }
  })
})

operationButtons.forEach((number) => {
  number.addEventListener('click', (event) => {
    value = event.target.textContent;
  console.log(event.target.textContent);
  if (value === 'C') {
    display.textContent = '0';
    num1 = null;
    num2 = null;
    operation = null;
    result = null;
    return;
  }
  else if (result !== null) {
  num1 = result;
} else {
  num1 = Number(display.textContent);
}
  operation = value;
  display.textContent = '0';
})
})

function forEqualsButton() {
  num2 = Number(display.textContent);
  if (num1 === null || num2 === null || operation === null) 
    return;
  if (operation === '+')
    result = num1 + num2;
  else if (operation === '-')
    result = num1 - num2;
  else if (operation === '*')
    result = num1 * num2;
  else if (operation === '/')
    result = num1 / num2;

  console.log('Result:', result);

  display.textContent = result;
  num1 = result;
  num2 = null;
  operation = null;
}

equalsButton.addEventListener('click', forEqualsButton);