"use strict";

// ============================================================================
// GLOBAL STATE
// ============================================================================

const HTML = {}; // All DOM references
const VARS = {}; // All Dynamic Values
const DATA = {}; // All Data Arrays / Objects

// ============================================================================
// INITIALIZATION
// ============================================================================

window.addEventListener("DOMContentLoaded", () => {
  // Create the lists array, containing all list objects and their contents.
  DATA.lists = [];

  // ToDo App selectors
  HTML.todoMainContainer = document.querySelector(".todoMainContainer");

  // ToDo Popup Config selectors
  HTML.listFormName = document.getElementById("listName");
  HTML.todoConfigPopup = document.querySelector(".todoConfigPopup");
  HTML.todoConfigPopupBox = document.querySelector(".todoConfigPopupBox");
  HTML.todoConfigBanner = document.querySelector(".todoConfigBanner");
  HTML.todoConfigTitle = HTML.todoConfigBanner.querySelector("h2");
  HTML.todoConfigForm = document.getElementById("todoConfigForm");
  HTML.todoConfigFormContent = document.querySelector(".formContent");
  HTML.todoConfigFormBtn = document.querySelector("#todoConfigForm .ctaBtn");

  HTML.closePopupBtn = document.getElementById("closePopupBtn");

  // Bottom Navbar Btn selectors
  HTML.addListBtn = document.getElementById("newListBtn");

  // Btn event listeners
  HTML.addListBtn.addEventListener("click", () => todoConfigPopup("createListPopup"));

  HTML.closePopupBtn.addEventListener("click", () => {
    HTML.todoConfigPopupBox.classList.add("hideElement");
  });

  loadFromLocal();
});

// ============================================================================
// LOCAL STORAGE
// ============================================================================

// Save To Local Storage
function saveToLocal() {
  localStorage.setItem("todoLists", JSON.stringify(DATA.lists)); // Adds the list with key "todoLists" an
}

// Load From Local Storage
function loadFromLocal() {
  const localData = localStorage.getItem("todoLists");
  if (localData) {
    // If there is data in the local storage
    DATA.lists = JSON.parse(localData); // Parse the data to DATA.lists
    DATA.lists.forEach((list) => {
      // For each list, add the lists with their names to the DOM
      displayList(list);
    });
  }
}

// ============================================================================
// POPUP MANAGEMENT
// ============================================================================

