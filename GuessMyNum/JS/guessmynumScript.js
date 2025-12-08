"use strict";

// Variables

// Containers
const myDisplayedNum = document.querySelector(".statusMessage");
const myNumFormContainer = document.querySelector(".myNumForm");
const computerGuessText = document.querySelector(".computerMessage");
// Buttons
const showMyNum = document.getElementById("showNumBtn");
const startBtn = document.getElementById("startBtn");
const tooLowBtn = document.getElementById("tooLowBtn");
const tooHighBtn = document.getElementById("tooHighBtn");
const winBtn = document.getElementById("winBtn");
// Fields
const inputField = document.getElementById("numberContainer");
// Numbers
let min, max, guess, totalGuess;

// Prevent "Enter" from submitting an url, and instead, call showNum function
myNumFormContainer.addEventListener("submit", function(event) {
  event.preventDefault();
  showNum();
});

// Clicking the button calls showNum function
showMyNum.addEventListener("click", showNum);

// Displays the number you added in the input field, onto a <p> text
function showNum() {
  myDisplayedNum.innerHTML = "";
  if (inputField.value) {
    myDisplayedNum.innerHTML = `Dit tal er: ${inputField.value}`;
  }
}

startBtn.addEventListener("click", startGame);
tooLowBtn.addEventListener("click", guessHigher);
tooHighBtn.addEventListener("click", guessLower);
winBtn.addEventListener("click", gameOver);

function guessedNumText(text) {
  computerGuessText.innerHTML = text;
}

function guessNum() {
  guess = Math.floor((min + max) / 2);
  totalGuess++;
  guessedNumText(`Er tallet ${guess}?`);
}

function startGame() {
  min = 1;
  max = 100;
  totalGuess = 0;
  guessNum();
}

function guessHigher() {
  min = guess + 1;
  guessNum();
}

function guessLower() {
  max = guess - 1;
  guessNum();
}

function gameOver() {
  guessedNumText(`Jeg gættede rigtigt! Dit tal er ${guess}! Det tog mig ${totalGuess} forsøg.`);
}





