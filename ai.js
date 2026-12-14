const $ = (id) => document.getElementById(id);
let history = [];
let isSending = false;
let selectedImage = null;
const MAX_SOURCE_IMAGE_BYTES = 20 * 1024 * 1024;
const MAX_IMAGE_DATA_LENGTH = 1400000;
const isLocalhost = ["localhost", "127.0.0.1"].includes(location.hostname);
const isLocalLiveServer = location.port === "5500" && isLocalhost;
const apiUrl = isLocalLiveServer
  ? "http://127.0.0.1:3000/api/ask"
  : "/api/ask";

function getApiConnectionError() {
  if (isLocalLiveServer) {
    return "Can't reach the local AI server. Start or restart it with `node server.js` in the Math folder.";
  }
  if (isLocalhost) {
    return "Can't reach the local AI server. Start or restart it with `node server.js` in the Math folder.";
  }
  return "Can't reach this site's AI service. Check the deployment and the /api/ask function.";
}

function getMissingApiError() {
  if (isLocalhost) {
    return "The local AI API route wasn't found. Start Math Lab with `node server.js` and open http://localhost:3000.";
  }
  return "This deployment is missing its /api/ask function. Deploy the latest project code and check the deployment logs.";
}

function setChatStatus(message, tone = "") {
  const status = $("chat-status");
  status.textContent = message;
  status.classList.remove("is-error", "is-success", "is-progress");
  if (tone) status.classList.add(`is-${tone}`);
}

function appendMessage(role, content, image) {
  const message = document.createElement("article");
  message.className =
    role === "user"
      ? "chat-message user-message"
      : "chat-message tutor-message";

  const author = document.createElement("span");
  author.className = "message-author";
  author.textContent = role === "user" ? "You" : "Math Lab tutor";

  if (content) {
    const body = document.createElement("p");
    body.textContent = content;
    message.append(body);
  }
  if (image) {
    const photo = document.createElement("img");
    photo.className = "chat-message-image";
    photo.src = `data:${image.mimeType};base64,${image.data}`;
    photo.alt = "Photo attached to this message";
    message.append(photo);
  }
  message.prepend(author);
  $("conversation").append(message);
  message.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function renderConversation(messages) {
  const conversation = $("conversation");
  conversation.replaceChildren();
  if (messages.length === 0) {
    appendMessage(
      "assistant",
      "Hi! What are you working on? I can explain a concept, give a hint, check your work, or walk through a solution.",
    );
    return;
  }
  messages.forEach(({ role, content, image }) =>
    appendMessage(role, content, image),
  );
}

function trimHistory(messages) {
  const recent = messages.slice(-20);
  if (recent.length && recent[0].role === "assistant") recent.shift();
  return recent;
}

function setBusy(busy) {
  isSending = busy;
  $("ask").disabled = busy;
  $("new").disabled = busy;
  $("help-mode").disabled = busy;
  $("question").disabled = busy;
  $("question-image").disabled = busy;
  $("attach-image").disabled = busy;
  const removeImage = $("image-preview").querySelector("button");
  if (removeImage) removeImage.disabled = busy;
  document.querySelectorAll(".prompt-chip").forEach((button) => {
    button.disabled = busy;
  });
}

async function prepareImage(file) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Choose an image file.");
  }
  if (file.size > MAX_SOURCE_IMAGE_BYTES) {
    throw new Error("The photo is over 20 MB. Choose a smaller image.");
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("This photo could not be opened. Try a JPG or PNG.");
  }
  if (bitmap.width * bitmap.height > 50000000) {
    bitmap.close();
    throw new Error("That image has too many pixels. Choose a smaller photo.");
  }

  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("Your browser could not prepare this photo.");
  }
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.82),
  );
  if (!blob) throw new Error("Your browser could not prepare this photo.");

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the photo."));
    reader.readAsDataURL(blob);
  });
  const data = dataUrl.slice(dataUrl.indexOf(",") + 1);
  if (data.length > MAX_IMAGE_DATA_LENGTH) {
    throw new Error("The photo is still too large. Choose a smaller image.");
  }
  return { mimeType: "image/jpeg", data, name: file.name };
}