// Dynamic Popup Configuration function
function todoConfigPopup(action, context) {
  // Reset popup content
  HTML.todoConfigTitle.textContent = "";
  HTML.todoConfigFormContent.innerHTML = "";
  HTML.todoConfigFormBtn.textContent = "";

  // Reset Event Listeners to avoid duplicates
  HTML.todoConfigForm.removeEventListener("submit", createListSubmit);
  HTML.todoConfigForm.removeEventListener("submit", addCardSubmit);
  HTML.todoConfigForm.onsubmit = null;

  // Reset styling
  HTML.todoConfigFormBtn.style = "";

  // Show popup content based on action
  if (action === "createListPopup") {
    HTML.todoConfigPopupBox.classList.remove("hideElement");
    HTML.todoConfigTitle.textContent = "Opret Liste";
    HTML.todoConfigFormBtn.textContent = "Opret Liste";
    HTML.todoConfigFormContent.innerHTML = `
    <div>
      <label for="listName">Liste Navn</label>
      <input type="text" class="listFormInput" id="listName" name="listName" placeholder="Indsæt Navn Her" required />
    </div>
    `;

    HTML.listFormName = document.getElementById("listName");

    // Create List Form event listener
    HTML.todoConfigForm.addEventListener("submit", createListSubmit);
  } else if (action === "addCardPopup") {
    HTML.todoConfigPopupBox.classList.remove("hideElement");
    HTML.todoConfigTitle.textContent = "Opret Note";
    HTML.todoConfigFormBtn.textContent = "Opret";
    HTML.todoConfigFormContent.innerHTML = `
    <div>
      <label for="cardName">Note Navn</label>
      <input type="text" class="listFormInput" id="cardName" name="cardName" placeholder="Indsæt Tekst her" required />
    </div>
    <div>
      <label for="cardDesc">Note Indhold</label>
      <textarea class="listFormInput" id="cardDesc" name="cardDesc" placeholder="Indsæt Tekst her" required></textarea>
    </div>
    <div id="checklistContainer">
      <label>Tjekliste</label>
      <div id="checklistItems"></div>
    </div>
    <button type="button" id="addChecklistItem" class="addBtn"></button>
    `;

    HTML.cardFormName = document.getElementById("cardName");
    HTML.cardFormDesc = document.getElementById("cardDesc");

    // Checklist logic
    const checklistItemsDiv = document.getElementById("checklistItems");
    const addChecklistBtn = document.getElementById("addChecklistItem");
    const removeChecklistBtn = document.getElementById("removeChecklistItem");

    function addChecklistItem() {
      const itemDiv = document.createElement("div");
      itemDiv.className = "checklistItemRow";
      itemDiv.innerHTML = `
    <div class="checkListItem">
      <button type="button" class="removeChecklistItemBtn minusIcon">-</button>
      <input type="text" class="listFormInput checklistInput" placeholder="Tjekliste punkt" />
    </div>
  `;
      // Creating an event for the removeBtn, so on click it will delete the list element
      const removeBtn = itemDiv.querySelector(".removeChecklistItemBtn");
      removeBtn.addEventListener("click", () => {
        itemDiv.remove();
      });
      checklistItemsDiv.appendChild(itemDiv);
    }

    addChecklistBtn.addEventListener("click", addChecklistItem);

    // Add one item by default
    addChecklistItem();

    // Create List Form event listener
    HTML.todoConfigForm.addEventListener("submit", addCardSubmit);
  } else if (action === "editCardPopup") {
    const cardobject = context;
    HTML.todoConfigPopupBox.classList.remove("hideElement");
    HTML.todoConfigTitle.textContent = "Rediger Note";
    HTML.todoConfigFormBtn.textContent = "Bekræft";
    HTML.todoConfigFormContent.innerHTML = `
    <div>
      <label for="cardName">Titel</label>
      <input type="text" class="listFormInput" id="cardName" name="cardName" value="${cardobject.cardName}" required />
    </div>
    <div>
      <label for="cardDesc">Note Indhold</label>
      <textarea class="listFormInput" id="cardDesc" name="cardDesc" required>${cardobject.cardDesc}</textarea>
    </div>
    <div id="checklistContainer">
      <label>Tjekliste</label>
      <div id="checklistItems"></div>
    </div>
    <button type="button" id="addChecklistItem" class="addBtn"></button>
    `;

    HTML.cardFormName = document.getElementById("cardName");
    HTML.cardFormDesc = document.getElementById("cardDesc");

    // Checklist logic
    const checklistItemsDiv = document.getElementById("checklistItems");
    const addChecklistBtn = document.getElementById("addChecklistItem");
    const removeChecklistBtn = document.getElementById("removeChecklistItem");

    function addChecklistItem() {
      const itemDiv = document.createElement("div");
      itemDiv.className = "checklistItemRow";
      itemDiv.innerHTML = `
    <div class="checkListItem">
      <button type="button" class="removeChecklistItemBtn minusIcon">-</button>
      <input type="text" class="listFormInput checklistInput" placeholder="Tjekliste punkt" />
    </div>
  `;

      // Creating an event for the removeBtn, so on click it will delete the list element
      const removeBtn = itemDiv.querySelector(".removeChecklistItemBtn");
      removeBtn.addEventListener("click", () => {
        itemDiv.remove();
      });
      checklistItemsDiv.appendChild(itemDiv);
    }

    // Filing up chechlist with existing items
    if (cardobject.checklist && cardobject.checklist.length > 0) {
      cardobject.checklist.forEach((item) => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "checklistItemRow";
        itemDiv.innerHTML = `
      <div class="checkListItem">
        <button type="button" class="removeChecklistItemBtn minusIcon">-</button>
        <input type="text" class="listFormInput checklistInput" value="${item}" />
      </div>
      `;

        const removeBtn = itemDiv.querySelector(".removeChecklistItemBtn");
        removeBtn.addEventListener("click", () => {
          itemDiv.remove();
        });

        checklistItemsDiv.appendChild(itemDiv);
      });
    } else {
      // If the card has no checklist already, we add one empty row
      addChecklistItem();
    }

    addChecklistBtn.addEventListener("click", addChecklistItem);

    // upon submit call a function to save the data or smth??
    HTML.todoConfigForm.onsubmit = (event) => {
      event.preventDefault();
      event.stopPropagation();
      editCardSubmit(cardobject);
    };
  } else if (action === "deleteListConfirm") {
    const list = context;
    HTML.todoConfigPopupBox.classList.remove("hideElement");
    HTML.todoConfigTitle.textContent = "Slet Listen";
    HTML.todoConfigFormBtn.textContent = "Slet listen";
    HTML.todoConfigFormBtn.style = "background-color: var(--color-accent-alt);";
    HTML.todoConfigFormContent.innerHTML = `
 
      <p> Vil du slette listen <span>${list.listName}</span>?</p>
   
    `;

    // Delete List Form event listener
    HTML.todoConfigForm.onsubmit = (event) => {
      event.preventDefault();
      deleteList(list.id);
    };
  }
}

