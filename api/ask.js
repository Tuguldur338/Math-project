const { askGemini } = require("../ai-service");

const MAX_BODY_BYTES = 4500000;

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.statusCode = 405;
    return res.end(JSON.stringify({ error: "Use POST to ask the tutor." }));
  }

  if (
    typeof req.headers["content-type"] !== "string" ||
    !req.headers["content-type"].toLowerCase().startsWith("application/json")
  ) {
    res.statusCode = 415;
    return res.end(JSON.stringify({ error: "Send JSON." }));
  }

  let payload = req.body;
  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload);
    } catch {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: "The request body must be valid JSON." }));
    }
  }

  let bodySize;
  try {
    bodySize = Buffer.byteLength(JSON.stringify(payload), "utf8");
  } catch {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: "The request body must be valid JSON." }));
  }
  if (bodySize > MAX_BODY_BYTES) {
    res.statusCode = 413;
    return res.end(JSON.stringify({ error: "Chat and photos are too large. Start a new chat." }));
  }

  const result = await askGemini(payload, process.env.GEMINI_API_KEY);
  res.statusCode = result.status;
  res.end(JSON.stringify(result.body));
};
