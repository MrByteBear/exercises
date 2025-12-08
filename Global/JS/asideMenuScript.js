"use strict";

/* Variables */
// Containers
const asideContainer = document.querySelector(".asideOuterContainer");
// Buttons
const toggleAsideBtn = document.querySelectorAll(".asideBtn");
const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

// For each instance of toggleAsideBtn (the .asideBtn class) toggle the asideContainer
toggleAsideBtn.forEach(function(toggleClick) {
  toggleClick.addEventListener('click', function(event) {
    event.preventDefault(); // Disable default behavior of the btn, if any.
    asideContainer.classList.toggle("active");
  });
});

// 
dropdownToggles.forEach(function (toggleDrop) {
  toggleDrop.addEventListener('click', function () {

    // Points to the dropdown <ul> container that comes after the clicked (dropdown toggle) element (sibling)
    const dropdownMenu = this.nextElementSibling;
    // Points to the <i> element inside the element that was clicked (dropdown toggle) 
    const arrowIcon = this.querySelector('i'); 

    // Will toggle the menu's visibility
    dropdownMenu.classList.toggle('active');

    // Toggle the arrow icon class between right and down.
    if (dropdownMenu.classList.contains('active')) {
      arrowIcon.classList.remove('dropdownArrowRight');
      arrowIcon.classList.add('dropdownArrowDown');
    } else {
      arrowIcon.classList.remove('dropdownArrowDown');
      arrowIcon.classList.add('dropdownArrowRight');
    }
  });
});