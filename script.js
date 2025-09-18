// Get result input box
let result = document.getElementById("result");

// Append value to result
function appendToResult(value) {
  result.value += value;
}

// Clear all
function clearResult() {
  result.value = "";
}

// Delete last character
function deleteLast() {
  result.value = result.value.slice(0, -1);
}

// Calculate result
function calculateResult() {
  try {
    result.value = eval(result.value); // evaluate expression
  } catch (error) {
    result.value = "Error";
  }
}

addEventListener("keydown", function(event) {
  const key = event.key;

  if (!isNaN(key) || key === ".") {
    // Numbers & dot
    appendToResult(key);
  } else if (["+", "-", "*", "/","%"].includes(key)) {
    // Operators
    appendToResult(key);
  } else if (key === "Enter" || key === "=") {
    // Enter or = for result
    calculateResult();
  } else if (key === "Backspace") {
    // Backspace to delete last
    deleteLast();
  } else if (key === "Escape") {
    // Esc to clear
    clearResult();
  }
});
