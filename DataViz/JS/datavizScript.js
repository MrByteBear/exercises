"use strict";

const HTML = {}; // All DOM references



setInterval(getJSON, 10000);

getJSON();

document.addEventListener("DOMContentLoaded", () => {


});

async function getJSON() {
  HTML.response = await fetch("https://kea-alt-del.dk/kata-distortion/");
  HTML.data = await HTML.response.json();
  showData(HTML.data.inQueue);
}




function showData(num) {
  //document.querySelector("ul").style.setProperty("--ypos", `${}`);

  document.getElementById("myEle").innerHTML = `${num}`;
}
