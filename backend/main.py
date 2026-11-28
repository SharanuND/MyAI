
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from pathlib import Path

from ai_engine import generate_response

app = FastAPI(title="MyAI Chatbot")

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"


class ChatRequest(BaseModel):
    messages: list[dict]


@app.get("/")
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        messages = [
            {
                "role": "system",
                "content": (
                    "You are MyAI, a helpful, friendly and "
                    "intelligent AI assistant. Give clear and accurate answers."
                )
            }
        ]

        messages.extend(request.messages)

        answer = generate_response(messages)

        return {"response": answer}

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))


app.mount(
    "/static",
    StaticFiles(directory=FRONTEND_DIR),
    name="static"
)