// ============================================================================
// LIST OPERATIONS
// ============================================================================

// Submit Functions for different popup forms, this will prevent duplication errors when form is submitted.
// If handlers are made to differentiate between the dynamically changed form and their respective outcomes.

// Submits for Create List Form
function createListSubmit(event) {
  event.preventDefault();
  const newListName = HTML.listFormName.value;
  addNewList(newListName);
  HTML.todoConfigPopupBox.classList.add("hideElement");
}

function addNewList(item) {
  // Create new list object
  const newList = {
    id: crypto.randomUUID(), // Unique identifier
    listName: item,
    listContents: [],
    finished: [],
  };

  // Push new list to lists array
  DATA.lists.push(newList);

  //Calling display list to display
  displayList(newList);

  // Save to local storage whenever a new list is added
  saveToLocal();
}

function displayList(item) {
  // Create new list in DOM
  const newListContainer = document.createElement("li");

  // Set attributes and inner HTML of list
  newListContainer.className = "todoList";
  newListContainer.id = `${item.id}`;
  newListContainer.innerHTML = `
    <div class="listBanner">
      <h2 class="title">${item.listName}</h2>
      <button type="button" class="crossBtn delete"></button>
    </div>
    <div class="listContents" id="content-${item.id}"></div>
    <div class="addGrp">
      <p>Tilføj Note</p>
      <button type="button" class="addBtn"></button>
    </div> 
  `;

  // Eventlistener for title element to edit listname
  const titleElement = newListContainer.querySelector(".title");
  titleElement.addEventListener("click", editList);

  // Eventlistener for button element to delete list
  const deleteBtn = newListContainer.querySelector(".delete");
  deleteBtn.addEventListener("click", () => todoConfigPopup("deleteListConfirm", item));

  // Add the new list to the <ul> container in DOM.
  HTML.todoMainContainer.appendChild(newListContainer);

  const addCardBtn = newListContainer.querySelector(".addBtn");
  addCardBtn.addEventListener("click", () => {
    VARS.currentListId = item.id;
    todoConfigPopup("addCardPopup");
  });

  const listContentContainer = newListContainer.querySelector(`#content-${item.id}`);
  listContentContainer.innerHTML = ""; // clear all old cards

  // Calling display card to display the lists card items
  item.listContents.forEach((card) => displayCard(card, item.id));

  // Logic for displaying finished cards below an 'finished' title
  if (item.finished && item.finished.length > 0) {
    const finishedTitle = document.createElement("p");
    finishedTitle.className = "finishedTitle";
    finishedTitle.textContent = "Færdige noter";
    listContentContainer.appendChild(finishedTitle);

    // Calling displaycard for each
    item.finished.forEach((card) => displayCard(card, item.id));
  }

  console.log(item);
}

function deleteList(id) {
  // hiding the popup that called us here
  HTML.todoConfigPopupBox.classList.add("hideElement");

  console.log(`removing the list ${id}`);

  // Remove the list from Data.lists
  const targetId = DATA.lists.findIndex((list) => list.id === id);
  DATA.lists.splice(targetId, 1);

  saveToLocal();

  // Removing from DOM
  const listContainer = document.getElementById(`${id}`);
  listContainer.remove();
}

