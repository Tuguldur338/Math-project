(() => {
  const root = document.createElement("div");
  root.id = "ai-widget";
  root.innerHTML = `
    <button id="ai-widget-launcher" class="ai-widget-launcher" type="button" aria-expanded="false" aria-controls="ai-widget-panel" aria-label="Open AI math tutor">
      <span class="ai-widget-launcher-icon" aria-hidden="true">AI</span>
      <span>Ask math</span>
      <span class="ai-widget-online" aria-hidden="true"></span>
    </button>
    <section id="ai-widget-panel" class="ai-widget-panel" role="dialog" aria-label="AI math tutor" hidden>
      <header class="ai-widget-header">
        <div>
          <span class="ai-widget-kicker">HERE WHEN YOU NEED IT</span>
          <h2>Math Lab tutor</h2>
        </div>
        <div class="ai-widget-header-actions">
          <button id="ai-widget-minimize" class="ai-widget-icon-button" type="button" aria-label="Minimize chat" title="Minimize">−</button>
          <button id="ai-widget-fullscreen" class="ai-widget-icon-button" type="button" aria-label="Expand tutor to full screen" aria-pressed="false" title="Full screen">⛶</button>
          <button id="ai-widget-new" class="ai-widget-icon-button" type="button" aria-label="Start a new chat" title="New chat">↺</button>
          <button id="ai-widget-close" class="ai-widget-icon-button" type="button" aria-label="Close chat">×</button>
        </div>
      </header>
      <label class="ai-widget-mode-label" for="ai-widget-mode">
        Help style
        <select id="ai-widget-mode">
          <option value="explain">Explain step by step</option>
          <option value="hint">Give me a hint</option>
          <option value="check">Check my work</option>
          <option value="solve">Show a full solution</option>
        </select>
      </label>
      <div id="ai-widget-conversation" class="ai-widget-conversation" role="log" aria-live="polite" aria-label="Tutor conversation"></div>
      <form id="ai-widget-form" class="ai-widget-form">
        <label class="visually-hidden" for="ai-widget-question">Ask a math question</label>
        <textarea id="ai-widget-question" rows="2" maxlength="4000" placeholder="Ask a math question…"></textarea>
        <input id="ai-widget-image" type="file" accept="image/*" capture="environment" hidden>
        <div class="ai-attachment-controls ai-widget-attachment-controls">
          <button id="ai-widget-attach" class="ai-attachment-button" type="button">Add a photo</button>
          <span class="ai-attachment-note">Sent to Gemini. Avoid private details.</span>
        </div>
        <div id="ai-widget-image-preview" class="ai-image-preview" hidden></div>
        <div class="ai-widget-form-footer">
          <p id="ai-widget-status" class="ai-widget-status" role="status">Enter to send · Shift+Enter for a new line</p>
          <button id="ai-widget-send" type="submit" aria-label="Send question">Send <span aria-hidden="true">↗</span></button>
        </div>
      </form>
    </section>
  `;
  document.body.append(root);

  const byId = (id) => root.querySelector(`#${id}`);
  const launcher = byId("ai-widget-launcher");
  const panel = byId("ai-widget-panel");
  const conversation = byId("ai-widget-conversation");
  const questionInput = byId("ai-widget-question");
  const status = byId("ai-widget-status");
  const imageInput = byId("ai-widget-image");
  const imagePreview = byId("ai-widget-image-preview");
  const fullscreenButton = byId("ai-widget-fullscreen");
  let selectedImage = null;
  const MAX_SOURCE_IMAGE_BYTES = 20 * 1024 * 1024;
  const MAX_IMAGE_DATA_LENGTH = 1400000;
  const isLocalhost = ["localhost", "127.0.0.1"].includes(location.hostname);
  const isLocalLiveServer = location.port === "5500" && isLocalhost;
  const apiUrl = isLocalLiveServer
    ? "http://127.0.0.1:3000/api/ask"
    : "/api/ask";
  let history = [];
  let isSending = false;

  function setStatus(message, tone = "") {
    status.textContent = message;
    status.classList.remove("is-error", "is-success", "is-progress");
    if (tone) status.classList.add(`is-${tone}`);
  }

  function getApiConnectionError() {
    if (isLocalLiveServer || isLocalhost) {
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

  function appendMessage(role, content, image) {
    const message = document.createElement("article");
    message.className = `ai-widget-message ${role === "user" ? "is-user" : "is-tutor"}`;
    const author = document.createElement("span");
    author.className = "ai-widget-message-author";
    author.textContent = role === "user" ? "You" : "Tutor";
    message.append(author);
    if (content) {
      const text = document.createElement("p");
      text.textContent = content;
      message.append(text);
    }
    if (image) {
      const photo = document.createElement("img");
      photo.className = "ai-widget-message-image";
      photo.src = `data:${image.mimeType};base64,${image.data}`;
      photo.alt = "Photo attached to this message";
      message.append(photo);
    }
    conversation.append(message);
    conversation.scrollTop = conversation.scrollHeight;
  }

  function renderHistory() {
    conversation.replaceChildren();
    if (!history.length) {
      appendMessage(
        "assistant",
        "Hi! Ask me about an equation, a concept, or a step you’re stuck on.",
      );
      return;
    }
    history.forEach(({ role, content, image }) =>
      appendMessage(role, content, image),
    );
  }

  function trimHistory(messages) {
    const recent = messages.slice(-20);
    if (recent.length && recent[0].role === "assistant") recent.shift();
    return recent;
  }

  function setFullscreen(fullscreen) {
    panel.classList.toggle("is-fullscreen", fullscreen);
    root.classList.toggle("ai-widget-fullscreen", fullscreen);
    fullscreenButton.setAttribute("aria-pressed", String(fullscreen));
    fullscreenButton.setAttribute(
      "aria-label",
      fullscreen ? "Exit full screen" : "Expand tutor to full screen",
    );
    fullscreenButton.title = fullscreen ? "Exit full screen" : "Full screen";
  }

  function minimizePanel() {
    panel.hidden = true;
    setFullscreen(false);
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  function setBusy(busy) {
    isSending = busy;
    byId("ai-widget-send").disabled = busy;
    byId("ai-widget-new").disabled = busy;
    byId("ai-widget-mode").disabled = busy;
    questionInput.disabled = busy;
    imageInput.disabled = busy;
    byId("ai-widget-attach").disabled = busy;
    const removeImage = imagePreview.querySelector("button");
    if (removeImage) removeImage.disabled = busy;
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
    imagePreview.replaceChildren();
    imagePreview.hidden = !selectedImage;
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
      imageInput.focus();
    });
    imagePreview.append(photo, name, remove);
  }

  imageInput.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (history.filter((message) => message.image).length >= 3) {
      setStatus(
        "This chat already has 3 photos. Start a new chat to attach more.",
        "error",
      );
      event.target.value = "";
      return;
    }

    selectedImage = null;
    renderImagePreview();
    setStatus("Preparing photo…", "progress");
    try {
      selectedImage = await prepareImage(file);
      setStatus("Photo ready. Add a question or send it as is.", "success");
      renderImagePreview();
    } catch (error) {
      setStatus(`Couldn’t attach photo: ${error.message}`, "error");
    } finally {
      event.target.value = "";
    }
  });
  byId("ai-widget-attach").addEventListener("click", () => imageInput.click());

  async function sendQuestion(event) {
    event.preventDefault();
    if (isSending) return;
    const question = questionInput.value.trim();
    if (!question && !selectedImage) {
      setStatus("Type a question or attach a photo first.", "error");
      questionInput.focus();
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
    const pending = trimHistory([...history, userMessage]);
    appendMessage("user", userMessage.content, userMessage.image);
    const typing = document.createElement("div");
    typing.className = "ai-widget-typing";
    typing.textContent = "Thinking…";
    conversation.append(typing);
    conversation.scrollTop = conversation.scrollHeight;
    setStatus("The tutor is working on it…", "progress");
    setBusy(true);

    try {
      let response;
      try {
        response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: pending,
            mode: byId("ai-widget-mode").value,
          }),
        });
      } catch {
        throw new Error(getApiConnectionError());
      }
      if (!(response.headers.get("content-type") || "").includes("application/json")) {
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

      history = trimHistory([...pending, { role: "assistant", content: data.answer }]);
      typing.remove();
      appendMessage("assistant", data.answer);
      questionInput.value = "";
      selectedImage = null;
      renderImagePreview();
      setStatus("Ready for another question.", "success");
    } catch (error) {
      renderHistory();
      setStatus(
        `Couldn’t get a response: ${error.message} Your question is still here to retry.`,
        "error",
      );
    } finally {
      setBusy(false);
    }
  }

  launcher.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    launcher.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) questionInput.focus();
  });
  byId("ai-widget-minimize").addEventListener("click", minimizePanel);
  fullscreenButton.addEventListener("click", () => {
    setFullscreen(!panel.classList.contains("is-fullscreen"));
  });
  byId("ai-widget-close").addEventListener("click", () => {
    minimizePanel();
  });
  byId("ai-widget-new").addEventListener("click", () => {
    history = [];
    questionInput.value = "";
    selectedImage = null;
    renderImagePreview();
    setStatus("New chat started.", "success");
    renderHistory();
    questionInput.focus();
  });
  byId("ai-widget-form").addEventListener("submit", sendQuestion);
  questionInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      byId("ai-widget-form").requestSubmit();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      if (panel.classList.contains("is-fullscreen")) {
        setFullscreen(false);
        fullscreenButton.focus();
      } else {
        minimizePanel();
      }
    }
  });

  renderHistory();
})();
