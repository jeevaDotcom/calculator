// ================================================
// script.js — Simple Calculator Logic
// Author: Intern Project
// Description: Handles all calculator operations,
//              keyboard input, and history tracking
// ================================================


// -----------------------------------------------
// 1. GET REFERENCES TO HTML ELEMENTS
//    We grab all the elements we need to interact with
// -----------------------------------------------

// Display elements
const mainDisplay      = document.getElementById("main-display");       // Big number screen
const expressionDisplay = document.getElementById("expression-display"); // Small expression line

// History elements
const historyList      = document.getElementById("history-list");       // The <ul> list
const noHistoryMsg     = document.getElementById("no-history-msg");     // "No calculations yet"
const clearHistoryBtn  = document.getElementById("btn-clear-history");  // Clear history button

// All calculator buttons
const allButtons = document.querySelectorAll(".btn"); // Select every button at once


// -----------------------------------------------
// 2. CALCULATOR STATE VARIABLES
//    These variables keep track of what the calculator
//    is currently doing at any given moment
// -----------------------------------------------

let currentInput   = "0";    // What's currently shown on the big display
let previousInput  = "";     // The first number before an operator is pressed
let operator       = "";     // The chosen operator: +, -, *, /
let shouldResetDisplay = false; // If true, next number press starts fresh
let historyEntries = [];     // Array to store past calculations


// -----------------------------------------------
// 3. UPDATE DISPLAY FUNCTION
//    Call this whenever the display needs to refresh
// -----------------------------------------------

function updateDisplay(value) {
  mainDisplay.textContent = value;

  // Remove any previous error/small-text styling
  mainDisplay.classList.remove("error-text", "small-text");

  // If the number is long, shrink the font size automatically
  if (value.length > 10) {
    mainDisplay.classList.add("small-text");
  }
}


// -----------------------------------------------
// 4. HANDLE NUMBER BUTTON PRESS
//    Called when digits 0-9 are pressed
// -----------------------------------------------

function handleNumber(digit) {

  // If a result was just calculated, start fresh
  if (shouldResetDisplay) {
    currentInput = digit;
    shouldResetDisplay = false;
  } else {
    // Prevent leading zeros like "007"
    if (currentInput === "0" && digit !== ".") {
      currentInput = digit;
    } else {
      // Don't let number get too long (max 12 digits)
      if (currentInput.length >= 12) return;
      currentInput += digit;
    }
  }

  updateDisplay(currentInput);
}


// -----------------------------------------------
// 5. HANDLE DECIMAL POINT
//    Only add a "." if there isn't one already
// -----------------------------------------------

function handleDecimal() {
  // If we just calculated, start a new decimal number
  if (shouldResetDisplay) {
    currentInput = "0.";
    shouldResetDisplay = false;
    updateDisplay(currentInput);
    return;
  }

  // Only allow one decimal point per number
  if (currentInput.includes(".")) return;

  currentInput += ".";
  updateDisplay(currentInput);
}


// -----------------------------------------------
// 6. HANDLE OPERATOR BUTTON PRESS
//    Called when +, -, ×, ÷ are pressed
// -----------------------------------------------

function handleOperator(op) {

  // If there's already an operator and user pressed another operator,
  // calculate the result first before applying new operator
  if (operator && !shouldResetDisplay) {
    calculateResult(false); // Calculate but don't add to history yet
  }

  // Save current number as the "previous" value
  previousInput = currentInput;
  operator = op;

  // Update the expression display to show what's happening
  // We use a symbol map to show ÷ and × instead of / and *
  const symbolMap = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  expressionDisplay.textContent = previousInput + " " + symbolMap[op];

  // Next digit press should start fresh
  shouldResetDisplay = true;
}


// -----------------------------------------------
// 7. CALCULATE RESULT
//    The main math logic — called when = is pressed
//    addToHistory: whether to save this calculation
// -----------------------------------------------

