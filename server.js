const express = require("express");
const app = express();

const PORT = 3000;

// Middleware to read JSON from request body
app.use(express.json());

// Temporary in-memory data (fake database)
let equipment = [
    { id: 1, name: "Crusher A", status: "Running" },
    { id: 2, name: "Screen B", status: "Stopped" }
];


// =============================
// GET all equipment
// =============================
app.get("/equipment", (req, res) => {
    res.json(equipment);
});


// =============================
// GET equipment by ID
// =============================
app.get("/equipment/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const item = equipment.find(e => e.id === id);

    if (!item) {
        return res.status(404).send("Equipment not found");
    }

    res.json(item);
});


// =============================
// POST new equipment
// =============================
app.post("/equipment", (req, res) => {
    const newItem = {
        id: equipment.length + 1,
        name: req.body.name,
        status: req.body.status
    };

    equipment.push(newItem);
    res.status(201).json(newItem);
});


// =============================
// UPDATE equipment
// =============================
app.put("/equipment/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const item = equipment.find(e => e.id === id);

    if (!item) {
        return res.status(404).send("Equipment not found");
    }

    item.name = req.body.name || item.name;
    item.status = req.body.status || item.status;

    res.json(item);
});


// =============================
// DELETE equipment
// =============================
app.delete("/equipment/:id", (req, res) => {
    const id = parseInt(req.params.id);
    equipment = equipment.filter(e => e.id !== id);
    res.send("Deleted successfully");
});


// =============================
// Root test route
// =============================
app.get("/", (req, res) => {
    res.send("Backend is running successfully 🚀");
});


// =============================
// Start server
// =============================
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
