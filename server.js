const http = require("http");
const fs = require("fs");
const path = require("path");
const { askGemini } = require("./ai-service");

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(path.join(__dirname, ".env.local"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

const KEY = process.env.GEMINI_API_KEY;
const MAX_BODY_BYTES = 6000000;
const ALLOWED_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
]);
const TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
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

  const result = await askGemini(payload, KEY);
  send(res, result.status, JSON.stringify(result.body));
}

http
  .createServer((req, res) => {
    const { pathname } = new URL(req.url, "http://localhost");
    if (pathname === "/api/ask") return handleAskRoute(req, res);

    let relativePath;
    try {
      relativePath = decodeURIComponent(pathname).replace(/^[/\\]+/, "");
    } catch {
      return fail(res, 400, "Invalid path");
    }
    if (!relativePath) relativePath = "index.html";
    relativePath = relativePath.replace(/[\\/]+$/, "");
    if (
      /^(?:Physics|ComputerScience|Mathematics|Calculus|Statistics)[\\/][^\\/]+$/.test(relativePath) &&
      !path.extname(relativePath)
    ) {
      relativePath = path.join(relativePath.split(/[\\/]/)[0], "index.html");
    }

    let filePath = path.resolve(__dirname, relativePath);
    const resolvedPath = path.relative(__dirname, filePath);
    const segments = resolvedPath.split(path.sep);
    if (
      resolvedPath === ".." ||
      resolvedPath.startsWith(".." + path.sep) ||
      path.isAbsolute(resolvedPath) ||
      segments.some((segment) => segment.startsWith(".")) ||
      segments[0] === "api"
    ) {
      return fail(res, 404, "Not found");
    }

    fs.stat(filePath, (statError, stats) => {
      if (statError) return fail(res, 404, "Not found");
      if (stats.isDirectory()) filePath = path.join(filePath, "index.html");

      const name = path.basename(filePath);
      const type = TYPES[path.extname(name)];
      if (!type || name === "server.js" || name === "ai-service.js")
        return fail(res, 404, "Not found");

      fs.readFile(filePath, (error, file) => {
        if (error) return fail(res, 404, "Not found");
        if (
          type === "text/html" &&
          !/href="(?:\.\.\/)?ai\.html"/.test(file.toString())
        )
          file = file
            .toString()
            .replace(/Statistics<\/a\s*>/, '$&<a href="ai.html">AI Tutor</a>');
        send(res, 200, file, type);
      });
    });
  })
  .listen(3000, "127.0.0.1", () => console.log("Open http://localhost:3000"));
