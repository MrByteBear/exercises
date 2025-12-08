"use strict";

// Variables

// Containers
const gameStatus = document.querySelector(".statusMessage");
const guessContainer = document.querySelector(".guessGameForm");
// Buttons
const submitGuess = document.getElementById("submitGuessBtn");
// Fields
const inputField = document.getElementById("numberContainer");
// Random Num
let randomNum = Math.floor(Math.random() * 100);

// Prevent "Enter" from submitting an url, and instead, call checkNum function
guessContainer.addEventListener("submit", function(event) {
  event.preventDefault();
  checkNum();
});

// Clicking the button calls checkNum function
submitGuess.addEventListener("click", checkNum);

// Resets my <p> with class ".statusMessage" content.
// Create a local variable let guessedNum, value is = the value of the input field.
// 3 conditionals, if value of guessed number matches random number, win msg
// Otherwise, a message will say if the number is too high / low.
function checkNum() {
  gameStatus.innerHTML = "";
  let guessedNum = inputField.value;
  if(guessedNum == randomNum) {
    gameStatus.innerHTML = "Du har vundet!";
  } else if (guessedNum < randomNum) {
    gameStatus.innerHTML = "Du har gættet for lavt!";
  } else if (guessedNum > randomNum) {
    gameStatus.innerHTML = "Du har gættet for højt!";
  }
}

