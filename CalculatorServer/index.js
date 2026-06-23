const express = require("express");

const app = express();
const PORT = 3000;

// Home route
app.get("/", (req, res) => {
    res.send("Calculator Server is running");
});

// ADD
app.get("/add", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
   res.send(`Addition Result is: ${a + b}`);
});

// SUBTRACT
app.get("/subtract", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    res.send(`Result: ${a - b}`);
});

// MULTIPLY
app.get("/multiply", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    res.send(`Result: ${a * b}`);
});

// DIVIDE
app.get("/divide", (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);

    if (b === 0) {
        return res.send("Cannot divide by zero");
    }

    res.send(`Result: ${a / b}`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});