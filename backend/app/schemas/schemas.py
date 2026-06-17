from pydantic import BaseModel, EmailStr, Field, validator
from typing import Optional, List, Any
from datetime import datetime
from app.models.models import UserRole, BookingStatus, SessionStatus


# ─── AUTH ──────────────────────────────────────────────────────────────────────
class RegisterRequest(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2, max_length=255)
    password: str = Field(min_length=8)
    phone: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    class_year: Optional[int] = None
    stream: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: "UserOut"

class RefreshRequest(BaseModel):
    refresh_token: str


# ─── USER ──────────────────────────────────────────────────────────────────────
class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    role: UserRole
    phone: Optional[str]
    city: Optional[str]
    state: Optional[str]
    class_year: Optional[int]
    stream: Optional[str]
    is_active: bool
    is_verified: bool
    avatar_url: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    class_year: Optional[int] = None
    stream: Optional[str] = None


# ─── ASSESSMENT ────────────────────────────────────────────────────────────────
class ChatMessage(BaseModel):
    role: str   # "user" | "assistant"
    content: str

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str
    completed: bool = False
    result: Optional[dict] = None

class AssessmentOut(BaseModel):
    id: int
    messages: List[dict]
    result: Optional[dict]
    completed: bool
    started_at: datetime
    completed_at: Optional[datetime]

    class Config:
        from_attributes = True


# ─── COLLEGE ───────────────────────────────────────────────────────────────────
class CollegeOut(BaseModel):
    id: int
    name: str
    short_name: Optional[str]
    city: str
    state: str
    type: str
    ownership: str
    nirf_rank: Optional[int]
    naac_grade: Optional[str]
    website: Optional[str]
    logo_url: Optional[str]
    description: Optional[str]
    placement_avg_lpa: Optional[float]
    placement_highest_lpa: Optional[float]
    placement_percent: Optional[float]
    fee_per_year_inr: Optional[int]
    hostel_available: bool
    branches: List[str]
    entrance_exams: List[str]
    facilities: List[str]
    tags: List[str]
    established: Optional[int]

    class Config:
        from_attributes = True

class CollegeFilter(BaseModel):
    state: Optional[str] = None
    type: Optional[str] = None
    ownership: Optional[str] = None
    branch: Optional[str] = None
    entrance_exam: Optional[str] = None
    max_fee: Optional[int] = None
    min_placement_avg: Optional[float] = None
    search: Optional[str] = None
    page: int = 1
    per_page: int = 12

class CollegeListResponse(BaseModel):
    items: List[CollegeOut]
    total: int
    page: int
    per_page: int
    pages: int


# ─── MENTOR ────────────────────────────────────────────────────────────────────
class MentorOut(BaseModel):
    id: int
    user_id: int
    full_name: str
    avatar_url: Optional[str]
    bio: Optional[str]
    education: List[dict]
    work_experience: List[dict]
    specializations: List[str]
    streams: List[str]
    languages: List[str]
    session_price_inr: int
    free_intro_available: bool
    rating: float
    total_reviews: int
    total_sessions: int
    linkedin_url: Optional[str]
    is_verified: bool
    is_available: bool

    class Config:
        from_attributes = True

class MentorFilter(BaseModel):
    stream: Optional[str] = None
    specialization: Optional[str] = None
    max_price: Optional[int] = None
    min_rating: Optional[float] = None
    search: Optional[str] = None
    page: int = 1
    per_page: int = 9

class BookMentorRequest(BaseModel):
    mentor_id: int
    scheduled_at: datetime
    topic: Optional[str] = None
    notes: Optional[str] = None
    is_free_intro: bool = False

class MentorBookingOut(BaseModel):
    id: int
    mentor_id: int
    mentor_name: str
    scheduled_at: datetime
    duration_minutes: int
    topic: Optional[str]
    meet_link: Optional[str]
    status: BookingStatus
    is_free_intro: bool
    amount_inr: Optional[int]
    created_at: datetime

    class Config:
        from_attributes = True


# ─── PROFESSOR SESSIONS ────────────────────────────────────────────────────────
class ProfessorSessionOut(BaseModel):
    id: int
    professor_id: int
    professor_name: str
    college_name: Optional[str]
    department: Optional[str]
    title: str
    description: Optional[str]
    scheduled_at: datetime
    duration_minutes: int
    max_students: int
    registered_count: int
    topics: List[str]
    status: SessionStatus
    is_free: bool
    meet_link: Optional[str]

    class Config:
        from_attributes = True

class SessionFilter(BaseModel):
    college_id: Optional[int] = None
    topic: Optional[str] = None
    from_date: Optional[datetime] = None
    page: int = 1
    per_page: int = 9


# ─── PROGRESS ──────────────────────────────────────────────────────────────────
class ProgressOut(BaseModel):
    assessment_done: bool
    colleges_saved: int
    mentor_sessions_done: int
    professor_sessions_done: int
    shortlisted_branches: List[str]
    shortlisted_colleges: List[str]
    notes: Optional[str]

    class Config:
        from_attributes = True

class ProgressUpdate(BaseModel):
    shortlisted_branches: Optional[List[str]] = None
    shortlisted_colleges: Optional[List[str]] = None
    notes: Optional[str] = None
