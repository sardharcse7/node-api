const db = require("../config/db");

exports.getProducts = (req, res) => {
   db.query("SELECT * FROM products", (err, result) => {
    if(err) throw err;
    res.json(result);
   });
};

exports.addProduct = (req, res) => {
    const { name, price } = req.body;
    db.query("INSERT INTO products (name, price) VALUES (?, ?)", [name, price], (err, result) => {
        if(err) throw err;
        res.json({ message: "Product added successfully", product: result });
    });
};

exports.getProductById = (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM products WHERE id = ?", [id], (err, result) => {
        if(err) throw err;
        res.json(result);
    });
};

exports.updateProduct = (req, res) => {
    const { id } = req.params;
    const { name, price } = req.body;
    db.query("UPDATE products SET name = ?, price = ? WHERE id = ?", [name, price, id], (err, result) => {  
        if(err) throw err;
        res.json({ message: "Product updated successfully", product: result });
    })
};
