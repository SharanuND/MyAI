
const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message");
const sendButton = document.getElementById("send-btn");

let conversation = [];

function addMessage(text, type) {
    const message = document.createElement("div");

    message.className = `message ${type}`;
    message.textContent = text;

    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;

    return message;
}

function newChat() {
    conversation = [];

    chatBox.innerHTML = `
        <div class="welcome">
            <h1>What can I help you with?</h1>
            <p>Ask anything. Let's explore together.</p>
        </div>
    `;
}

async function sendMessage() {
    const text = messageInput.value.trim();

    if (!text || sendButton.disabled) return;

    const welcome = chatBox.querySelector(".welcome");
    if (welcome) welcome.remove();

    messageInput.value = "";

    addMessage(text, "user");

    conversation.push({
        role: "user",
        content: text
    });

    sendButton.disabled = true;

    const loading = addMessage("Thinking...", "ai");

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: conversation
            })
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const data = await response.json();

        loading.textContent = data.response;

        conversation.push({
            role: "assistant",
            content: data.response
        });

    } catch (error) {
        loading.textContent = "Error: " + error.message;
    }

    sendButton.disabled = false;
    messageInput.focus();

    chatBox.scrollTop = chatBox.scrollHeight;
}

function handleKey(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}
