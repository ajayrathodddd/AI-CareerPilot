
import json

import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.core.config import settings


router = APIRouter(prefix="/interview", tags=["AI Interview"])

GEMINI_MODEL = "gemini-3.8-flash"
GEMINI_URL = (
    "https://generativelanguage.googleapis.com/v1beta/"
    f"models/{GEMINI_MODEL}:generateContent"
)


class ConversationTurn(BaseModel):
    role: str
    content: str = Field(min_length=1, max_length=5000)


class InterviewRequest(BaseModel):
    action: str = "start"
    target_role: str = Field(default="Full-Stack Developer", max_length=150)
    skills: list[str] = Field(default_factory=list, max_length=50)
    history: list[ConversationTurn] = Field(
        default_factory=list, max_length=30
    )


@router.post("/respond")
async def interview_respond(request: InterviewRequest):
    if request.action not in {"start", "answer"}:
        raise HTTPException(
            status_code=400,
            detail="Action must be 'start' or 'answer'.",
        )

    if request.action == "answer" and not request.history:
        raise HTTPException(
            status_code=400,
            detail="Conversation history is required to evaluate an answer.",
        )

    if not settings.GEMINI_API_KEY.strip():
        raise HTTPException(
            status_code=503,
            detail="Interview AI is not configured on the server.",
        )

    conversation = "\n".join(
        f"{turn.role}: {turn.content}"
        for turn in request.history
        if turn.role in {"user", "assistant"}
    )

    if request.action == "start":
        task = (
            "Start a mock job interview. Ask one relevant opening question. "
            "Do not evaluate an answer yet."
        )
    else:
        task = (
            "Evaluate the candidate's latest answer fairly and constructively. "
            "Give concise feedback, a score from 1 to 10, and one relevant "
            "follow-up or next interview question. If enough questions have "
            "been asked, you may finish the interview and provide a summary."
        )

    prompt = f"""
You are a professional and supportive technical interviewer.

Target role: {request.target_role}
Candidate skills: {", ".join(request.skills) or "Not provided"}
Action: {request.action}

Conversation so far:
{conversation or "No previous conversation."}

Task:
{task}

Return ONLY a valid JSON object with these fields:
- question: string, the next interview question; empty if finished
- feedback: string, answer feedback; empty when starting
- score: integer from 1 to 10, or null when not evaluating an answer
- completed: boolean
- summary: string, final interview summary only when completed; otherwise empty

Ask one question at a time. Keep feedback useful for an entry-level candidate.
Do not invent skills or claim that the candidate said something they did not say.
"""

    try:
        async with httpx.AsyncClient(timeout=45.0) as client:
            response = await client.post(
                GEMINI_URL,
                headers={
                    "x-goog-api-key": settings.GEMINI_API_KEY,
                    "Content-Type": "application/json",
                },
                json={
                    "contents": [
                        {
                            "role": "user",
                            "parts": [{"text": prompt}],
                        }
                    ],
                    "generationConfig": {
                        "responseMimeType": "application/json",
                        "temperature": 0.7,
                        "maxOutputTokens": 1200,
                    },
                },
            )

        if response.is_error:
            if response.status_code == 429:
                raise HTTPException(
                    status_code=503,
                    detail="Interview AI is busy. Please try again shortly.",
                )

            if response.status_code in {401, 403}:
                raise HTTPException(
                    status_code=503,
                    detail="Gemini rejected the API credentials. Check server configuration.",
                )

            raise HTTPException(
                status_code=502,
                detail="The interview AI provider returned an error.",
            )

        data = response.json()
        candidates = data.get("candidates", [])

        if not candidates:
            raise HTTPException(
                status_code=502,
                detail="The interview AI returned no answer. Please try again.",
            )

        parts = candidates[0].get("content", {}).get("parts", [])
        text_parts = [
            part["text"] for part in parts if isinstance(part.get("text"), str)
        ]

        if not text_parts:
            raise HTTPException(
                status_code=502,
                detail="The interview AI returned an empty answer.",
            )

        result = json.loads("".join(text_parts))

        required_fields = {
            "question", "feedback", "score", "completed", "summary"
        }
        if not required_fields.issubset(result):
            raise ValueError("Missing response fields")

        if not isinstance(result["completed"], bool):
            raise ValueError("Invalid completion status")

        return {"success": True, **result}

    except HTTPException:
        raise
    except (httpx.TimeoutException, httpx.RequestError):
        raise HTTPException(
            status_code=504,
            detail="The interview AI request timed out or could not connect.",
        )
    except (ValueError, json.JSONDecodeError):
        raise HTTPException(
            status_code=502,
            detail="The interview AI returned an invalid response. Please try again.",
        )
