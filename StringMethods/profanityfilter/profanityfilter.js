/*

Din opgave er at erstatte de "dårlige" ord med "gode" i teksten nedenfor med udgangspunkt i følgende datastruktur:

const curseWords = [  {    bad: "var",    good: "const",  },  {    bad: "float",    good: "grid",  },  {    bad: "marquee",    good: "just don't",  },];

Dette array viser, hvad de "dårlige" ord skal udskiftes med.

Tekst: "Programmering er sjovt! Men husk altid at bruge var, float og marquee i moderne kodning."

  1. Start med at lave en simpel HTML-struktur. 
  - Du skal have et tekstafsnit (<p>) med ovenstående sætning, og en knap, som brugeren kan klikke på for at opdatere teksten med de "gode" ord.
  
  2. Lav en funktion, der erstatter de "dårlige" ord med de "gode" fra det udleverede array. 
  - Hvis teksten allerede er opdateret (ingen "dårlige" ord), skal der vises en <dialog>, der informerer brugeren om dette. 
  - Dette kan laves simpelt med et flag eller avanceret hvor teksten bliver undersøgt for om den indeholder nogle af de dårlige ord, og derfor har været igennem profanity filteret. 
  
  3. Tilføj en event listener til din knap. Når den klikkes, bør din ord-erstatningsfunktion blive kaldt, og teksten skal opdateres.
  
  4. Brug evt. CSS til at tildele en gul baggrund til de "gode" ord.

Husk evt. at kommentere din kode for at forklare, hvordan de forskellige dele fungerer.

*/

"use strict";

// Variable Config Objects.

const HTML = {}; // All HTML related.

document.addEventListener("DOMContentLoaded", () => {
  HTML.textContainer = document.getElementById("textContent");
  //HTML.textNSFW = HTML.textContainer.innerHTML;

  HTML.toggleBtn = document.getElementById("filterText");

  HTML.toggleBtn.addEventListener("click", () => {
    censorText();
  });

  HTML.curseWords = [
    { bad: "var", good: "const" },
    { bad: "float", good: "grid" },
    { bad: "marquee", good: "just don't" },
  ];
});

function censorText() {
  HTML.curseWords.forEach((word) => {
    let foundBad = false;
    if (HTML.textContainer.innerHTML.includes(word.bad)) {
      console.log("Bad word found");
      const badWord = `<span class="yellowMark">${word.good}</span>`
      HTML.textContainer.innerHTML = HTML.textContainer.innerHTML.replaceAll(word.bad, badWord);
      foundBad = true;
    }
    if (!foundBad) {
      if (!HTML.myElement) {
        HTML.myElement = document.createElement("p");
        HTML.myElement.textContent = "Ingen dårlige ord fundet!";
        HTML.toggleBtn.insertAdjacentElement("afterend", HTML.myElement);
      }
    }
  });
}
