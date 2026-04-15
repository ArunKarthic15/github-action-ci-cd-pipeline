const express = require("express");

const app = express(); // Fixed: changed 'express)' to 'express()'
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    // Fixed: corrected JSON brackets and quotes
    res.status(200).json({ status: "ok", message: "Hello World" }); 
});

app.get("/health", (req, res) => {
    // Fixed: corrected JSON brackets and arrow function syntax
    res.status(200).json({ status: "ok", message: "Server is healthy" });
});

if (require.main === module) {
    app.listen(PORT, () => {
        // Fixed: corrected template literal syntax ${PORT} and closing parentheses
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;