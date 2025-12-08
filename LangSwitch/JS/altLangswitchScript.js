"use strict";

// Variable Config Objects.

const HTML = {}; // All HTML related.

document.addEventListener("DOMContentLoaded", () => {
  //const selectOptions = document.querySelectorAll("#selectContainer > options");

  HTML.selectDrop = document.getElementById("selectContainer");

  HTML.langContainers = {
    header: {
      container: document.querySelector(".header"),
    },
    footer: {
      container: document.querySelector(".footer"),
    }
  };

  HTML.selectDrop.addEventListener("change", (val) => {
    changeLang(val.target.value);
  });

  HTML.texts = {
    de: {
      texts: [
        { text: "Das Bot", location: ".header" },
        { text: "Das Ro-Bot", location: ".footer" },
      ],
    },
    da: {
      texts: [
        { text: "Båden", location: ".header" },
        { text: "Robotten", location: ".footer" },
      ],
    },
  };

changeLang("da"); //Default på dansk, ifølge opgaven.

});



function changeLang(locale) {

    // Tenary Operator. Tjekker om locale er valid
  const lang = HTML.texts[locale] ? locale: "da";

  HTML.texts[lang].texts.forEach(item => {
  const container = document.querySelector(item.location);
  if (container) {
    container.innerHTML = item.text;
  }
});


}
