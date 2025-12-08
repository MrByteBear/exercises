"use strict";

// Variable Config Objects.

const HTML = {}; // All HTML related.

document.addEventListener("DOMContentLoaded", () => {

  HTML.selectDrop = document.getElementById("selectContainer");

  HTML.themeContainer = document.getElementById("themeContainer");

  HTML.selectDrop.addEventListener("change", (val) => {
    changeTheme(val.target.value);
  });

changeTheme("hawaii"); //Default sat til hawaii, ifølge opgaven.

});

function changeTheme(color) {
  if (color === "") {
    HTML.themeContainer.dataset.theme = "hawaii";
  } else {
    HTML.themeContainer.dataset.theme = color;
  }
}
