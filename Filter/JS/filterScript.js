"use strict";
/*

    Lav nogle hardcodede filtreringer:

        1. en der viser alle el drevne fartøjer

        2. en der viser alle fartøjer med mere end 2 sæder

        3. alle el-drevne fartøjer ejet af Jonas

        4. alle rugbrøds drevne fartøjer med plads til mere end en.

    Lav nogle if statements i showTheseVehicles funktionen så tabellen bliver smukkere: uden undefined og tomme felter og true;

    Flyt filtreringerne over på 4 knapper der viser de filtreringer der før var hardcodede + 1 knap til at vise alle (ufiltreret)

    Style tabellen endnu mere

*/

const vehicles = [
  { type: "Bus", fuel: "Diesel", passengers: 45, stops: ["Nørrebrogade", "Elmegade"] },
  { type: "Bil", fuel: "Benzin", passengers: 4, ownedBy: "Klaus" },
  { type: "Cykel", fuel: "Rugbrød", passengers: 0, ownedBy: "Jonas", isElectric: true },
  { type: "Bil", passengers: 5, ownedBy: "Elon", isElectric: true },
  { type: "MC", fuel: "Benzin", passengers: 2, ownedBy: "Fonda" },
  { type: "Cykel", fuel: "Rugbrød", passengers: 2, ownedBy: "Vingegård", isTandem: true },
  { type: "MC", fuel: "Benzin", passengers: 2, ownedBy: "Yolanda" },
  { type: "Knallert", fuel: "Benzin", passengers: 1, ownedBy: "Børge" },
  { type: "Knallert", fuel: "Benzin", passengers: 1, ownedBy: "Jonas" },
  { type: "Løbehjul", passengers: 1, isElectric: true },
];
const tbodyPointer = document.querySelector("tbody");

const onlyElectrics = vehicles.filter(showElectric);
const onlyMultiSeaters = vehicles.filter(showPassengers);
const onlyJonasElectric = vehicles.filter(showJonasElectric);
const onlyRyebreadVehicles = vehicles.filter(showRyebreadVehicles);

const viewAllBtn = document.getElementById("showAllBtn").addEventListener("click", () => showTheseVehicles(vehicles));
const viewElectricBtn = document.getElementById("showElectricBtn").addEventListener("click", () => showTheseVehicles(onlyElectrics));
const viewMultiSeatBtn = document.getElementById("showMultiSeatBtn").addEventListener("click", () => showTheseVehicles(onlyMultiSeaters));
const viewJonasElBtn = document.getElementById("showJonasElBtn").addEventListener("click", () => showTheseVehicles(onlyJonasElectric));
const viewRyebreadBtn = document.getElementById("showRyebreadBtn").addEventListener("click", () => showTheseVehicles(onlyRyebreadVehicles));

function showElectric(vehicles) {
  if(vehicles.isElectric) {
    return true;
  }
}

function showPassengers(vehicles) {
  if(vehicles.passengers >= 2) {
    return true;
  }
}

function showJonasElectric(vehicles) {
  if(vehicles.ownedBy === "Jonas" && vehicles.isElectric) {
    return true;
  }
}

function showRyebreadVehicles(vehicles) {
  if(vehicles.fuel === "Rugbrød" && vehicles.passengers >= 1) {
    return true;
  }
}

function showTheseVehicles(arr) {
  tbodyPointer.innerHTML = "";
  arr.forEach((each) => {
    tbodyPointer.innerHTML += `<tr>
  <td>${each.type || "None"}</td>
  <td>${each.fuel || "None"}</td>
  <td>${each.passengers || "None"}</td> 
  <td>${each.stops || "None"}</td>
  <td>${each.ownedBy || "None"}</td>
  <td>${each.isElectric === true ? "Yes" : each.isElectric === false ? "No" : "None"}</td>
  <td>${each.isTandem === true ? "Yes" : each.isElectric === false ? "No" : "None"}</td>
</tr>`;
  });
}

//showTheseVehicles(vehicles);
//showTheseVehicles(onlyElectrics);
//showTheseVehicles(onlyMultiSeaters);
//showTheseVehicles(onlyJonasElectric);
//showTheseVehicles(onlyRyebreadVehicles);
