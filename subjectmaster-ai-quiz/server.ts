import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API endpoint to generate quiz questions
app.post("/api/quiz/generate", async (req, res) => {
  const { topic, apiKey } = req.body;
  const key = apiKey || process.env.GEMINI_API_KEY;

  if (!topic) {
    return res.status(400).json({ error: "Topic is required" });
  }

  if (!key) {
    return res.status(400).json({ error: "API Key is required. Please provide it in the UI." });
  }

  try {
    // Initialize Gemini with the provided or environment key
    const ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `Generate 5 multiple-choice questions about "${topic}". 
    Each question must have exactly 4 options and one clearly identified answer.
    The response must be a JSON array of objects with the structure: { "question": "string", "options": ["string", "string", "string", "string"], "answer": "string" }.
    Ensure the questions are accurate and challenging.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              answer: { type: Type.STRING },
            },
            required: ["question", "options", "answer"],
          },
        },
      },
    });

    const questions = JSON.parse(response.text || "[]");
    res.json(questions);
  } catch (error) {
    console.error("Error generating quiz:", error);
    res.status(500).json({ error: "Failed to generate quiz questions" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