function calculateResult(addToHistory = true) {

  // Can't calculate without two numbers and an operator
  if (!operator || !previousInput) return;

  // Convert string values to actual numbers for math
  const num1 = parseFloat(previousInput);
  const num2 = parseFloat(currentInput);

  let result;          // Will hold the answer
  let expressionText;  // Will hold the full expression string

  // Build the expression string with proper symbols for display
  const symbolMap = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  expressionText = previousInput + " " + symbolMap[operator] + " " + currentInput;

  // Perform the correct math operation
  switch (operator) {

    case "+":
      result = num1 + num2;
      break;

    case "-":
      result = num1 - num2;
      break;

    case "*":
      result = num1 * num2;
      break;

    case "/":
      // Special case: division by zero is not allowed!
      if (num2 === 0) {
        showError("Can't divide by 0");
        // Reset state so user can try again
        operator = "";
        previousInput = "";
        shouldResetDisplay = true;
        return;
      }
      result = num1 / num2;
      break;

    default:
      return; // Unknown operator — do nothing
  }

  // Round to avoid floating point issues like 0.1 + 0.2 = 0.30000000001
  // toFixed(10) keeps up to 10 decimal places, then parseFloat removes trailing zeros
  result = parseFloat(result.toFixed(10));

  // Convert result to string for display
  let resultStr = String(result);

  // If result is very long, limit it
  if (resultStr.length > 12) {
    resultStr = parseFloat(result.toPrecision(8)).toString();
  }

  // Show the full expression in the small display
  expressionDisplay.textContent = expressionText + " =";

  // Show the result in the main display
  currentInput = resultStr;
  updateDisplay(currentInput);

  // Save to history list
  if (addToHistory) {
    addToHistory_list(expressionText, resultStr);
  }

  // Reset operator and previous input — calculation is done
  operator = "";
  previousInput = "";
  shouldResetDisplay = true;
}


// -----------------------------------------------
// 8. HANDLE PERCENTAGE
//    Converts current number to a percentage (divides by 100)
// -----------------------------------------------

function handlePercent() {
  let value = parseFloat(currentInput);

  // Can't do percent on an error message
  if (isNaN(value)) return;

  value = value / 100;

  // Clean up trailing zeros
  currentInput = parseFloat(value.toFixed(10)).toString();
  updateDisplay(currentInput);
}


// -----------------------------------------------
// 9. HANDLE TOGGLE SIGN (+/−)
//    Flips the number between positive and negative
// -----------------------------------------------

function handleToggleSign() {
  if (currentInput === "0" || currentInput === "Error") return;

  if (currentInput.startsWith("-")) {
    // Remove the minus sign if already negative
    currentInput = currentInput.slice(1);
  } else {
    // Add minus sign to make it negative
    currentInput = "-" + currentInput;
  }

  updateDisplay(currentInput);
}


// -----------------------------------------------
// 10. HANDLE BACKSPACE
//     Removes the last character typed
// -----------------------------------------------

function handleBackspace() {
  // Don't backspace on an error
  if (mainDisplay.classList.contains("error-text")) {
    handleClear();
    return;
  }

  // If only one character left (a single digit or minus sign), reset to 0
  if (currentInput.length <= 1) {
    currentInput = "0";
  } else {
    // Remove the last character
    currentInput = currentInput.slice(0, -1);
  }

  updateDisplay(currentInput);
}


// -----------------------------------------------
// 11. HANDLE CLEAR (C button)
//     Resets everything back to the starting state
// -----------------------------------------------

function handleClear() {
  currentInput    = "0";
  previousInput   = "";
  operator        = "";
  shouldResetDisplay = false;

  updateDisplay("0");
  expressionDisplay.textContent = "\u00A0"; // Non-breaking space to keep height
  mainDisplay.classList.remove("error-text", "small-text");
}


// -----------------------------------------------
// 12. SHOW ERROR MESSAGE ON DISPLAY
// -----------------------------------------------

function showError(message) {
  mainDisplay.textContent = message;
  mainDisplay.classList.add("error-text");
  mainDisplay.classList.remove("small-text");
  expressionDisplay.textContent = "\u00A0";
  currentInput = "0"; // Reset so next key press works normally
}


// -----------------------------------------------
// 13. ADD TO HISTORY LIST
//     Adds a new entry to the history section
// -----------------------------------------------

function addToHistory_list(expression, result) {
  // Save to our array
  historyEntries.unshift({ expression, result }); // unshift adds to beginning

  // Hide the "No calculations yet" message
  noHistoryMsg.style.display = "none";

  // Create a new list item element
  const listItem = document.createElement("li");
  listItem.classList.add("history-item");

  // Build the inner HTML for the history entry
  listItem.innerHTML = `
    <span class="history-expr">${expression}</span>
    <span class="history-result">= ${result}</span>
  `;

  // Add it to the top of the list (most recent first)
  historyList.insertBefore(listItem, historyList.firstChild);
}


// -----------------------------------------------
// 14. CLEAR HISTORY
//     Removes all entries from the history list
// -----------------------------------------------

