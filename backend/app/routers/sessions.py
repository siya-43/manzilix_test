from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from typing import Optional
from math import ceil
from datetime import datetime, timezone
from app.database import get_db
from app.models import User, ProfessorSession, SessionBooking, ProfessorProfile, StudentProgress
from app.middleware.auth import get_current_user

router = APIRouter(prefix="/sessions", tags=["professor-sessions"])


def _session_to_out(s: ProfessorSession, registered_count: int) -> dict:
    prof = s.professor
    return {
        "id": s.id,
        "professor_id": s.professor_id,
        "professor_name": prof.user.full_name if prof and prof.user else "Unknown",
        "college_name": prof.college.name if prof and prof.college else None,
        "department": prof.department,
        "title": s.title,
        "description": s.description,
        "scheduled_at": s.scheduled_at,
        "duration_minutes": s.duration_minutes,
        "max_students": s.max_students,
        "registered_count": registered_count,
        "spots_left": max(0, s.max_students - registered_count),
        "topics": s.topics or [],
        "status": s.status,
        "is_free": s.is_free,
        "meet_link": s.meet_link,
    }


@router.get("/")
def list_sessions(
    db: Session = Depends(get_db),
    college_id: Optional[int] = None,
    topic: Optional[str] = None,
    upcoming_only: bool = True,
    page: int = Query(1, ge=1),
    per_page: int = Query(9, ge=1, le=30)
):
    q = db.query(ProfessorSession).options(
        joinedload(ProfessorSession.professor).joinedload(ProfessorProfile.user),
        joinedload(ProfessorSession.professor).joinedload(ProfessorProfile.college),
        joinedload(ProfessorSession.bookings)
    ).filter(ProfessorSession.status == "scheduled")

    if upcoming_only:
        q = q.filter(ProfessorSession.scheduled_at > datetime.now(timezone.utc))
    if college_id:
        q = q.join(ProfessorProfile).filter(ProfessorProfile.college_id == college_id)

    total = q.count()
    sessions = q.order_by(ProfessorSession.scheduled_at.asc()).offset((page - 1) * per_page).limit(per_page).all()

    return {
        "items": [_session_to_out(s, len(s.bookings)) for s in sessions],
        "total": total,
        "page": page,
        "per_page": per_page,
        "pages": ceil(total / per_page)
    }


@router.get("/{session_id}")
def get_session(session_id: int, db: Session = Depends(get_db)):
    s = db.query(ProfessorSession).options(
        joinedload(ProfessorSession.professor).joinedload(ProfessorProfile.user),
        joinedload(ProfessorSession.professor).joinedload(ProfessorProfile.college),
        joinedload(ProfessorSession.bookings)
    ).filter(ProfessorSession.id == session_id).first()
    if not s:
        raise HTTPException(404, "Session not found")
    return _session_to_out(s, len(s.bookings))


@router.post("/{session_id}/register")
def register_for_session(
    session_id: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    session = db.query(ProfessorSession).options(
        joinedload(ProfessorSession.bookings)
    ).filter(ProfessorSession.id == session_id).first()
    if not session:
        raise HTTPException(404, "Session not found")
    if session.status != "scheduled":
        raise HTTPException(400, "Session is not accepting registrations")
    if len(session.bookings) >= session.max_students:
        raise HTTPException(400, "Session is full")

    existing = db.query(SessionBooking).filter(
        SessionBooking.session_id == session_id,
        SessionBooking.student_id == user.id
    ).first()
    if existing:
        raise HTTPException(400, "Already registered for this session")

    booking = SessionBooking(session_id=session_id, student_id=user.id)
    db.add(booking)

    progress = db.query(StudentProgress).filter(StudentProgress.user_id == user.id).first()
    if progress:
        progress.professor_sessions_done += 1

    db.commit()
    return {
        "message": "Successfully registered!",
        "meet_link": session.meet_link,
        "scheduled_at": session.scheduled_at
    }


@router.delete("/{session_id}/register")
def cancel_registration(
    session_id: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    booking = db.query(SessionBooking).filter(
        SessionBooking.session_id == session_id,
        SessionBooking.student_id == user.id
    ).first()
    if not booking:
        raise HTTPException(404, "Registration not found")
    db.delete(booking)
    db.commit()
    return {"message": "Registration cancelled"}


@router.get("/my/registered")
def my_sessions(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    bookings = db.query(SessionBooking).options(
        joinedload(SessionBooking.session).joinedload(ProfessorSession.professor).joinedload(ProfessorProfile.user),
        joinedload(SessionBooking.session).joinedload(ProfessorSession.professor).joinedload(ProfessorProfile.college),
        joinedload(SessionBooking.session).joinedload(ProfessorSession.bookings)
    ).filter(SessionBooking.student_id == user.id).all()

    return [_session_to_out(b.session, len(b.session.bookings)) for b in bookings]
