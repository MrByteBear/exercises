"use strict";

/* Variables */
// Containers
const burgerMenu = document.querySelector(".navBurgerMenu");
// Buttons
const burgerBtn = document.querySelector(".burgerBtn");

// Toggle burger and headerNav on click
burgerBtn.addEventListener("click", openBurgerMenu);
function openBurgerMenu() {
  burgerBtn.classList.toggle("active");
  burgerMenu.classList.toggle("active");
};

/* Close burger menu when clicking outside the container */
// Multi conditional check.
// If burgerMenu contains "active" class AND (&&)
// (! NOT = Inverted result) burgerMenu AND burgerBtn is the target of the click (event.target)
// Then proceed with removing active from burgerBtn and burgerMenu
window.addEventListener("click", function(event) {
  if (
    burgerMenu.classList.contains("active") && // If burgerMenu contains active AND
    !burgerMenu.contains(event.target) && // NOT clicked on burgerMenu, which is target (event.target) of listener AND
    !burgerBtn.contains(event.target) // Same as above
  ) {
    burgerBtn.classList.remove("active");
    burgerMenu.classList.remove("active");
  }
});

// Reset the burger and headerNav state when resizing to desktop view
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) {
    burgerBtn.classList.remove("active");
    burgerMenu.classList.remove("active");
  }
});