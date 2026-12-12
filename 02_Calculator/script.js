const display = document.getElementById("display");
const expression = document.getElementById("expression");
let current = "0";
let stored = null;
let operator = null;
let waitingForOperand = false;

function update() { display.textContent = current; }
function inputDigit(digit) {
  if (waitingForOperand) { current = digit; waitingForOperand = false; }
  else current = current === "0" ? digit : current + digit;
  update();
}
function inputDecimal() {
  if (waitingForOperand) { current = "0."; waitingForOperand = false; }
  else if (!current.includes(".")) current += ".";
  update();
}
function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b === 0 ? "Error" : a / b;
  if (op === "%") return a % b;
  return b;
}
function chooseOperator(nextOperator) {
  const inputValue = Number(current);
  if (operator && !waitingForOperand) {
    const result = calculate(stored, inputValue, operator);
    if (result === "Error" || !Number.isFinite(result)) { current = "Error"; stored = null; operator = null; update(); return; }
    current = String(Number(result.toPrecision(12)));
    update();
  } else stored = inputValue;
  waitingForOperand = true;
  operator = nextOperator;
  expression.textContent = `${stored} ${operator}`;
}
function equals() {
  if (!operator || stored === null) return;
  const result = calculate(stored, Number(current), operator);
  expression.textContent = `${stored} ${operator} ${current} =`;
  current = result === "Error" ? "Error" : String(Number(result.toPrecision(12)));
  stored = null; operator = null; waitingForOperand = true; update();
}
function clear() { current = "0"; stored = null; operator = null; waitingForOperand = false; expression.textContent = ""; update(); }
function removeLast() { if (waitingForOperand || current === "Error") { current = "0"; waitingForOperand = false; } else current = current.length > 1 ? current.slice(0,-1) : "0"; update(); }

document.querySelector(".keys").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.value !== undefined) {
    const value = button.dataset.value;
    if (/^\d$/.test(value)) inputDigit(value);
    else if (value === ".") inputDecimal();
    else chooseOperator(value);
  }
  if (button.dataset.action === "clear") clear();
  if (button.dataset.action === "delete") removeLast();
  if (button.dataset.action === "equals") equals();
});
document.addEventListener("keydown", event => {
  if (/^\d$/.test(event.key)) inputDigit(event.key);
  else if (event.key === ".") inputDecimal();
  else if (["+", "-", "*", "/", "%"].includes(event.key)) chooseOperator(event.key);
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); equals(); }
  else if (event.key === "Backspace") removeLast();
  else if (event.key === "Escape") clear();
});
