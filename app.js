const display = document.getElementById('display');

function appendNumber(number) {
  display.value += number;
}


function clear() {
  display.value = '';
}

function calculate() {
  display.value = eval(display.value);
}