"use strict";

// Variables

const linkContainer = document.querySelector(".testMe");

const bc = [
  { name: "Hvidevare", link: "/hvidevare" },
  { name: "Vaskemaskiner", link: "/hvidevare/vaskemaskiner" },
  { name: "Bosch", link: "/hvidevare/vaskemaskiner/bosch" },
];
const generateBtn = document.querySelector("#button").addEventListener("click", klik);

function klik() {
  //&nbsp;

  if (linkContainer.children.length === 0) {
    bc.forEach((elm, index) => {
      const li = document.createElement("li");
      linkContainer.appendChild(li);
      if (index < bc.length - 1) {
        li.innerHTML += `<a href="${elm.link}">${elm.name}/</a>`;
      } else {
        li.innerHTML += `<a href="">${elm.name}</a>`;
      }
    });
  }
}
