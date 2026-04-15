import express from "express";
import multer from "multer";
import { analyzeResume } from "../services/aiService.js";

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    const result = await analyzeResume(req.file);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Analysis failed" });
  }
});

export default router;