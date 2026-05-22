const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// API
app.post("/booking", (req, res) => {
  console.log("New Booking:", req.body);
  res.json({ message: "Booking received ✅" });
});

app.get("/", (req, res) => {
  res.send("Backend chal raha hai 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});