from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, joinedload
from app.database import get_db
from app.models import User, StudentProgress, Assessment, MentorBooking, SessionBooking, SavedCollege
from app.middleware.auth import get_current_user

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/")
def get_dashboard(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    progress = db.query(StudentProgress).filter(StudentProgress.user_id == user.id).first()
    assessment = db.query(Assessment).filter(Assessment.user_id == user.id).first()
    upcoming_mentor = db.query(MentorBooking).filter(
        MentorBooking.student_id == user.id,
        MentorBooking.status == "confirmed"
    ).order_by(MentorBooking.scheduled_at.asc()).first()
    upcoming_session = db.query(SessionBooking).options(
        joinedload(SessionBooking.session)
    ).filter(SessionBooking.student_id == user.id).order_by(
        SessionBooking.registered_at.desc()
    ).first()
    saved_count = db.query(SavedCollege).filter(SavedCollege.student_id == user.id).count()

    return {
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
            "city": user.city,
            "class_year": user.class_year,
            "stream": user.stream,
        },
        "progress": {
            "assessment_done": progress.assessment_done if progress else False,
            "colleges_saved": saved_count,
            "mentor_sessions_done": progress.mentor_sessions_done if progress else 0,
            "professor_sessions_done": progress.professor_sessions_done if progress else 0,
            "shortlisted_branches": progress.shortlisted_branches if progress else [],
            "shortlisted_colleges": progress.shortlisted_colleges if progress else [],
        },
        "assessment_result": assessment.result if assessment and assessment.completed else None,
        "upcoming_mentor_session": {
            "scheduled_at": upcoming_mentor.scheduled_at,
            "meet_link": upcoming_mentor.meet_link,
            "topic": upcoming_mentor.topic,
        } if upcoming_mentor else None,
        "upcoming_professor_session": {
            "title": upcoming_session.session.title,
            "scheduled_at": upcoming_session.session.scheduled_at,
            "meet_link": upcoming_session.session.meet_link,
        } if upcoming_session and upcoming_session.session else None,
        "steps_completed": _calc_steps(progress, assessment, saved_count)
    }


def _calc_steps(progress, assessment, saved_count):
    return {
        "registered": True,
        "assessment": bool(assessment and assessment.completed),
        "colleges_browsed": saved_count > 0,
        "mentor_booked": (progress.mentor_sessions_done > 0) if progress else False,
        "professor_session": (progress.professor_sessions_done > 0) if progress else False,
    }


@router.patch("/progress")
def update_progress(
    data: dict,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    progress = db.query(StudentProgress).filter(StudentProgress.user_id == user.id).first()
    if not progress:
        progress = StudentProgress(user_id=user.id)
        db.add(progress)

    if "notes" in data:
        progress.notes = data["notes"]
    if "shortlisted_colleges" in data:
        progress.shortlisted_colleges = data["shortlisted_colleges"]
    if "shortlisted_branches" in data:
        progress.shortlisted_branches = data["shortlisted_branches"]

    db.commit()
    return {"message": "Progress updated"}
