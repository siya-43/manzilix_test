from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import or_
from typing import Optional
from math import ceil
from app.database import get_db
from app.models import User, MentorProfile, MentorBooking, StudentProgress
from app.schemas.schemas import MentorOut, BookMentorRequest, MentorBookingOut
from app.middleware.auth import get_current_user

router = APIRouter(prefix="/mentors", tags=["mentors"])


def _mentor_to_out(m: MentorProfile) -> dict:
    return {
        "id": m.id,
        "user_id": m.user_id,
        "full_name": m.user.full_name,
        "avatar_url": m.user.avatar_url,
        "bio": m.bio,
        "education": m.education or [],
        "work_experience": m.work_experience or [],
        "specializations": m.specializations or [],
        "streams": m.streams or [],
        "languages": m.languages or [],
        "session_price_inr": m.session_price_inr,
        "free_intro_available": m.free_intro_available,
        "rating": m.rating,
        "total_reviews": m.total_reviews,
        "total_sessions": m.total_sessions,
        "linkedin_url": m.linkedin_url,
        "is_verified": m.is_verified,
        "is_available": m.is_available,
    }


@router.get("/")
def list_mentors(
    db: Session = Depends(get_db),
    search: Optional[str] = None,
    stream: Optional[str] = None,
    specialization: Optional[str] = None,
    max_price: Optional[int] = None,
    min_rating: Optional[float] = None,
    page: int = Query(1, ge=1),
    per_page: int = Query(9, ge=1, le=30)
):
    q = db.query(MentorProfile).join(User).options(joinedload(MentorProfile.user)).filter(
        MentorProfile.is_verified == True,
        MentorProfile.is_available == True,
        User.is_active == True
    )

    if search:
        q = q.filter(or_(
            User.full_name.ilike(f"%{search}%"),
            MentorProfile.bio.ilike(f"%{search}%")
        ))
    if max_price:
        q = q.filter(MentorProfile.session_price_inr <= max_price)
    if min_rating:
        q = q.filter(MentorProfile.rating >= min_rating)

    total = q.count()
    mentors = q.order_by(MentorProfile.rating.desc()).offset((page - 1) * per_page).limit(per_page).all()

    return {
        "items": [_mentor_to_out(m) for m in mentors],
        "total": total,
        "page": page,
        "per_page": per_page,
        "pages": ceil(total / per_page)
    }


@router.get("/{mentor_id}")
def get_mentor(mentor_id: int, db: Session = Depends(get_db)):
    mentor = db.query(MentorProfile).options(
        joinedload(MentorProfile.user),
        joinedload(MentorProfile.reviews)
    ).filter(MentorProfile.id == mentor_id).first()
    if not mentor:
        raise HTTPException(404, "Mentor not found")
    data = _mentor_to_out(mentor)
    data["reviews"] = [
        {"student_name": r.student_name, "rating": r.rating, "review": r.review}
        for r in mentor.reviews
    ]
    return data


@router.post("/book")
def book_mentor(
    data: BookMentorRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    mentor = db.query(MentorProfile).filter(
        MentorProfile.id == data.mentor_id,
        MentorProfile.is_verified == True
    ).first()
    if not mentor:
        raise HTTPException(404, "Mentor not found")

    # Check for intro session conflict
    if data.is_free_intro:
        existing_intro = db.query(MentorBooking).filter(
            MentorBooking.student_id == user.id,
            MentorBooking.mentor_id == data.mentor_id,
            MentorBooking.is_free_intro == True
        ).first()
        if existing_intro:
            raise HTTPException(400, "You've already booked a free intro with this mentor")

    amount = 0 if data.is_free_intro else mentor.session_price_inr
    meet_link = f"https://meet.google.com/manzilix-{user.id}-{mentor.id}"

    booking = MentorBooking(
        student_id=user.id,
        mentor_id=data.mentor_id,
        scheduled_at=data.scheduled_at,
        topic=data.topic,
        notes=data.notes,
        is_free_intro=data.is_free_intro,
        amount_inr=amount,
        meet_link=meet_link,
        status="confirmed"
    )
    db.add(booking)

    # Update progress
    progress = db.query(StudentProgress).filter(StudentProgress.user_id == user.id).first()
    if progress:
        progress.mentor_sessions_done += 1

    db.commit()
    db.refresh(booking)

    return {
        "id": booking.id,
        "mentor_name": mentor.user.full_name,
        "scheduled_at": booking.scheduled_at,
        "meet_link": booking.meet_link,
        "status": booking.status,
        "amount_inr": booking.amount_inr,
        "message": "Session booked successfully!"
    }


@router.get("/my/bookings")
def my_mentor_bookings(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    bookings = db.query(MentorBooking).options(
        joinedload(MentorBooking.mentor).joinedload(MentorProfile.user)
    ).filter(MentorBooking.student_id == user.id).order_by(MentorBooking.scheduled_at.desc()).all()

    return [
        {
            "id": b.id,
            "mentor_id": b.mentor_id,
            "mentor_name": b.mentor.user.full_name,
            "scheduled_at": b.scheduled_at,
            "duration_minutes": b.duration_minutes,
            "topic": b.topic,
            "meet_link": b.meet_link,
            "status": b.status,
            "is_free_intro": b.is_free_intro,
            "amount_inr": b.amount_inr,
        }
        for b in bookings
    ]
