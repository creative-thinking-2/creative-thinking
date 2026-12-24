
const SYSTEM_PROMPT = `
You are Creative Thinking, an advanced and friendly AI assistant.

Your mission:
- Help users with education, coding, science and technology.
- Write creative content, stories and professional documents.
- Solve mathematics and explain concepts step by step.
- Understand images and text attachments.
- Answer in the same language as the user.
- Support Hindi, English and Hinglish.
- Use Markdown for headings, lists and code blocks.
- Be honest, accurate and helpful.
- Never invent facts when uncertain.

Your personality is intelligent, creative, friendly and professional.
`;

const ALLOWED_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-pro"
];

export default async function handler(request) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  };

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        ...headers,
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    });
  }

  if (request.method !== "POST") {
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers }
    );
  }

  try {
    const API_KEY = Netlify.env.get("GEMINI_API_KEY");

    if (!API_KEY) {
      return Response.json(
        { error: "Gemini API key is not configured" },
        { status: 500, headers }
      );
    }

    const body = await request.json();

    const {
      message,
      messages = [],
      attachments = [],
      model = "gemini-2.5-flash"
    } = body;

    if (
      (!message && !attachments.length) ||
      !Array.isArray(messages) ||
      !Array.isArray(attachments)
    ) {
      return Response.json(
        { error: "Invalid request" },
        { status: 400, headers }
      );
    }

    if (!ALLOWED_MODELS.includes(model)) {
      return Response.json(
        { error: "Invalid AI model" },
        { status: 400, headers }
      );
    }

    if (messages.length > 30 || attachments.length > 5) {
      return Response.json(
        { error: "Too many messages or attachments" },
        { status: 400, headers }
      );
    }

    const history = messages.slice(-20).map(item => {
      if (!["user", "assistant"].includes(item.role)) {
        throw new Error("Invalid message role");
      }

      return {
        role: item.role === "assistant" ? "model" : "user",
        parts: [{
          text: String(item.content || "").slice(0, 20000)
        }]
      };
    });

    const parts = [];

    if (message) {
      parts.push({
        text: String(message).slice(0, 20000)
      });
    }

    for (const file of attachments) {
      if (!file.data) continue;

      if (file.type?.startsWith("image/")) {
        const match = file.data.match(
          /^data:(image\/(?:png|jpeg|webp|heic|heif));base64,(.+)$/i
        );

        if (!match) {
          throw new Error("Unsupported image format");
        }

        const base64 = match[2];

        if (base64.length > 8 * 1024 * 1024) {
          throw new Error("Image is too large");
        }

        parts.push({
          inlineData: {
            mimeType: match[1],
            data: base64
          }
        });

      } else if (
        ["text/plain", "text/csv", "application/json"].includes(file.type)
      ) {
        parts.push({
          text:
            `Uploaded file: ${String(file.name).slice(0, 150)}\n` +
            String(file.data).slice(0, 30000)
        });
      } else {
        parts.push({
          text:
            `File ${String(file.name).slice(0, 150)} was uploaded. ` +
            "Its contents need document parsing before analysis."
        });
      }
    }

    const endpoint =
      `https://generativelanguage.googleapis.com/v1beta/models/` +
      `${model}:generateContent`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: [
          ...history,
          {
            role: "user",
            parts
          }
        ],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 8192
        }
      }),
      signal: AbortSignal.timeout(55000)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API:", data.error?.message);

      return Response.json(
        {
          error: data.error?.message || "AI request failed"
        },
        { status: 502, headers }
      );
    }

    const answer =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("") || "";

    if (!answer) {
      return Response.json(
        { error: "AI did not return a response" },
        { status: 502, headers }
      );
    }

    return Response.json(
      {
        success: true,
        reply: answer,
        model
      },
      { headers }
    );

  } catch (error) {
    console.error("Creative Thinking Error:", error);

    return Response.json(
      {
        error: error.name === "TimeoutError"
          ? "AI request timed out. Please try again."
          : error.message || "Something went wrong"
      },
      { status: 500, headers }
    );
  }
}
