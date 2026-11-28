# ✦ MyAI – Your Personal AI Assistant

MyAI is a locally running AI chatbot application inspired by ChatGPT. It uses Python, FastAPI, and Ollama to provide AI-powered conversations through a simple web interface.

The project runs an open-source language model locally on your computer, allowing you to interact with an AI assistant without depending on a cloud-based AI API.

---

## 1. Project Overview

**MyAI** is designed to provide a personal AI assistant with a clean and user-friendly chat interface.

### Current Features

- ChatGPT-inspired user interface.
- Send messages and receive AI-generated responses.
- Locally hosted AI model using Ollama.
- Backend API developed using FastAPI.
- Conversation context maintained during the current chat.
- Start a new conversation using the New Chat button.
- Responsive interface for desktop and mobile screens.
- Run the application locally on your computer.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | Backend REST API |
| Uvicorn | ASGI web server |
| Ollama | Local AI model execution |
| Qwen 2.5 3B | Language model |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Requests | Communication with Ollama |

---

## 3. Project Architecture

MyAI follows a simple frontend-backend-AI architecture.

```text
             USER
               |
               |
               v
       HTML / CSS / JavaScript
               |
               |
               v
          FastAPI Backend
          (main.py)
               |
               |
               v
          AI Engine
        (ai_engine.py)
               |
               |
               v
          Ollama API
        localhost:11434
               |
               |
               v
          Qwen 2.5 3B
          Local AI Model
               |
               |
               v
        Generated Response
               |
               |
               v
          MyAI Interface
```

### How the application works

1. The user opens the MyAI application in a web browser.
2. The user enters a message in the chat input box.
3. JavaScript captures the message.
4. JavaScript sends an HTTP POST request to the FastAPI `/chat` endpoint.
5. FastAPI receives the message and prepares the conversation context.
6. The AI engine sends the conversation to Ollama.
7. Ollama processes the request using the Qwen 2.5 3B model.
8. The generated response is returned to FastAPI.
9. FastAPI sends the response back to the frontend.
10. JavaScript displays the AI response in the chat interface.

---

## 4. Project Folder Structure

```text
MyAI/
│
├── backend/
│   │
│   ├── main.py
│   │   └── FastAPI application and API endpoints
│   │
│   └── ai_engine.py
│       └── Ollama integration and AI response generation
│
├── frontend/
│   │
│   ├── index.html
│   │   └── Chatbot user interface
│   │
│   ├── style.css
│   │   └── UI design and responsive styling
│   │
│   └── script.js
│       └── Chat functionality and API communication
│
├── requirements.txt
│   └── Python dependencies
│
├── README.md
│   └── Project documentation
│
└── venv/
    └── Python virtual environment
```

---

## 5. Prerequisites

Before running MyAI, make sure the following software is installed.

### Python

Download Python:

https://www.python.org/downloads/

Verify installation:

```powershell
python --version
```

### Ollama

Download Ollama:

https://ollama.com/download

Verify installation:

```powershell
ollama --version
```

### VS Code

Download Visual Studio Code:

https://code.visualstudio.com/

### Git

Download Git:

https://git-scm.com/downloads

---

## 6. Download the AI Model

MyAI currently uses the Qwen 2.5 3B model.

Open PowerShell or the VS Code terminal and execute:

```powershell
ollama pull qwen2.5:3b
```

To verify that the model is available:

```powershell
ollama list
```

To test the model independently:

```powershell
ollama run qwen2.5:3b
```

Try asking:

```text
Hello! I am building my own AI chatbot. Can you help me?
```

If the model responds, Ollama is working correctly.

Type `/bye` to exit the interactive model session.

---

## 7. Installation and Setup

### Step 1: Clone the repository

