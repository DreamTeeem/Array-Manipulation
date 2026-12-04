
let shoppingList = [];



function addItem(item) {
  if (!shoppingList.includes(item)) {
    shoppingList.push(item);
  }
}


function removeLastItem() {
  shoppingList.pop();
}


function displayList() {
  console.log(shoppingList);
}


function filterItems(searchTerm) {
  return shoppingList.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );
}


addItem("Milk");
addItem("Bread");
addItem("Eggs");
addItem("Milk");

displayList();

removeLastItem();

displayList();


console.log(filterItems("mi"));


const itemInput = document.getElementById("item-input");
const addButton = document.getElementById("add-item");
const removeButton = document.getElementById("remove-item");
const shoppingListElement = document.getElementById("shopping-list");
