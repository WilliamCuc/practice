const button = document.getElementById("button");
const buttonCount = document.getElementById("contador");
const countDisplay = document.getElementById("count");
const buttonToggleText = document.getElementById("toggleText");
const text = document.getElementById("text");
const textValidate = document.getElementById("textValidate");
const validateButton = document.getElementById("validateButton");
const characterCount = document.getElementById("characterCount");
const characterCountDisplay = document.getElementById("characterCountDisplay");
const inputField = document.getElementById("inputField");
const addButton = document.getElementById("addButton");
const itemList = document.getElementById("itemList");
let items = ["elemento 1", "elemento 2", "elemento 3"];

let count = 0;

button.addEventListener("click", () => {
  button.textContent = "Clicked!";
});

buttonCount.addEventListener("click", () => {
  count += 1;
  countDisplay.textContent = count;
});

buttonToggleText.addEventListener("click", () => {
  if (text.style.display === "none") {
    text.style.display = "block";
  } else {
    text.style.display = "none";
  }
});

function handleShowText() {
  const textArea = document.getElementById("textarea").value;
  const showText = document.getElementById("showText");

  showText.textContent = textArea;
}

validateButton.addEventListener("click", () => {
  const inputText = textValidate.value;
  const isValid = inputText.length > 0;
  if (isValid) {
    alert("Tiene texto");
  } else {
    alert("Ok");
  }
});

function characterCountFunction() {
  const inputText = characterCount.value;
  const count = inputText.length;
  characterCountDisplay.textContent = count;
}

addButton.addEventListener("click", () => {
  const newItemText = inputField.value;
  if (newItemText.trim().length > 0) {
    items.push(newItemText);
    renderList();
    inputField.value = "";
  }
});

function deleteItem(event) {
  const deleteButton = event.target;
  const listItem = deleteButton.parentElement;
  const itemText = listItem.firstChild.textContent;

  const itemIndex = items.indexOf(itemText);
  if (itemIndex > -1) {
    items.splice(itemIndex, 1);
  }
  renderList();
}

function renderList() {
  itemList.innerHTML = "";
  items.forEach((item) => {
    const listItem = document.createElement("li");

    const itemText = document.createElement("span");

    itemText.textContent = item;
    itemText.addEventListener("click", successItem);
    listItem.appendChild(itemText);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Eliminar";
    deleteButton.addEventListener("click", deleteItem);
    listItem.appendChild(deleteButton);

    itemList.appendChild(listItem);
  });
}

function successItem(event) {
  const itemSpan = event.target;
  itemSpan.style.textDecoration = "line-through";
}
