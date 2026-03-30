let inventory = [
  { item: "Pen", price: 50, quantity: 200 },
  { item: "Notebook", price: 350, quantity: 80 },
  { item: "Ruler", price: 100, quantity: 150 },
  { item: "Eraser", price: 30, quantity: 300 },
  { item: "Marker", price: 200, quantity: 60 }
];

let totalInventoryValue = 0;
let highestValue = 0;
let highestItem = "";

for (let i = 0; i < inventory.length; i++) {
  let current = inventory[i];
  let stockValue = current.price * current.quantity;

  totalInventoryValue += stockValue;

  if (stockValue > 15000) {
    console.log(current.item + ":", stockValue);
  }

  if (stockValue > highestValue) {
    highestValue = stockValue;
    highestItem = current.item;
  }
}

console.log("Highest Value Item:", highestItem, "-", highestValue);

console.log("Total Inventory Value:", totalInventoryValue);