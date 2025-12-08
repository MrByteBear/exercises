"use strict";

// Variable Config Objects.

const HTML = {}; // All HTML related.

document.addEventListener("DOMContentLoaded", () => {
  //const selectOptions = document.querySelectorAll("#selectContainer > options");

  HTML.selectDrop = document.getElementById("selectContainer");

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

  changeLang("da");
});


function changeLang(locale) {

  if (!locale || !HTML.texts[locale]) {
    locale = "da";
  }


  const headerLocal = document.querySelector(HTML.texts[locale].texts[0].location);
  const footerLocal = document.querySelector(HTML.texts[locale].texts[1].location);

  headerLocal.innerHTML = `${HTML.texts[locale].texts[0].text}`;
  footerLocal.innerHTML = `${HTML.texts[locale].texts[1].text}`;
  


}
