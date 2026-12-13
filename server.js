const http = require("http");
const fs = require("fs");
const path = require("path");

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(path.join(__dirname, ".env.local"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

const KEY = process.env.GEMINI_API_KEY;
const MAX_BODY_BYTES = 6000000;
const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 12000;
const MAX_IMAGES = 3;
const MAX_IMAGE_DATA_LENGTH = 1400000;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
]);
const MODES = {
  explain:
    "Explain the idea step by step, define symbols, and help the student understand why each step works.",
  hint: "Give one small, useful hint and ask a guiding question. Do not reveal the full solution unless the student asks.",
  check:
    "Carefully check the student's working. Identify the first incorrect step, explain why it is wrong, and confirm correct work clearly.",
  solve:
    "Give a complete, concise step-by-step solution and verify the result when practical.",
};
const TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
};

function send(res, status, body, type = "application/json") {
  res.writeHead(status, { "Content-Type": type + "; charset=utf-8" });
  res.end(body);
}
const fail = (res, status, message) =>
  send(res, status, JSON.stringify({ error: message }));

function handleAskRoute(req, res) {
  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return fail(res, 403, "This local page is not allowed to use the AI API.");
  }
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") {
    if (!origin) return fail(res, 400, "A browser origin is required.");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method !== "POST") {
    return fail(res, 405, "Use POST to ask the tutor.");
  }
  return ask(req, res);
}

async function ask(req, res) {
  const contentType = (req.headers["content-type"] || "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") return fail(res, 415, "Send JSON.");

  if (!KEY) {
    return fail(
      res,
      503,
      "The AI tutor is not configured. Set GEMINI_API_KEY on the server and restart it.",
    );
  }

  const chunks = [];
  let bodyBytes = 0;
  for await (const chunk of req) {
    bodyBytes += chunk.length;
    if (bodyBytes > MAX_BODY_BYTES) {
      req.resume();
      return fail(res, 413, "Chat and photos are too large. Start a new chat.");
    }
    chunks.push(chunk);
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return fail(res, 400, "The request body must be valid JSON.");
  }

  if (
    !payload ||
    !Array.isArray(payload.messages) ||
    payload.messages.length === 0 ||
    payload.messages.length > MAX_MESSAGES
  ) {
    return fail(res, 400, `Send between 1 and ${MAX_MESSAGES} chat messages.`);
  }

  let totalCharacters = 0;
  let imageCount = 0;
  for (const message of payload.messages) {
    if (
      !message ||
      !["user", "assistant"].includes(message.role) ||
      typeof message.content !== "string" ||
      (!message.content.trim() && !message.image)
    ) {
      return fail(
        res,
        400,
        "Each message must have a user or assistant role and non-empty text.",
      );
    }
    if (message.content.length > MAX_MESSAGE_LENGTH) {
      return fail(res, 413, "A message is too long. Please shorten it.");
    }
    totalCharacters += message.content.length;
    if (message.image !== undefined) {
      const { mimeType, data } = message.image || {};
      if (
        message.role !== "user" ||
        !IMAGE_TYPES.has(mimeType) ||
        typeof data !== "string" ||
        data.length === 0 ||
        data.length > MAX_IMAGE_DATA_LENGTH ||
        data.length % 4 !== 0 ||
        !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
          data,
        )
      ) {
        return fail(res, 400, "A photo attachment is invalid or too large.");
      }
      imageCount += 1;
      if (imageCount > MAX_IMAGES) {
        return fail(
          res,
          413,
          "A chat can include up to 3 photos. Start a new chat to add more.",
        );
      }
    }
  }
  if (totalCharacters > 50000) {
    return fail(res, 413, "Chat context is too long. Start a new chat.");
  }
  if (payload.messages[payload.messages.length - 1].role !== "user") {
    return fail(res, 400, "The last chat message must be your question.");
  }
  const mode =
    typeof payload.mode === "string" &&
    Object.prototype.hasOwnProperty.call(MODES, payload.mode)
      ? payload.mode
      : "explain";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const reply = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "x-goog-api-key": KEY,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text:
                  "You are Math Lab's patient, accurate math tutor. " +
                  MODES[mode] +
                  " Use clear plain text with numbered steps when useful. Write powers with superscript characters when possible. " +
                  "Do not use LaTeX or Markdown. Check arithmetic before answering, state uncertainty honestly, and ask a clarifying question if needed. " +
                  "When a photo is attached, inspect its visible equations or working carefully; say when any part is unclear. " +
                  "If a request is unrelated to learning mathematics, briefly explain that you specialize in math tutoring.",
              },
            ],
          },
          contents: payload.messages.map((message) => ({
            role: message.role === "assistant" ? "model" : "user",
            parts: [
              ...(message.content ? [{ text: message.content }] : []),
              ...(message.image
                ? [
                    {
                      inlineData: {
                        mimeType: message.image.mimeType,
                        data: message.image.data,
                      },
                    },
                  ]
                : []),
            ],
          })),
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 1400,
          },
        }),
      },
    );
    let data;
    try {
      data = await reply.json();
    } catch {
      return fail(res, 502, "Gemini returned an unreadable response.");
    }
    if (!reply.ok) {
      const message =
        data && data.error && typeof data.error.message === "string"
          ? data.error.message
          : "The AI service could not complete the request.";
      return fail(res, reply.status === 429 ? 429 : 502, message);
    }
    const answer =
      data &&
      Array.isArray(data.candidates) &&
      data.candidates[0] &&
      data.candidates[0].content &&
      Array.isArray(data.candidates[0].content.parts)
        ? data.candidates[0].content.parts
            .map((part) => (typeof part.text === "string" ? part.text : ""))
            .join("")
        : "";
    if (!answer.trim()) {
      return fail(res, 502, "Gemini returned an empty answer. Please try again.");
    }
    send(res, 200, JSON.stringify({ answer }));
  } catch (error) {
    if (error.name === "AbortError") {
      return fail(
        res,
        504,
        "The tutor took too long to respond. Please try again.",
      );
    }
    console.error("Gemini request failed:", error.message);
    fail(
      res,
      502,
      "Could not reach Gemini. Check the server connection and try again.",
    );
  } finally {
    clearTimeout(timeout);
  }
}

http
  .createServer((req, res) => {
    const { pathname } = new URL(req.url, "http://localhost");
    if (pathname === "/api/ask") return handleAskRoute(req, res);

    const name = path.basename(pathname) || "index.html";
    const type = TYPES[path.extname(name)];
    if (!type || name === "server.js") return fail(res, 404, "Not found");
    fs.readFile(path.join(__dirname, name), (error, file) => {
      if (error) return fail(res, 404, "Not found");
      // Adds the AI Tutor link to your other pages, so you don't have to edit them
      if (type === "text/html" && !file.includes('href="ai.html"'))
        file = file
          .toString()
          .replace(/Statistics<\/a\s*>/, '$&<a href="ai.html">AI Tutor</a>');
      send(res, 200, file, type);
    });
  })
  .listen(3000, "127.0.0.1", () => console.log("Open http://localhost:3000"));