// ============================================================================
// CARD OPERATIONS
// ============================================================================

// Submits for Add Card Form
function addCardSubmit(event) {
  console.log("addCardSubmit");
  event.preventDefault();
  const newCardName = HTML.cardFormName.value;
  const newCardDesc = HTML.cardFormDesc.value;

  // Gather checklist items
  const checklistInputs = document.querySelectorAll(".checklistInput");
  const checklist = Array.from(checklistInputs)
    .map((input) => input.value.trim())
    .filter((val) => val.length > 0);
  addNewCard(newCardName, newCardDesc, checklist);
  HTML.todoConfigPopupBox.classList.add("hideElement");
}

function editCardSubmit(cardobject) {
  console.log("editCardSubmit");

  const newCardName = HTML.cardFormName.value;
  const newCardDesc = HTML.cardFormDesc.value;

  // Gather checklist items
  const checklistInputs = document.querySelectorAll(".checklistInput");
  const checklist = Array.from(checklistInputs)
    .map((input) => input.value.trim())
    .filter((val) => val.length > 0);

  const parentList = DATA.lists.find((list) => list.listContents.some((card) => card.id === cardobject.id) || list.finished.some((card) => card.id === cardobject.id));

  console.log(parentList);

  // Finding the correct card inside eithr listcontents or finsihed list
  let cardArr = parentList.listContents;
  let cardIndex = cardArr.findIndex((card) => card.id === cardobject.id);

  console.log("found in listcontents");
  console.log(cardIndex);

  if (cardIndex === -1) {
    console.log("not found there, checking finished");
    cardArr = parentList.finished;
    cardIndex = cardArr.findIndex((card) => card.id === cardobject.id);

    console.log(cardIndex);
  }

  // updating the card data for the found card
  const cardToUpdate = cardArr[cardIndex];
  cardToUpdate.cardName = newCardName;
  cardToUpdate.cardDesc = newCardDesc;
  cardToUpdate.checklist = checklist;

  saveToLocal();

  HTML.todoConfigPopupBox.classList.add("hideElement");

  updateListContent(parentList);
}

function addNewCard(name, desc, checklist) {
  console.log("addnewCard");
  // Find the correct list to add the card to
  const listTargetId = VARS.currentListId;
  const listObject = DATA.lists.find((list) => list.id === listTargetId);

  // Create new card object
  const newCard = {
    id: crypto.randomUUID(),
    cardName: name,
    cardDesc: desc,
    checklist: checklist,
    done: false,
  };

  listObject.listContents.push(newCard);

  displayCard(newCard, listTargetId);

  // Save to local storage whenever a new card is added
  saveToLocal();
}