```powershell
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```powershell
cd MyAI
```

Alternatively, if you already have the project locally:

```powershell
cd D:\GITHUB\MyAI
```

### Step 2: Create a virtual environment

```powershell
python -m venv venv
```

### Step 3: Activate the virtual environment

For Windows PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then:

```powershell
.\venv\Scripts\Activate.ps1
```

Your terminal should display:

```text
(venv) PS D:\GITHUB\MyAI>
```

### Step 4: Install dependencies

```powershell
python -m pip install --upgrade pip
```

Install the required packages:

```powershell
pip install -r requirements.txt
```

The current `requirements.txt` contains:

```text
fastapi
uvicorn
requests
```

---

## 8. How to Run MyAI

Follow these steps whenever you want to start the application.

### Step 1: Open the project

```powershell
cd D:\GITHUB\MyAI
```

### Step 2: Activate the virtual environment

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 3: Start Ollama

Ollama normally runs as a background service after installation.

If it is not running, open a separate terminal and execute:

```powershell
ollama serve
```

Keep this terminal open.

### Step 4: Start the FastAPI server

In another terminal:

```powershell
cd D:\GITHUB\MyAI\backend
```

Run:

```powershell
uvicorn main:app --reload
```

You should see:

```text
INFO: Uvicorn running on http://127.0.0.1:8000
INFO: Application startup complete.
```

### Step 5: Open MyAI in your browser

Visit:

http://127.0.0.1:8000

Your MyAI chatbot should now be available.

### Step 6: Stop the application

To stop the FastAPI server:

```text
CTRL + C
```

If you manually started Ollama using `ollama serve`, stop that process separately when you no longer need it.

---

## 9. API Documentation

MyAI currently exposes the following API endpoints.

### GET /

Returns the MyAI frontend application.

Example:

```http
GET http://127.0.0.1:8000/
```

### POST /chat

Accepts user messages and returns an AI-generated response.

Example request:

```json
{
    "messages": [
        {
            "role": "user",
            "content": "Explain Python programming."
        }
    ]
}
```

Example response:

```json
{
    "response": "Python is a high-level programming language..."
}
```

### Interactive API documentation

FastAPI automatically provides Swagger documentation.

Open:

http://127.0.0.1:8000/docs

You can test the `/chat` API directly from your browser.

---

## 10. Configuration

The current AI configuration is maintained in:

`backend/ai_engine.py`

```python
OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "qwen2.5:3b"
```

To use another compatible Ollama model, change `MODEL_NAME` to the model's installed name.

For example:

```python
MODEL_NAME = "llama3.2:3b"
```

Make sure the selected model is downloaded before using it.

---

## 11. Current Project Limitations

The current version is an initial working prototype.

The following features are not implemented yet:

- Persistent conversation storage.
- Multiple saved conversations.
- Chat history after browser refresh.
- Streaming AI responses.
- User authentication.
- File and PDF uploads.
- Web search integration.
- Voice input and output.
- Markdown rendering and code syntax highlighting.
- Model selection through the UI.

Conversation messages currently remain in browser memory and are sent to the backend with each request. Starting a new chat clears the current conversation.

---

## 12. Future Development Roadmap

The project will be developed incrementally.

| Phase | Feature | Status |
|---|---|---|
| Phase 1 | Python environment and Ollama setup | Completed |
| Phase 2 | FastAPI backend integration | Completed |
| Phase 3 | ChatGPT-style frontend | Completed |
| Phase 4 | Basic AI messaging | Completed |
| Phase 5 | Streaming AI responses | Planned |
| Phase 6 | Multiple conversations | Planned |
| Phase 7 | SQLite database integration | Planned |
| Phase 8 | Persistent chat history | Planned |
| Phase 9 | File and PDF uploads | Planned |
| Phase 10 | Web search integration | Planned |
| Phase 11 | Voice input and output | Planned |
| Phase 12 | User authentication | Planned |
| Phase 13 | Advanced UI and settings | Planned |

---

## 13. Troubleshooting

### Issue 1: Ollama connection failed

Check whether Ollama is running:

```powershell
ollama list
```

If the Ollama service is not running:

```powershell
ollama serve
```

### Issue 2: Model not found

Download the model:

```powershell
ollama pull qwen2.5:3b
```

### Issue 3: Uvicorn command not found

Make sure your virtual environment is activated.

Alternatively:

```powershell
python -m uvicorn main:app --reload
```

### Issue 4: Module not found

Install dependencies:

```powershell
pip install -r requirements.txt
```

### Issue 5: Frontend not loading

Check that the frontend folder contains:

```text
index.html
style.css
script.js
```

Also check the FastAPI terminal for errors.

---

## 14. Important Notes

- MyAI currently runs locally on your computer.
- Ollama handles local AI inference.
- The Qwen model requires sufficient system memory and computing resources.
- The first response can take longer while the model loads.
- The application is not publicly hosted.
- Do not expose the local API to the public internet without implementing appropriate security controls.

---

## 15. Author

**MyAI – Your Personal AI Assistant**

Developed using Python, FastAPI, Ollama, HTML, CSS, and JavaScript.

---

## License

This project is currently developed for personal learning and experimentation. Add a license file if you intend to distribute or publish it under specific reuse terms.