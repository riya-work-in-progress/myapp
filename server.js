const express = require('express'); // Import the Express module

const app = express(); // Create an instance of the Express application

app.post('/api/products', (req, res) => {

    const newProduct = {

        id: products.length + 1,

        name: req.body.name,

        price: req.body.price

    };



    products.push(newProduct);



    res.status(201).json(newProduct);

}); // Define a POST route to add a new product to the list, returning the newly created product with a 201 status code


app.use(express.json()); // Middleware to parse JSON request bodies
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1000 }
]; // Sample product data

app.get('/api/products', (req, res) => {
    res.json(products);
}); // Define a GET route to retrieve the list of products


app.listen(3000, () => {
    console.log("Server is running on port 3000");
}); // Start the server and listen on port 3000, logging a message when the server is running

//Get - read products , Post - create products, Put - update products, Delete - delete products
