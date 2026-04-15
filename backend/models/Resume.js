const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  filename: String,
  text: String,
  analysis: Object,
  score: Number,
}, { timestamps: true });

module.exports = mongoose.model("Resume", ResumeSchema);