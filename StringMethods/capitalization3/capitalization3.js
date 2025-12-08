/* 

Given a single name string in an unknown case, e.g. “peter” or “PETER” 
- create a new string with the same name, where the third letter is uppercase, and the rest is lowercase. I.e. “peTer”.

Hint: use substring, toUpperCase, toLowerCase and simple string concatenation


Test your code with various crazy combinations of your own name, like “pETer”, “PEter”, “peteR”, “PEtER” and so on.

Make sure that it also works with longer names. Don't worry about names shorter than 3 characters.

*/

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // Single name string
  const nameLowerC = "peter";
  const nameUpperC = "PETER";
  const longerName = "PpeETteERr"

  capitalization(nameLowerC);
  capitalization(nameUpperC);
  capitalization(longerName);

});

function capitalization(name) {
  console.log("Name used: ", name);

  const lowerCaseName = name.toLowerCase();

  const newName = lowerCaseName.substring(0, 2) + lowerCaseName.substring(2, 3).toUpperCase() + lowerCaseName.substring(3);

  console.log("Name lower-cased: ", "'" + lowerCaseName + "'", "New Name, 3rd Char Capitalized: ", "'" + newName + "'");

}

