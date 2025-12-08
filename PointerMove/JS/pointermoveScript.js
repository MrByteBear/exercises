"use strict";

const HTML = {}; // All DOM references
const VARS = {}; // All Dynamic Values

// Start
document.addEventListener("DOMContentLoaded", () => {
  HTML.rootHSL = document.querySelector(":root"); // My ":root" in my CSS
  HTML.bgTarget = document.querySelector(".dynamicBG"); // The container target for color change.
  VARS.targetX = HTML.bgTarget.offsetWidth; // targetX is = the container's current width
  VARS.targetY = HTML.bgTarget.offsetHeight; // same as above, but with height.

  // Get the current style of (HTML.rootHSL), then get the value of property ("--hsl-bg")
  VARS.currentBG = getComputedStyle(HTML.rootHSL).getPropertyValue("--hsl-bg");

  // Get specifically the "hue" number of the current HSL. Convert it into a Number().
  VARS.hue = Number(VARS.currentBG.slice(VARS.currentBG.indexOf('(') + 1, VARS.currentBG.indexOf(',')));

  // Clicking the container generates a new Hue color
  HTML.bgTarget.addEventListener("click", () => {
    VARS.hue = Math.floor(Math.random() * 360);
  });

  HTML.bgTarget.addEventListener("mousemove", smth); // Moving mouse in container references colorChange (callback)
});

function smth(event) {
  VARS.mouseX = event.offsetX; // Get the X-pos of the mouse, which called the event.
  VARS.mouseY = event.offsetY; // Same as above but with Y-pos

  // Below vars get the difference in current / target pos, as a whole number (100's).
  let lightnessX = (VARS.mouseX / VARS.targetX) * 100;
  let saturationY = (VARS.mouseY / VARS.targetY) * 100;
  
  // Change the styling of the container.
  HTML.rootHSL.style.setProperty("--hsl-bg", `hsl(${VARS.hue}, ${saturationY}%, ${lightnessX}%)`);
}
