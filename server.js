const express = require('express'); // Import the Express module

const app = express(); // Create an instance of the Express application

app.use(express.json()); // Middleware to parse JSON request bodies

const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1000 }
]; // Sample product data

app.post('/api/products', (req, res) => {

    const newProduct = {

        id: products.length === 0
         ? 1
         : Math.max(...products.map(p => p.id)) + 1,

        name: req.body.name,

        price: req.body.price

    };



    products.push(newProduct);



    res.status(201).json(newProduct);

}); // Define a POST route to add a new product to the list, returning the newly created product with a 201 status code


// POST - Add multiple products at once
app.post('/api/products/bulk', (req, res) => {

    const newProducts = req.body;

    if (!Array.isArray(newProducts) || newProducts.length === 0) {
        return res.status(400).json({
            message: "Please provide an array of products"
        });
    }

    const addedProducts = newProducts.map((product, index) => ({
        id: products.length === 0
            ? index + 1
            : Math.max(...products.map(p => p.id)) + index + 1,
        name: product.name,
        price: product.price
    }));

    products.push(...addedProducts);

    res.status(201).json({
        message: `${addedProducts.length} products added successfully`,
        products: addedProducts
    });

}); //  Define a POST route to add multiple products at once, validating the input and returning the added products with a success message

// GET - Read one product by ID
app.get('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
});

app.get('/api/products', (req, res) => {
    res.json(products);
}); // Define a GET route to retrieve the list of products

// PUT - Update a product by ID
app.put('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    product.name = req.body.name;
    product.price = req.body.price;

    res.json(product);
});

// DELETE - Remove a product by ID
app.delete('/api/products/:id', (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
    }

    products.splice(productIndex, 1);

    res.json({ message: "Product deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
}); // Start the server and listen on port 3000, logging a message when the server is running

//Get - read products , Post - create products, Put - update products, Delete - delete products