function displayCard(item, target) {
  // Update the list DOM, add the new card to the current list
  const listContentContainer = document.getElementById(`content-${target}`);

  const newCardContainer = document.createElement("article");
  newCardContainer.className = "listItem";
  newCardContainer.id = `${item.id}`;
  newCardContainer.dataset.listId = target;

  let checklistHTML = "";
  if (item.checklist && item.checklist.length > 0) {
    checklistHTML = `<ul class="cardChecklist">${item.checklist.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }

  newCardContainer.innerHTML = `
  <input type="checkbox" class="completeBox" ${item.done ? "checked" : ""}>
  <div class="cardBox ${item.done ? "done" : ""}">
    <div class="cardHeader">
    <h4 class="cardName">${item.cardName}</h4>
    <div class="cardButtons">
     <button type="button" class="editBtn"></button>
    <button type="button" class="deleteBtn crossIcon"></button>
    </div>
    </div>
    <div class="cardDetails hideElement">
 
    
    <p class="cardDesc">${item.cardDesc}</p>
    
    
    ${checklistHTML}
    </div>
    </div>
    
  `;

  listContentContainer.appendChild(newCardContainer);

  const cardBox = newCardContainer.querySelector(".cardBox");
  const cardDetails = newCardContainer.querySelector(".cardDetails");
  const cardHeader = newCardContainer.querySelector(".cardHeader");

  // Adding eventlisteners to the card

  // eventlistener for deleting
  const deleteCardBtn = newCardContainer.querySelector(".deleteBtn");
  deleteCardBtn.addEventListener("click", () => deleteCard(item.id));

  // eventlistener for editing
  const editCardBtn = newCardContainer.querySelector(".editBtn");
  editCardBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    todoConfigPopup("editCardPopup", item);
  });

  // Hiding ot showing details of the card
  cardBox.addEventListener("click", function (event) {
    event.preventDefault(); // Disable default behavior of the btn, if any
    cardDetails.classList.toggle("hideElement");
    cardHeader.classList.toggle("line");
    console.log(cardDetails);
  });

  // Eventlistener for card completion
  const completeBtn = newCardContainer.querySelector(".completeBox");
  completeBtn.addEventListener("click", handleNoteCompletion);

  function handleNoteCompletion() {
    // Toggling the styling of the cardbox
    cardBox.classList.toggle("done");

    // setting the value of isDone to the checkbox ( true / false )
    const isDone = completeBtn.checked;

    // finding the parentlist and correct cardindex
    const parentList = DATA.lists.find((list) => list.id === target);
    if (!parentList) return;

    if (isDone) {
      // Find the object in the listcontent, mark it done, then move it to finishedarray
      const cardIndex = parentList.listContents.findIndex((card) => card.id === item.id);
      if (cardIndex === -1) return;
      const [cardObj] = parentList.listContents.splice(cardIndex, 1);
      cardObj.done = true;
      parentList.finished.push(cardObj);
    } else {
      // Find the object in the finished array, mark it undone, then move it to listarray
      const cardIndex = parentList.finished.findIndex((c) => c.id === item.id);
      if (cardIndex === -1) return;
      const [cardObj] = parentList.finished.splice(cardIndex, 1);
      cardObj.done = false;
      parentList.listContents.push(cardObj);
    }

    saveToLocal();
    updateListContent(parentList);
  }
}

function deleteCard(cardId) {
  console.log(`removing the card ${cardId}`);

  const cardElement = document.getElementById(cardId);
  if (!cardElement) return;

  // getting the list that the card belongs to from dataset
  const listId = cardElement.dataset.listId;
  const listObject = DATA.lists.find((list) => list.id === listId);

  console.log(`the target id ${listId}`);
  console.log(listObject);

  // remove from listContents if found there
  let cardIndex = listObject.listContents.findIndex((card) => card.id === cardId);
  if (cardIndex !== -1) listObject.listContents.splice(cardIndex, 1);

  // if it wasnt found there, remove from finished list
  cardIndex = listObject.finished.findIndex((card) => card.id === cardId);
  if (cardIndex !== -1) listObject.finished.splice(cardIndex, 1);

  saveToLocal();

  // Remove the card from the DOM
  cardElement.remove();
  updateListContent(listObject);
}

// Function for updating the cards inside the list
function updateListContent(item) {
  let newListContainer = document.getElementById(item.id);

  const listContentContainer = newListContainer.querySelector(`#content-${item.id}`);
  listContentContainer.innerHTML = ""; // clearing all old cards

  // Displaying the cards again
  item.listContents.forEach((card) => displayCard(card, item.id));

  // Finished section for the finished cards
  if (item.finished && item.finished.length > 0) {
    const finishedHeader = document.createElement("p");
    finishedHeader.className = "finishedHeader";
    finishedHeader.textContent = "Færdige noter";
    listContentContainer.appendChild(finishedHeader);

    item.finished.forEach((card) => displayCard(card, item.id));
  }
}

function editList() {
  console.log("editlist");
  const listTitle = this;
  const listId = this.parentElement.parentElement.id;
  console.log("editing list", listId);

  // Creating an input field
  const input = document.createElement("input");
  input.type = "text";
  input.value = listTitle.textContent;
  input.className = "titleInput";

  // Hiding the title and showing the input field
  listTitle.style.display = "none";
  listTitle.parentElement.insertBefore(input, listTitle.nextSibling);
  input.focus();

  function saveTitle() {
    const newTitle = input.value.trim();
    listTitle.textContent = newTitle;
    listTitle.style.display = "block";
    input.remove();

    const listObject = DATA.lists.find((list) => list.id === listId);

    if (listObject) listObject.listName = newTitle;

    console.log(listObject);

    saveToLocal();
  }

  input.addEventListener("blur", saveTitle);
  input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      saveTitle();
    }
  });
}
