
import express from "express";
import { getLfpCalendar } from "./sources/lfp.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.json({
    name: "Sports Data Bot",
    status: "running",
    message: "Sports API is ready"
  });
});

// اختبار جلب صفحة الرابطة الجزائرية
app.get("/lfp/calendar", async (req, res) => {
  try {
    const data = await getLfpCalendar();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      source: "LFP Algeria",
      status: "error",
      message: error.message
    });
  }
});

// قائمة المباريات
app.get("/matches", (req, res) => {
  res.json({
    matches: [],
    message: "Match extraction is not implemented yet"
  });
});

app.listen(PORT, () => {
  console.log(`Sports Data Bot running on port ${PORT}`);
});
