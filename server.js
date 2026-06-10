const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Avalara API is running!");
});

app.post("/tax", async (req, res) => {

    const { street, city, state, zip } = req.body;

    res.json({
        success: true,
        street,
        city,
        state,
        zip
    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});