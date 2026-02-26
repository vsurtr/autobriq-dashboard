const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve files inside "public"
app.use(express.static(path.join(__dirname, "public")));

// Home route -> serve your index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Auto-Briq running at http://localhost:${PORT}`);
});