"use strict";

// Variables

// Buttons
const rockBtn = document.querySelector(".rock");
const paperBtn = document.querySelector(".paper");
const scissorsBtn = document.querySelector(".scissors");

// Containers
const mainPlayer = document.getElementById("player1");
const altPlayer = document.getElementById("player2");

// Status Messages
const loseMsg = document.getElementById("lose");
const winMsg = document.getElementById("win");
const drawMsg = document.getElementById("draw"); 

// Randomizer
let randomHand;

//let randomHand = Math.floor(Math.random() * 3);

rockBtn.addEventListener("click", (event) => startGame(event));
paperBtn.addEventListener("click", (event) => startGame(event));
scissorsBtn.addEventListener("click", (event) => startGame(event));

function startGame (event) {
  mainPlayer.classList.remove("rock", "paper", "scissors");
  altPlayer.classList.remove("rock", "paper", "scissors");
  
  if (!loseMsg.classList.contains("hidden")){
    loseMsg.classList.add("hidden");
  }
  if(!winMsg.classList.contains("hidden")){
    winMsg.classList.add("hidden");
  }
  if(!drawMsg.classList.contains("hidden")){
    drawMsg.classList.add("hidden");
  }
  
  void mainPlayer.offsetWidth;
  void altPlayer.offsetWidth;

  mainPlayer.classList.add("shake");
  altPlayer.classList.add("shake");

  mainPlayer.addEventListener("animationend", function startUp() {
    mainPlayer.classList.remove("shake");
    playerFunc(event);
    mainPlayer.removeEventListener("animationend", startUp);
  });
  altPlayer.addEventListener("animationend", function startUp() {
    altPlayer.classList.remove("shake");
    altPlayerFunc();
    altPlayer.removeEventListener("animationend", startUp);
    checkGameStatus();
  });
  
  
}

function playerFunc (event) {
  
  if (event.target.classList.contains("rock")) {
    mainPlayer.classList.remove("shake");
    mainPlayer.classList.add("rock");
  } else if (event.target.classList.contains("paper")) {
    mainPlayer.classList.remove("shake");
    mainPlayer.classList.add("paper");
  } else if (event.target.classList.contains("scissors")) {
    mainPlayer.classList.remove("shake");
    mainPlayer.classList.add("scissors");
  }
}

function altPlayerFunc () {
  
  randomHand = Math.floor(Math.random() * 3);
  if (randomHand == 0) {
    altPlayer.classList.remove("shake");
    altPlayer.classList.add("rock");
  } else if (randomHand == 1) {
    altPlayer.classList.remove("shake");
    altPlayer.classList.add("paper");
  } else if (randomHand == 2) {
    altPlayer.classList.remove("shake");
    altPlayer.classList.add("scissors")
  }
  console.log(randomHand);
}

function checkGameStatus() {
  let playerChoice = "";
  let altPlayerChoice = "";

  if (mainPlayer.classList.contains("rock")) {playerChoice = "rock";}
  if (mainPlayer.classList.contains("paper")) {playerChoice = "paper";}
  if (mainPlayer.classList.contains("scissors")) {playerChoice = "scissors";}
  
  if (altPlayer.classList.contains("rock")) {altPlayerChoice = "rock";}
  if (altPlayer.classList.contains("paper")) {altPlayerChoice = "paper";}
  if (altPlayer.classList.contains("scissors")) {altPlayerChoice = "scissors";}

  if (playerChoice === altPlayerChoice) {
    drawMsg.classList.remove("hidden");
  } else if (
    (playerChoice === "rock" && altPlayerChoice === "scissors") ||
    (playerChoice === "paper" && altPlayerChoice === "rock") ||
    (playerChoice === "scissors" && altPlayerChoice === "paper")
  ) {
    winMsg.classList.remove("hidden");
  } else {
    loseMsg.classList.remove("hidden");
  }
} 