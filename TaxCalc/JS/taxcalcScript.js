"use strict";

// Variables

// Containers
const numDisplay = document.querySelector(".statusMessage");
const randomNumContainer = document.querySelector(".randomNumForm");
// Buttons
const generatorBtn = document.getElementById("generateBtn");
// Fields
const numInputField = document.getElementById("numberContainer");
const taxInputField = document.getElementById("taxContainer")



// Prevent "Enter" from submitting an url, and instead, call generateNum function
randomNumContainer.addEventListener("submit", function(event) {
  event.preventDefault();
  generateNum();
});

// Clicking the button calls generateNum function
generatorBtn.addEventListener("click", () => generateNum());

let tax;

function generateNum (tax = 25) {
  numDisplay.innerHTML = "";
  let userNum = Number(numInputField.value);
  let userTax = Number(taxInputField.value);

  if (userTax >= 1) {
    let total = userNum * (1 + userTax / 100);
    numDisplay.innerHTML = `Beløb: ${userNum}, Moms: ${userTax}%, Beregnet Beløb: ${total}`;
  } else {
    let total = userNum * (1 + tax / 100);
    numDisplay.innerHTML = `Beløb: ${userNum}, Moms: ${tax}%, Beregnet Beløb: ${total}`;
  }
}