function renderImagePreview() {
  const preview = $("image-preview");
  preview.replaceChildren();
  preview.hidden = !selectedImage;
  if (!selectedImage) return;

  const photo = document.createElement("img");
  photo.src = `data:${selectedImage.mimeType};base64,${selectedImage.data}`;
  photo.alt = "";
  const name = document.createElement("span");
  name.className = "ai-image-preview-name";
  name.textContent = selectedImage.name;
  const remove = document.createElement("button");
  remove.className = "ai-image-remove";
  remove.type = "button";
  remove.textContent = "Remove";
  remove.setAttribute("aria-label", "Remove attached photo");
  remove.addEventListener("click", () => {
    selectedImage = null;
    renderImagePreview();
    $("question-image").focus();
  });
  preview.append(photo, name, remove);
}

$("question-image").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (history.filter((message) => message.image).length >= 3) {
    setChatStatus(
      "This chat already has 3 photos. Start a new chat to attach more.",
      "error",
    );
    event.target.value = "";
    return;
  }

  selectedImage = null;
  renderImagePreview();
  setChatStatus("Preparing photo…", "progress");
  try {
    selectedImage = await prepareImage(file);
    setChatStatus("Photo ready. Add a question or send it as is.", "success");
    renderImagePreview();
  } catch (error) {
    setChatStatus(`Couldn’t attach photo: ${error.message}`, "error");
  } finally {
    event.target.value = "";
  }
});
$("attach-image").addEventListener("click", () => $("question-image").click());

async function askTutor(event) {
  event.preventDefault();
  if (isSending) return;

  const question = $("question").value.trim();
  if (!question && !selectedImage) {
    setChatStatus("Type a question or attach a photo first.", "error");
    $("question").focus();
    return;
  }

  const userMessage = {
    role: "user",
    content:
      question ||
      "Please inspect this photo and help me understand the math shown.",
  };
  if (selectedImage) {
    userMessage.image = {
      mimeType: selectedImage.mimeType,
      data: selectedImage.data,
    };
  }
  const pendingMessages = trimHistory([...history, userMessage]);
  appendMessage("user", userMessage.content, userMessage.image);
  const typing = document.createElement("article");
  typing.className = "chat-message tutor-message typing-message";
  typing.textContent = "Thinking through it…";
  $("conversation").append(typing);
  typing.scrollIntoView({ block: "nearest", behavior: "smooth" });
  setChatStatus("The tutor is working on your question…", "progress");
  setBusy(true);

  try {
    let response;
    try {
      response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: pendingMessages,
          mode: $("help-mode").value,
        }),
      });
    } catch {
      throw new Error(getApiConnectionError());
    }
    if (
      !(response.headers.get("content-type") || "").includes("application/json")
    ) {
      throw new Error(getMissingApiError());
    }
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error("The server returned an unreadable response.");
    }
    if (!response.ok) {
      throw new Error(data.error || "The tutor could not answer right now.");
    }
    if (typeof data.answer !== "string" || !data.answer.trim()) {
      throw new Error("The tutor returned an empty answer. Please try again.");
    }

    history = trimHistory([
      ...pendingMessages,
      { role: "assistant", content: data.answer },
    ]);
    typing.remove();
    appendMessage("assistant", data.answer);
    $("question").value = "";
    selectedImage = null;
    renderImagePreview();
    setChatStatus("Ready for your next question.", "success");
  } catch (error) {
    renderConversation(history);
    setChatStatus(
      `Couldn’t get a response: ${error.message} Your question is still here so you can retry.`,
      "error",
    );
  } finally {
    setBusy(false);
  }
}

$("chat-form").addEventListener("submit", askTutor);
$("question").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    $("chat-form").requestSubmit();
  }
});
$("new").addEventListener("click", () => {
  history = [];
  $("question").value = "";
  selectedImage = null;
  renderImagePreview();
  setChatStatus("New chat started.", "success");
  renderConversation(history);
  $("question").focus();
});
document.querySelectorAll(".prompt-chip").forEach((button) => {
  button.addEventListener("click", () => {
    $("question").value = button.dataset.prompt;
    $("question").focus();
    $("question").setSelectionRange(
      $("question").value.length,
      $("question").value.length,
    );
  });
});
