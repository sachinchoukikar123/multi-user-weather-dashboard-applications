const express = require("express");
const router = express.Router(); // 🔥 MUST BE HERE

const {
  ChatGoogleGenerativeAI,
} = require("@langchain/google-genai");

// GEMINI MODEL
const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
  model: "gemini-1.5-flash",
});

// AI ROUTE
router.post("/", async (req, res) => {
  try {
    const question = req.body?.question || "";
    const weather = req.body?.weather || {};

    const prompt = `
You are an AI Weather Assistant.

User Question:
${question}

Weather Data:
${JSON.stringify(weather)}

Give short and useful weather advice.
`;

    const result = await model.invoke([
      ["human", prompt]
    ]);

    res.json({
      answer: result.content,
    });

  } catch (err) {
    console.log("AI Error:", err);

    res.status(500).json({
      message: "AI Server Error",
      error: err.message,
    });
  }
});

module.exports = router;