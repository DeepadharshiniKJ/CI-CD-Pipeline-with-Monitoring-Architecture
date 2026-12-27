const form = document.getElementById("prompt-form");
const promptInput = document.getElementById("prompt");
const messages = document.getElementById("messages");
const sendButton = document.getElementById("send-btn");
const modeNote = document.getElementById("mode-note");

function addMessage(text, type) {
  const item = document.createElement("div");
  item.className = `message ${type === "user" ? "user-message" : "assistant-message"}`;
  if (type === "user") {
    const bubble = document.createElement("div");
    bubble.textContent = text;
    item.appendChild(bubble);
  } else {
    const icon = document.createElement("span");
    icon.className = "message-icon";
    icon.textContent = "✳";
    const content = document.createElement("div");
    const body = document.createElement("p");
    body.textContent = text;
    content.appendChild(body);
    item.append(icon, content);
  }
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const prompt = promptInput.value.trim();
  if (!prompt) return;
  addMessage(prompt, "user");
  promptInput.value = "";
  sendButton.disabled = true;
  sendButton.textContent = "Thinking…";
  modeNote.textContent = "Nova is preparing a response…";
  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    addMessage(data.reply, "assistant");
    modeNote.textContent = data.mode === "live"
      ? "Connected to live AI service."
      : "Demo mode · Add an API key to enable live AI responses.";
  } catch (error) {
    addMessage(error.message, "assistant");
    modeNote.textContent = "Check the server configuration and try again.";
  } finally {
    sendButton.disabled = false;
    sendButton.innerHTML = 'Send <span>↑</span>';
    promptInput.focus();
  }
});

document.querySelectorAll("[data-prompt]").forEach((button) => {
  button.addEventListener("click", () => {
    promptInput.value = button.dataset.prompt;
    promptInput.focus();
    document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
  });
});