const fromBase = document.getElementById('fromBase');
const toBase   = document.getElementById('toBase');
const inputNum = document.getElementById('inputNumber');
const convertBtn = document.getElementById('convertBtn');
const resultBox = document.getElementById('resultBox');
const errorBox  = document.getElementById('error');
const historyList = document.getElementById('historyList');

// Update placeholder based on 'fromBase'
function updatePlaceholder() {
  const examples = {
    2: "e.g. 101010",
    8: "e.g. 17",
    10:"e.g. 42",
    16:"e.g. 2F"
  };
  inputNum.placeholder = `Enter number (${examples[fromBase.value]})`;
}
fromBase.addEventListener('change', updatePlaceholder);
updatePlaceholder();

convertBtn.addEventListener('click', () => {
  const value = inputNum.value.trim().toUpperCase();
  const from  = parseInt(fromBase.value);
  const to    = parseInt(toBase.value);

  // Validate input
  if (!isValid(value, from)) {
    showError(`Invalid input for base ${from}`);
    return;
  }

  try {
    const decimalValue = parseInt(value, from);
    const converted = decimalValue.toString(to).toUpperCase();
    showResult(`${value} (base ${from}) → ${converted} (base ${to})`);
  } catch (e) {
    showError("Conversion failed.");
  }
});

function showResult(msg){
  errorBox.classList.add('hidden');
  resultBox.textContent = msg;
  resultBox.classList.remove('hidden');

  // Add to history
  const li = document.createElement('li');
  li.textContent = msg;
  historyList.prepend(li);
}

function showError(msg){
  resultBox.classList.add('hidden');
  errorBox.textContent = msg;
  errorBox.classList.remove('hidden');
}

function isValid(str, base){
  const regexMap = {
    2: /^[01]+$/i,
    8: /^[0-7]+$/i,
    10:/^[0-9]+$/i,
    16:/^[0-9A-F]+$/i
  };
  return regexMap[base].test(str);
}
