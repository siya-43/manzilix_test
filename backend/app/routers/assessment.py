from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timezone
from app.database import get_db
from app.models import User, Assessment, StudentProgress
from app.schemas.schemas import ChatRequest, ChatResponse, AssessmentOut
from app.middleware.auth import get_current_user
from app.services.ai_service import chat_with_ai

router = APIRouter(prefix="/assessment", tags=["assessment"])


def _get_or_create_assessment(user: User, db: Session) -> Assessment:
    assessment = db.query(Assessment).filter(Assessment.user_id == user.id).first()
    if not assessment:
        assessment = Assessment(user_id=user.id, messages=[], completed=False)
        db.add(assessment)
        db.commit()
        db.refresh(assessment)
    return assessment


@router.get("/", response_model=AssessmentOut)
def get_assessment(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    assessment = _get_or_create_assessment(user, db)
    return assessment


@router.post("/chat", response_model=ChatResponse)
async def chat(
    data: ChatRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    assessment = _get_or_create_assessment(user, db)

    if assessment.completed:
        raise HTTPException(400, "Assessment already completed. Start a new one to reset.")

    # Get AI response
    reply, completed, result = await chat_with_ai(assessment.messages, data.message)

    # Append to history
    messages = list(assessment.messages)
    messages.append({"role": "user", "content": data.message})
    messages.append({"role": "assistant", "content": reply})

    assessment.messages = messages
    if completed:
        assessment.completed = True
        assessment.result = result
        assessment.completed_at = datetime.now(timezone.utc)
        # Update progress
        progress = db.query(StudentProgress).filter(StudentProgress.user_id == user.id).first()
        if progress:
            progress.assessment_done = True
            if result and result.get("recommended_branches"):
                progress.shortlisted_branches = [b["branch"] for b in result["recommended_branches"][:3]]

    db.commit()

    return ChatResponse(reply=reply, completed=completed, result=result)


@router.delete("/reset")
def reset_assessment(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    assessment = db.query(Assessment).filter(Assessment.user_id == user.id).first()
    if assessment:
        assessment.messages = []
        assessment.completed = False
        assessment.result = None
        assessment.completed_at = None
        db.commit()
    return {"message": "Assessment reset successfully"}
