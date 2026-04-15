import pdf from "pdf-parse";
import axios from "axios";

export const analyzeResume = async (file) => {
  const data = await pdf(file.buffer);
  const text = data.text.toLowerCase();

  // ❌ Not a resume
  if (text.length < 200) {
    return { error: "Invalid resume file" };
  }

  try {
    // 🔥 TRY AI FIRST
    const prompt = `
Analyze this resume and return JSON:

{
  "score": number,
  "level": "Excellent/Good/Average/Needs Improvement",
  "skills": [],
  "missingSkills": [],
  "suggestions": [],
  "summary": ""
}

Resume:
${text}
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );

    const aiText =
      response.data.candidates[0].content.parts[0].text;

    const cleaned = aiText.replace(/```json|```/g, "");
    return JSON.parse(cleaned);

  } catch (err) {
    console.log("⚠️ AI quota exceeded → using fallback");

    // 🔥 FALLBACK LOGIC
    let score = 50;
    let suggestions = [];
    let skills = [];

    const skillList = ["java", "python", "react", "node", "sql"];

    skillList.forEach(skill => {
      if (text.includes(skill)) {
        score += 5;
        skills.push(skill);
      }
    });

    if (!text.includes("experience"))
      suggestions.push("Add experience section");

    if (!text.includes("project"))
      suggestions.push("Add projects");

    if (!text.includes("skills"))
      suggestions.push("Add skills section");

    if (text.length < 800)
      suggestions.push("Increase resume content");

    return {
  score,

  level:
    score > 80 ? "Excellent" :
    score > 60 ? "Good" :
    score > 40 ? "Average" : "Needs Improvement",

  skills,
  missingSkills: skillList.filter(s => !skills.includes(s)),

  sections: {
    education: text.includes("education"),
    experience: text.includes("experience"),
    projects: text.includes("project"),
    skills: text.includes("skills"),
  },

  keywordScore: Math.min(skills.length * 10, 100),

  experienceLevel:
    text.includes("intern") ? "Fresher" :
    text.includes("year") ? "Experienced" : "Unknown",

  suggestions,

  improvements: [
    "Use bullet points",
    "Add measurable achievements",
    "Use action verbs (Developed, Built)",
    "Improve formatting consistency"
  ],

  summary:
    score > 70
      ? "Your resume is strong and ATS-friendly."
      : "Your resume needs improvement to pass ATS filters.",
};
  }
};