const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 12000;
const MAX_IMAGES = 3;
const MAX_IMAGE_DATA_LENGTH = 1400000;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MODES = {
  explain:
    "Explain the idea step by step, define symbols, and help the student understand why each step works.",
  hint: "Give one small, useful hint and ask a guiding question. Do not reveal the full solution unless the student asks.",
  check:
    "Carefully check the student's working. Identify the first incorrect step, explain why it is wrong, and confirm correct work clearly.",
  solve:
    "Give a complete, concise step-by-step solution and verify the result when practical.",
};

function validatePayload(payload) {
  if (
    !payload ||
    !Array.isArray(payload.messages) ||
    payload.messages.length === 0 ||
    payload.messages.length > MAX_MESSAGES
  ) {
    return { status: 400, error: `Send between 1 and ${MAX_MESSAGES} chat messages.` };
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
      return {
        status: 400,
        error: "Each message must have a user or assistant role and non-empty text.",
      };
    }
    if (message.content.length > MAX_MESSAGE_LENGTH) {
      return { status: 413, error: "A message is too long. Please shorten it." };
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
        return { status: 400, error: "A photo attachment is invalid or too large." };
      }
      imageCount += 1;
      if (imageCount > MAX_IMAGES) {
        return {
          status: 413,
          error: "A chat can include up to 3 photos. Start a new chat to add more.",
        };
      }
    }
  }
  if (totalCharacters > 50000) {
    return { status: 413, error: "Chat context is too long. Start a new chat." };
  }
  if (payload.messages[payload.messages.length - 1].role !== "user") {
    return { status: 400, error: "The last chat message must be your question." };
  }
  return null;
}

async function askGemini(payload, key) {
  if (!key) {
    return {
      status: 503,
      body: {
        error:
          "The AI tutor is not configured. Set GEMINI_API_KEY in the server environment and redeploy or restart it.",
      },
    };
  }

  const invalid = validatePayload(payload);
  if (invalid) {
    return { status: invalid.status, body: { error: invalid.error } };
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
          "x-goog-api-key": key,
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
      return { status: 502, body: { error: "Gemini returned an unreadable response." } };
    }
    if (!reply.ok) {
      const message =
        data && data.error && typeof data.error.message === "string"
          ? data.error.message
          : "The AI service could not complete the request.";
      return { status: reply.status === 429 ? 429 : 502, body: { error: message } };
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
      return {
        status: 502,
        body: { error: "Gemini returned an empty answer. Please try again." },
      };
    }
    return { status: 200, body: { answer } };
  } catch (error) {
    if (error.name === "AbortError") {
      return {
        status: 504,
        body: { error: "The tutor took too long to respond. Please try again." },
      };
    }
    console.error("Gemini request failed:", error.message);
    return {
      status: 502,
      body: {
        error: "Could not reach Gemini. Check the server connection and try again.",
      },
    };
  } finally {
    clearTimeout(timeout);
  }
}

module.exports = { askGemini };
