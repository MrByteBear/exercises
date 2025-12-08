"use strict";

const list = document.querySelector("main ul");

let barHeight;

let barArray = [];

window.setInterval(myFunction, 1000);

function myFunction() {

  barHeight = Math.floor(Math.random() * 100);

  barArray.push(barHeight);

  const li = document.createElement("li");
  li.style.setProperty("--height", barHeight);
  list.appendChild(li);
 
  if (barArray.length > 19) {
    barArray.shift();
    list.removeChild(list.firstElementChild);
  }

  console.log(barArray);

}