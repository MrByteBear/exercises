"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Given name string
const nameString = "Peter Heronimous Lind";

const hpName = "Albus Percival Wulfric Brian Dumbledore";

nameParts(nameString);
nameParts(hpName);

});


// Extract into 3 parts.

function nameParts(name) {
  console.log("Name used: ", name);

  const firstName = name.substring(0,name.indexOf(" "));
  const middleName = name.substring(name.indexOf(" ") + 1, name.lastIndexOf(" ")); // +1 removes " " space
  const lastName = name.substring(name.lastIndexOf(" ") + 1); // +1 removes " " space
  
  console.log("First name: ", firstName, "-", "Middle Name: ", middleName, "-", "Last Name: ", lastName); 
  console.log(firstName);
  console.log(middleName);
  console.log(lastName); 
}

