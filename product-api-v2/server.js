
const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

const FILE = './products.json';

// Read data
const getProducts = () =>
    JSON.parse(fs.readFileSync(FILE, 'utf8'));

// Save data
const saveProducts = (data) =>
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

// GET all products + search + category filter
app.get('/api/products', (req, res) => {
    let products = getProducts();

    if (req.query.search) {
        products = products.filter(p =>
            p.name.toLowerCase().includes(req.query.search.toLowerCase())
        );
    }

    if (req.query.category) {
        products = products.filter(p =>
            p.category.toLowerCase() === req.query.category.toLowerCase()
        );
    }

    res.json(products);
});

// GET product by ID
app.get('/api/products/:id', (req, res) => {
    const product = getProducts().find(
        p => p.id === Number(req.params.id)
    );

    if (!product)
        return res.status(404).json({message: 'Product not found'});

    res.json(product);
});

// POST - Create
app.post('/api/products', (req, res) => {
    const products = getProducts();
    const {name, price, category, stock} = req.body;

    if (!name || typeof name !== 'string' ||
        typeof price !== 'number' || price < 0 ||
        !category || typeof category !== 'string' ||
        !Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({message: 'Invalid product details'});
    }

    const product = {
        id: Math.max(0, ...products.map(p => p.id)) + 1,
        name: name.trim(),
        price,
        category: category.trim(),
        stock
    };

    products.push(product);
    saveProducts(products);

    res.status(201).json(product);
});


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

});


// PUT - Full update
app.put('/api/products/:id', (req, res) => {
    const products = getProducts();
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1)
        return res.status(404).json({message: 'Product not found'});

    const {name, price, category, stock} = req.body;

    if (!name || typeof name !== 'string' ||
        typeof price !== 'number' || price < 0 ||
        !category || typeof category !== 'string' ||
        !Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({message: 'Invalid product details'});
    }

    products[index] = {
        id: products[index].id,
        name: name.trim(),
        price,
        category: category.trim(),
        stock
    };

    saveProducts(products);
    res.json(products[index]);
});

// PATCH - Partial update
app.patch('/api/products/:id', (req, res) => {
    const products = getProducts();
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product)
        return res.status(404).json({message: 'Product not found'});

    const allowed = ['name', 'price', 'category', 'stock'];
    const fields = Object.keys(req.body);

    if (!fields.length || fields.some(f => !allowed.includes(f)))
        return res.status(400).json({message: 'Invalid update fields'});

    const updated = {...product, ...req.body};

    if (typeof updated.name !== 'string' || !updated.name.trim() ||
        typeof updated.price !== 'number' || updated.price < 0 ||
        typeof updated.category !== 'string' || !updated.category.trim() ||
        !Number.isInteger(updated.stock) || updated.stock < 0) {
        return res.status(400).json({message: 'Invalid product details'});
    }

    Object.assign(product, updated, {
        name: updated.name.trim(),
        category: updated.category.trim()
    });

    saveProducts(products);
    res.json(product);
});

// DELETE
app.delete('/api/products/:id', (req, res) => {
    const products = getProducts();
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1)
        return res.status(404).json({message: 'Product not found'});

    const deleted = products.splice(index, 1);
    saveProducts(products);

    res.json({message: 'Product deleted', product: deleted[0]});
});

app.listen(3000, () =>
    console.log('API running on http://localhost:3000')
);
