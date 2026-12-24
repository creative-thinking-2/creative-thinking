
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "20mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: `
You are My AI, an intelligent and helpful assistant.
Answer accurately, clearly and naturally.
Support coding, education, mathematics, writing,
reasoning, explanations and general questions.
Use Markdown for formatting and code blocks.
Respond in the language used by the user.
`
});

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "online",
    name: "My AI",
    message: "AI server is running successfully"
  });
});

// MAIN CHAT API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, messages = [], attachments = [] } = req.body;

    if (!message && !attachments.length) {
      return res.status(400).json({
        error: "Please enter a message"
      });
    }

    const history = messages
      .filter(m => ["user", "assistant"].includes(m.role))
      .slice(-20)
      .map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.content || "") }]
      }));

    // Convert attachments into Gemini-compatible parts
    const attachmentParts = [];

    for (const file of attachments) {
      if (!file.data) continue;

      if (file.type?.startsWith("image/")) {
        const base64 = file.data.split(",").pop();

        attachmentParts.push({
          inlineData: {
            data: base64,
            mimeType: file.type
          }
        });
      } else if (
        file.type === "text/plain" ||
        file.type === "text/csv" ||
        file.type === "application/json"
      ) {
        attachmentParts.push({
          text: `File: ${file.name}\n${file.data}`
        });
      } else {
        attachmentParts.push({
          text: `File "${file.name}" was uploaded.
This file format needs document parsing before its contents can be read.`
        });
      }
    }

    const chat = model.startChat({
      history
    });

    const result = await chat.sendMessageStream([
      message || "Please analyze the attached files.",
      ...attachmentParts
    ]);

    // Stream response
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    for await (const chunk of result.stream) {
      if (res.destroyed) break;

      const text = chunk.text();

      if (text) {
        res.write(
          `data: ${JSON.stringify({ delta: text })}\n\n`
        );
      }
    }

    if (!res.destroyed) {
      res.write("data: [DONE]\n\n");
      res.end();
    }

  } catch (error) {
    console.error("AI ERROR:", error);

    if (!res.headersSent) {
      res.status(500).json({
        error: "AI response failed",
        details: error.message
      });
    } else if (!res.destroyed) {
      res.write(
        `data: ${JSON.stringify({
          error: "Generation failed"
        })}\n\n`
      );
      res.end();
    }
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`My AI running on port ${PORT}`);
});
