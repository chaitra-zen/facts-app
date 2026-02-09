const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("Backend is running"); 
});

app.get("/api/facts", (req, res) => {
  res.json([
    { id: 1, fact: "The sun is a star" },
    { id: 2, fact: "Water boils at 100°C" },
    { id: 3, fact: "Earth has one moon" }
  ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