function clearHistory() {
  historyEntries = [];

  // Remove all history items from the DOM
  const items = historyList.querySelectorAll(".history-item");
  items.forEach(item => item.remove());

  // Show the "No calculations yet" message again
  noHistoryMsg.style.display = "block";
}


// -----------------------------------------------
// 15. BUTTON CLICK ANIMATION
//     Adds a quick "pop" animation on click
// -----------------------------------------------

function addPopAnimation(button) {
  button.classList.add("pop");

  // Remove class after animation ends so it can be triggered again
  button.addEventListener("animationend", () => {
    button.classList.remove("pop");
  }, { once: true }); // { once: true } means this listener auto-removes itself
}


// -----------------------------------------------
// 16. ATTACH BUTTON EVENT LISTENERS
//     Each button click triggers the right function
// -----------------------------------------------

// Loop through all buttons and add click listeners
allButtons.forEach(function(button) {
  button.addEventListener("click", function() {

    // Play pop animation on click
    addPopAnimation(button);

    // Read the button's text to figure out what was pressed
    const buttonText = button.textContent.trim();
    const buttonId   = button.id;

    // Route to the correct handler based on button ID
    if (buttonId === "btn-clear") {
      handleClear();

    } else if (buttonId === "btn-backspace") {
      handleBackspace();

    } else if (buttonId === "btn-percent") {
      handlePercent();

    } else if (buttonId === "btn-toggle-sign") {
      handleToggleSign();

    } else if (buttonId === "btn-decimal") {
      handleDecimal();

    } else if (buttonId === "btn-equals") {
      calculateResult(true);

    } else if (buttonId === "btn-add") {
      handleOperator("+");

    } else if (buttonId === "btn-subtract") {
      handleOperator("-");

    } else if (buttonId === "btn-multiply") {
      handleOperator("*");

    } else if (buttonId === "btn-divide") {
      handleOperator("/");

    } else if (!isNaN(buttonText)) {
      // If it's a number (0-9), handle as digit input
      handleNumber(buttonText);
    }

  });
});

// Attach clear history button listener separately
clearHistoryBtn.addEventListener("click", clearHistory);


// -----------------------------------------------
// 17. KEYBOARD INPUT SUPPORT
//     Lets users type on their physical keyboard
// -----------------------------------------------

document.addEventListener("keydown", function(event) {
  const key = event.key; // Get the key that was pressed

  // Prevent default browser behavior for keys like "/"
  // (which would open browser's quick-find toolbar)
  if (key === "/") event.preventDefault();

  // Number keys 0-9
  if (!isNaN(key) && key !== " ") {
    handleNumber(key);
    highlightButton(`btn-${key}`); // Visual feedback

  // Basic operators
  } else if (key === "+") {
    handleOperator("+");
    highlightButton("btn-add");

  } else if (key === "-") {
    handleOperator("-");
    highlightButton("btn-subtract");

  } else if (key === "*") {
    handleOperator("*");
    highlightButton("btn-multiply");

  } else if (key === "/") {
    handleOperator("/");
    highlightButton("btn-divide");

  // Decimal point
  } else if (key === ".") {
    handleDecimal();
    highlightButton("btn-decimal");

  // Enter or = key triggers calculation
  } else if (key === "Enter" || key === "=") {
    calculateResult(true);
    highlightButton("btn-equals");

  // Backspace key
  } else if (key === "Backspace") {
    handleBackspace();
    highlightButton("btn-backspace");

  // Escape key clears everything
  } else if (key === "Escape") {
    handleClear();
    highlightButton("btn-clear");

  // Percent key
  } else if (key === "%") {
    handlePercent();
    highlightButton("btn-percent");
  }

});


// -----------------------------------------------
// 18. HIGHLIGHT BUTTON ON KEYBOARD PRESS
//     Gives visual feedback when a key is typed
// -----------------------------------------------

function highlightButton(buttonId) {
  const button = document.getElementById(buttonId);
  if (!button) return; // Exit if button doesn't exist

  // Add pop animation for visual feedback
  addPopAnimation(button);

  // Briefly add an "active" style
  button.style.filter = "brightness(0.85)";

  // Remove the brightness after a short delay
  setTimeout(function() {
    button.style.filter = "";
  }, 150);
}


// -----------------------------------------------
// 19. INITIALIZE
//     Run on page load to set everything up
// -----------------------------------------------

function init() {
  // Make sure display starts showing 0
  updateDisplay("0");
  console.log("Calculator ready! You can also use your keyboard.");
}

// Run the init function when the page loads
init();
