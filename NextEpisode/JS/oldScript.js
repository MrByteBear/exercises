// This Solution uses just 1 btn

"use strict";

const HTML = {}; // All DOM references
const VARS = {}; // All Dynamic Values

document.addEventListener("DOMContentLoaded", () => {
  HTML.vidContainer = document.querySelector(".vidContainer");
  HTML.vidEP = document.getElementById("vidEP");
  HTML.vidBtn = document.getElementById("vidBtn");

  // Controls the state of the vidBtn.
  VARS.btnState = "play";

  // vidBtn Default Text
  HTML.vidBtn.textContent = "Afspil";

  // Determins the action for the btn, based on state.
  HTML.vidBtn.addEventListener("click", () => {
    if (VARS.btnState === "play") {
      HTML.vidBtn.className = "hideElement";
      HTML.vidEP.currentTime = 0;
      HTML.vidEP.play();
    } else if (VARS.btnState === "next") {
      nextEpisode();
    } else if (VARS.btnState === "reset") {
      HTML.vidBtn.textContent = "Afspil Næste";
      HTML.vidBtn.className = "ctaBtn showElement";
      HTML.vidBtn.disabled = false;
      HTML.vidEP.currentTime = 0;
      VARS.btnState = "play";
    }
  });

  // When video ends, show animated nextEpisode button
  HTML.vidEP.addEventListener("ended", () => {
    nextEpisodeBtn();
  });
});

// Alter Btn, Set state to "next". Add new event listeners.
function nextEpisodeBtn() {
  HTML.vidBtn.className = "ctaBtn buttonAnim showElement";
  HTML.vidBtn.textContent = "Næste Episode";
  HTML.vidBtn.disabled = false;
  VARS.btnState = "next";

  // Mousemove stops animation and enables button
  HTML.vidContainer.addEventListener("mousemove", stopNextBtnAnim);

  // Animation end triggers next episode
  HTML.vidBtn.addEventListener("animationend", nextEpisode);
}

// Stops btn anim, enables it, removes the mousemove event listener, changes btn state
function stopNextBtnAnim() {
  HTML.vidBtn.classList.remove("buttonAnim");
  HTML.vidBtn.disabled = false;
  HTML.vidContainer.removeEventListener("mousemove", stopNextBtnAnim);
  VARS.btnState = "next";
}

// Hides Btn and Video. Kinda a "Faux" function
// There can be added functionality to play a next EP here.
function nextEpisode() {
  HTML.vidBtn.className = "hideElement";
  showResetButton();
}

// Reset Video
function showResetButton() {
  HTML.vidBtn.textContent = "Replay";
  HTML.vidBtn.className = "ctaBtn showElement";
  HTML.vidBtn.disabled = false;
  VARS.btnState = "reset";
}
