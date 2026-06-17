from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from typing import Optional
from math import ceil
from app.database import get_db
from app.models import User, College, SavedCollege
from app.schemas.schemas import CollegeOut, CollegeListResponse
from app.middleware.auth import get_current_user

router = APIRouter(prefix="/colleges", tags=["colleges"])


@router.get("/", response_model=CollegeListResponse)
def list_colleges(
    db: Session = Depends(get_db),
    search: Optional[str] = None,
    state: Optional[str] = None,
    type: Optional[str] = None,
    ownership: Optional[str] = None,
    branch: Optional[str] = None,
    entrance_exam: Optional[str] = None,
    max_fee: Optional[int] = None,
    min_placement_avg: Optional[float] = None,
    page: int = Query(1, ge=1),
    per_page: int = Query(12, ge=1, le=50)
):
    q = db.query(College).filter(College.is_active == True)

    if search:
        q = q.filter(or_(
            College.name.ilike(f"%{search}%"),
            College.city.ilike(f"%{search}%"),
            College.short_name.ilike(f"%{search}%")
        ))
    if state:
        q = q.filter(College.state.ilike(f"%{state}%"))
    if type:
        q = q.filter(College.type.ilike(f"%{type}%"))
    if ownership:
        q = q.filter(College.ownership == ownership)
    if max_fee:
        q = q.filter(College.fee_per_year_inr <= max_fee)
    if min_placement_avg:
        q = q.filter(College.placement_avg_lpa >= min_placement_avg)

    # JSON field filters (PostgreSQL)
    if branch:
        q = q.filter(College.branches.cast(db.bind.dialect.dbapi.Binary).contains(branch))

    total = q.count()
    items = q.order_by(College.nirf_rank.asc().nulls_last()).offset((page - 1) * per_page).limit(per_page).all()

    return CollegeListResponse(
        items=items,
        total=total,
        page=page,
        per_page=per_page,
        pages=ceil(total / per_page)
    )


@router.get("/{college_id}", response_model=CollegeOut)
def get_college(college_id: int, db: Session = Depends(get_db)):
    college = db.query(College).filter(College.id == college_id, College.is_active == True).first()
    if not college:
        raise HTTPException(404, "College not found")
    return college


@router.post("/{college_id}/save")
def save_college(
    college_id: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    college = db.query(College).filter(College.id == college_id).first()
    if not college:
        raise HTTPException(404, "College not found")

    existing = db.query(SavedCollege).filter(
        SavedCollege.student_id == user.id,
        SavedCollege.college_id == college_id
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        return {"saved": False, "message": "Removed from saved"}

    saved = SavedCollege(student_id=user.id, college_id=college_id)
    db.add(saved)

    # Update progress
    from app.models import StudentProgress
    progress = db.query(StudentProgress).filter(StudentProgress.user_id == user.id).first()
    if progress:
        progress.colleges_saved = db.query(SavedCollege).filter(SavedCollege.student_id == user.id).count() + 1

    db.commit()
    return {"saved": True, "message": "College saved"}


@router.get("/saved/list", response_model=list[CollegeOut])
def get_saved_colleges(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    saved = db.query(SavedCollege).filter(SavedCollege.student_id == user.id).all()
    return [s.college for s in saved]
