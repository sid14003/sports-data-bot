
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "Sports Data Bot",
    status: "running",
    message: "Sports data API is ready"
  });
});

app.get("/matches", (req, res) => {
  res.json({
    source: "LFP Algeria",
    matches: [],
    message: "Match collection will be added next"
  });
});

app.listen(PORT, () => {
  console.log(`Sports Data Bot running on port ${PORT}`);
});
