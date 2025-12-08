/* 

Use the 3caPitalization exercise as a basis for this exercise. 
- Modify the code, so that only the first letter is upper case, and the rest is lower case.

Make sure that it can take names of any length!

*/

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // Single name string
  const nameLowerC = "peter";
  const nameUpperC = "PETER";
  const longerName = "aRmStRoNg"

  capitalization(nameLowerC);
  capitalization(nameUpperC);
  capitalization(longerName);

});

function capitalization(name) {
  console.log("Name used: ", name);

  const lowerCaseName = name.toLowerCase();

  const newName = lowerCaseName.substring(0, 1).toUpperCase() + lowerCaseName.substring(1);

  console.log("Name lower-cased: ", "'" + lowerCaseName + "'", "New Name, 1st Char Capitalized: ", "'" + newName + "'");

}

