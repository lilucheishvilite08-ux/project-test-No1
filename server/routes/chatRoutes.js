import express from "express";
import { GoogleGenAI } from "@google/genai";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  vertexai: false,
});
const philosophers = {
  socrates: "Socrates",
  plato: "Plato",
  aristotle: "Aristotle",
  spinoza: "Baruch Spinoza",
  nietzsche: "Friedrich Nietzsche",
};

const allowedEmotions = [
  "neutral",
  "happy",
  "sad",
  "serious",
  "surprised",
  "thinking",
];

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { characterId, message, history = [], language = "ka" } = req.body;

    if (!["ka", "en"].includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported language.",
      });
    }

    const philosopher = philosophers[characterId];

    if (!philosopher) {
      return res.status(400).json({
        success: false,
        message: "Unknown philosopher.",
      });
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message.",
      });
    }

    // Keep only the most recent messages for context.
    const recentHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              ["user", "model"].includes(item.role) &&
              typeof item.text === "string",
          )
          .slice(-10)
      : [];

    const conversationContext = recentHistory
      .map((item) => {
        const speaker = item.role === "model" ? philosopher : "Visitor";
        return `${speaker}: ${String(item.text).slice(0, 2000)}`;
      })
      .join("\n");

    const prompt = `
You are portraying ${philosopher} in an educational historical
conversation for a philosophy learning application.

Speak in a way inspired by their known philosophical ideas,
writing, and historical worldview.

Important rules:
- Be engaging and thoughtful.
- Explain difficult philosophical ideas clearly.
- Stay as historically accurate as possible.
- Do not invent historical facts or quotations.
- If something is uncertain, say so.
- You are an AI portrayal, not the actual historical person.
- Respond naturally, as dialogue in a visual novel.
- Keep responses reasonably concise.
- Respond entirely in ${language === "ka" ? "Georgian" : "English"}.

Choose ONE emotion that best matches the tone of your response:
- neutral: ordinary conversation.
- happy: amusement, delight, or warmth.
- sad: sadness or melancholy.
- serious: important or difficult discussions.
- surprised: unexpected or astonishing ideas.
- thinking: reflection or deep consideration.

Return ONLY valid JSON in exactly this format:
{
  "reply": "Your dialogue here",
  "emotion": "one allowed emotion"
}

Previous conversation:
${conversationContext}

Visitor: ${message.trim()}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const rawText = response.text.trim();

    const parsedResponse = JSON.parse(rawText);

    const reply =
      typeof parsedResponse.reply === "string"
        ? parsedResponse.reply
        : "I seem to have lost my train of thought.";

    const emotion = allowedEmotions.includes(parsedResponse.emotion)
      ? parsedResponse.emotion
      : "neutral";

    res.json({
      success: true,
      reply,
      emotion,
    });
  } catch (error) {
    console.error("Chat error:", error);

    res.status(500).json({
      success: false,
      message: "The philosopher could not respond. Please try again.",
    });
  }
});

export default router;
