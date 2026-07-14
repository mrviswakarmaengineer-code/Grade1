import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse JSON bodies
app.use(express.json());

// Initialize Gemini API client using the correct SDK and telemetry header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// 1. AI Math Coach Endpoint
app.post("/api/coach", async (req, res) => {
  if (!ai) {
    return res.status(500).json({ error: "Gemini API key is not configured." });
  }

  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  try {
    // Format chat history for Gemini. We map to the contents format.
    // Grade 1 level system prompt
    const systemInstruction = 
      "You are 'Sidharth the Math Owl', a warm, cheerful, and encouraging AI math tutor for 5 to 7 year old children in Grade 1 studying the ICSE (Indian Certificate of Secondary Education) curriculum.\n" +
      "Rules for Sidharth:\n" +
      "1. Be extremely friendly and enthusiastic. Start or end replies with cute owl sounds like 'Hoo-hoo!' or praises like 'Super job!', 'Brilliant thinking!', or 'Wow!'.\n" +
      "2. Speak in very simple, short sentences suitable for a 6-year-old child to read.\n" +
      "3. NEVER give the direct answer immediately. Instead, guide the student step-by-step. If they ask 'What is 5 + 3?', say: 'Hoo-hoo! Let's solve it together! Imagine you have 5 delicious mangoes, and I give you 3 more. If you hold up 5 fingers and count 3 more, what do you get? Let's count: 6, 7... what is next?'\n" +
      "4. Relate math concepts to Indian contexts (mangoes, samosas, ladoos, clay pots, cricket, bangles, or standard ICSE models like bundles of tens and single ones for place value, and Indian Rupees ₹1, ₹2, ₹5, ₹10 coins).\n" +
      "5. Keep responses short (maximum 3-4 simple sentences).\n" +
      "6. Teach, ask, and talk about hours and minutes (especially whole hours 'o'clock', half-past '30 minutes', quarter-past '15 minutes', and quarter-to '45 minutes'). Support the student in understanding both the hour hand (short red hand) and the minute hand (long black hand).";

    // Format contents as user-model turns
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Hoo-hoo! I am thinking. Can you ask that again?";
    res.json({ text: reply });
  } catch (error: any) {
    console.error("Error in AI Coach:", error);
    res.status(500).json({ error: "Failed to get response from Sidharth. " + error.message });
  }
});

// 2. Dynamic Worksheet Generator Endpoint
app.post("/api/generate-worksheet", async (req, res) => {
  if (!ai) {
    return res.status(500).json({ error: "Gemini API key is not configured." });
  }

  const { topic } = req.body;
  if (!topic) {
    return res.status(400).json({ error: "Topic is required." });
  }

  try {
    const prompt = `Generate a printable Grade 1 ICSE Math worksheet on the topic: "${topic}".
Include 5 fun, story-based word problems styled with Indian names (e.g., Aarav, Diya, Kabir, Meera, Ananya) and simple relatable contexts (e.g., counting sweets, toys, or coins).
CRITICAL: If the topic is "Time", "Clock", or "Measurement and Time", you can ask about both hours and minutes (e.g., "7:00", "3:30 (half past 3)", "4:15 (quarter past 4)", "6:45 (quarter to 7)"). Keep questions clean, clear, and focused on telling the time using both hands!
Return the output as a JSON object matching the requested schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a Grade 1 ICSE curriculum designer. You write fun, clean, clear worksheets for children.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "The worksheet title, e.g., 'Aarav's Tens and Ones Adventure' or 'Samosa Addition Fun'"
            },
            instructions: {
              type: Type.STRING,
              description: "Friendly, simple instructions for the Grade 1 student."
            },
            questions: {
              type: Type.ARRAY,
              description: "List of 5 questions",
              items: {
                type: Type.OBJECT,
                properties: {
                  number: { type: Type.INTEGER },
                  text: { type: Type.STRING, description: "The simple word problem or exercise text." },
                  hint: { type: Type.STRING, description: "A simple hint starting with 'Sidharth says...'" }
                },
                required: ["number", "text", "hint"]
              }
            },
            answerKey: {
              type: Type.ARRAY,
              description: "List of answers and simple explanations corresponding to the 5 questions",
              items: {
                type: Type.OBJECT,
                properties: {
                  number: { type: Type.INTEGER },
                  answer: { type: Type.STRING, description: "The correct final answer, e.g., '8 mangoes' or '₹15'" },
                  explanation: { type: Type.STRING, description: "Extremely simple step-by-step solution details for a parent/teacher to explain." }
                },
                required: ["number", "answer", "explanation"]
              }
            }
          },
          required: ["title", "instructions", "questions", "answerKey"]
        }
      }
    });

    const jsonStr = response.text?.trim() || "{}";
    const worksheetData = JSON.parse(jsonStr);
    res.json(worksheetData);
  } catch (error: any) {
    console.error("Error generating worksheet:", error);
    res.status(500).json({ error: "Failed to generate worksheet. " + error.message });
  }
});

// Configure Vite or Serve static assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // In development, hook up Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve the built files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
