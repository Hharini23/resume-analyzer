import { analyzeResume } from "../services/aiService.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Extract text from uploaded file (assuming text already extracted OR stored in req.body.text)
    const resumeText = req.body.text;

    if (!resumeText) {
      return res.status(400).json({ message: "Resume text missing" });
    }

    const analysis = await analyzeResume(resumeText);

    return res.status(200).json({
      success: true,
      analysis,
    });

  } catch (error) {
    console.error("Controller Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};