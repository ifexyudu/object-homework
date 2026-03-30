function describeProduct(product) {
  console.log(
    "Product: " + product.name +
    " | Price: ₦" + product.price +
    " | Stock: " + product.stock + " units"
  );
}

let product1 = { name: "Indomie", price: 150, stock: 200 };
let product2 = { name: "Rice", price: 45000, stock: 50 };
let product3 = { name: "Milk", price: 1200, stock: 80 };

describeProduct(product1);
describeProduct(product2);
describeProduct(product3);