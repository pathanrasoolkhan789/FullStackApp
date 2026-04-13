
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

app.get("/test", (req, res) => {
    console.log("API HIT");
    res.json({ status: "success from Node server 🚀" });
});

app.listen(8000, () => {
    console.log("Server running on http://localhost:8000");
});
