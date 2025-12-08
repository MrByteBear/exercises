"use strict";

// Variables

// Containers
const numDisplay = document.querySelector(".statusMessage");
const randomNumContainer = document.querySelector(".randomNumForm");
// Buttons
const generatorBtn = document.getElementById("generateBtn");
// Fields
const inputField = document.getElementById("numberContainer");


// Prevent "Enter" from submitting an url, and instead, call generateNum function
randomNumContainer.addEventListener("submit", function(event) {
  event.preventDefault();
  generateNum();
});

// Clicking the button calls checkNum function
generatorBtn.addEventListener("click", generateNum);

function generateNum () {
  // Random Num
  numDisplay.innerHTML = "";
  let maxNum = inputField.value;
  if (maxNum <= 0) {
    numDisplay.innerHTML = "Indtast et tal større end nul."
  } else {
    let randomNum = Math.floor(Math.random() * maxNum);
    console.log(randomNum);
    numDisplay.innerHTML = "Dit tal er: " + randomNum;
  }
}
