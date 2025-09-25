const express = require("express");
const { test } = require("media-typer");
const app = express();

app.use(express.json());

//

/*
app.get(); // Crate
app.post(); // Read
app.put(); // Update
app.delete(); // Delete
*/

const testData = [
  { id: 1, product: "rasa" },
  { id: 2, product: "pepsi" },
  { id: 3, product: "vytautas" },
  { id: 4, product: "mountain dew" },
  { id: 5, product: "sprite" },
];

//all product list
app.get("/drinkShop/products", (request, response) => {
  response.send(testData);
});

// Crate (get)

app.get("/drinkShop/products/:id", (request, response) => {
  const product = testData.find(
    (product) => product.id === parseInt(request.params.id)
  );

  if (!product) {
    response.status(404).send("not found");
  }

  response.send(product);
});

// Read record (post)

app.post("/drinkShop/products", (request, response) => {
  const newProduct = {
    id: testData.length + 1,
    product: "Tea",
  };

  testData.push(newProduct);
  response.send(testData);
});

// update record (put)

app.put("/drinkShop/products/:id", (request, response) => {
  const myProduct = testData.find(
    (product) => product.id === parseInt(request.params.id)
  );

  if (!myProduct) {
    response.status(404).send("not found");
  }

  myProduct.product = "Tea";
  response.send(myProduct);
});

// Delete record

app.delete("/drinkShop/products/:id", (request, response) => {
  const myProduct = testData.find(
    (product) => product.id === parseInt(request.params.id)
  );

  if (!myProduct) {
    response.status(404).send("not found");
  }

  const productIndex = testData.indexOf(myProduct);
  testData.splice(productIndex, 1);

  response.send(myProduct);
});

//

app.listen(3000, () => {
  console.log("serveris veikia");
});
