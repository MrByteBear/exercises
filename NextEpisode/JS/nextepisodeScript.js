"use strict";

const HTML = {}; // All DOM references
const VARS = {}; // All Dynamic Values

document.addEventListener("DOMContentLoaded", () => {
  HTML.vidContainer = document.querySelector(".vidContainer");
  HTML.vidEP = document.getElementById("vidEP");
  HTML.nextBtn = document.getElementById("nextEpBtn");
  HTML.togglePlayBtn = document.getElementById("toggleBtn");

  // Initial state of btns
  HTML.togglePlayBtn.textContent = "Afspil"; // Btn Text
  HTML.togglePlayBtn.className = "ctaBtn showElement"; // Btn Classes
  HTML.nextBtn.className = "ctaBtn hideElement"; // Hide original btn by default

  // togglePlayBtn play / replay vid
  HTML.togglePlayBtn.addEventListener("click", () => {
    HTML.togglePlayBtn.className = "ctaBtn hideElement";
    HTML.vidEP.currentTime = 0;
    HTML.vidEP.play();
  });

  // When video ends, hide toggleBtn and start function
  HTML.vidEP.addEventListener("ended", () => {
    HTML.togglePlayBtn.className = "ctaBtn hideElement";
    showNextEpisodeBtn();
  });
});

// Enable nextEP btn, set its class and text, add eventListeners
function showNextEpisodeBtn() {
  HTML.nextBtn.className = "ctaBtn buttonAnim showElement";
  HTML.nextBtn.textContent = "Næste Episode";
  HTML.nextBtn.disabled = true;

  // Mousemove stops animation and enables button
  HTML.vidContainer.addEventListener("mousemove", stopNextBtnAnim);

  // Animation end triggers "next episode" and shows togglePlayBtn
  HTML.nextBtn.addEventListener("animationend", showReplayBtn);

  // Click also triggers "next episode" and shows togglePlayBtn
  HTML.nextBtn.addEventListener("click", showReplayBtn);
}

// Stops btn anim, enables btn, removes the mousemove event listener
function stopNextBtnAnim() {
  HTML.nextBtn.classList.remove("buttonAnim");
  HTML.nextBtn.disabled = false;
  HTML.vidContainer.removeEventListener("mousemove", stopNextBtnAnim);
}

// Hides Btn and Video. Kinda a "Faux" function
// There can be added functionality to play a next EP here.
function showReplayBtn() {
  HTML.nextBtn.className = "ctaBtn hideElement";
  HTML.togglePlayBtn.textContent = "Genafspil";
  HTML.togglePlayBtn.className = "ctaBtn showElement";
}

