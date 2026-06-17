from sqlalchemy import (
    Column, Integer, String, Text, Boolean, Float,
    DateTime, ForeignKey, Enum, JSON, Date, Time
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum


class UserRole(str, enum.Enum):
    student = "student"
    mentor = "mentor"
    professor = "professor"
    admin = "admin"


class SessionStatus(str, enum.Enum):
    scheduled = "scheduled"
    completed = "completed"
    cancelled = "cancelled"


class BookingStatus(str, enum.Enum):
    pending = "pending"
    confirmed = "confirmed"
    cancelled = "cancelled"
    completed = "completed"


# ─── USER ──────────────────────────────────────────────────────────────────────
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    full_name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), default=UserRole.student, nullable=False)
    phone = Column(String(20), nullable=True)
    city = Column(String(100), nullable=True)
    state = Column(String(100), nullable=True)
    class_year = Column(Integer, nullable=True)  # e.g. 11 or 12
    stream = Column(String(50), nullable=True)   # science/commerce/arts
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    avatar_url = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    assessment = relationship("Assessment", back_populates="user", uselist=False)
    mentor_bookings = relationship("MentorBooking", foreign_keys="MentorBooking.student_id", back_populates="student")
    session_bookings = relationship("SessionBooking", foreign_keys="SessionBooking.student_id", back_populates="student")
    progress = relationship("StudentProgress", back_populates="user", uselist=False)
    mentor_profile = relationship("MentorProfile", back_populates="user", uselist=False)
    professor_profile = relationship("ProfessorProfile", back_populates="user", uselist=False)
    saved_colleges = relationship("SavedCollege", back_populates="student")
    refresh_tokens = relationship("RefreshToken", back_populates="user")


# ─── REFRESH TOKEN ─────────────────────────────────────────────────────────────
class RefreshToken(Base):
    __tablename__ = "refresh_tokens"

    id = Column(Integer, primary_key=True)
    token = Column(String(500), unique=True, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    expires_at = Column(DateTime(timezone=True), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="refresh_tokens")


# ─── ASSESSMENT ────────────────────────────────────────────────────────────────
class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    messages = Column(JSON, default=list)      # chat history [{role, content}]
    result = Column(JSON, nullable=True)        # {branches, careers, colleges, summary}
    completed = Column(Boolean, default=False)
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)

    user = relationship("User", back_populates="assessment")


# ─── COLLEGE ───────────────────────────────────────────────────────────────────
class College(Base):
    __tablename__ = "colleges"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    short_name = Column(String(50), nullable=True)
    city = Column(String(100), nullable=False)
    state = Column(String(100), nullable=False)
    type = Column(String(50), nullable=False)   # IIT, NIT, private, deemed, state
    ownership = Column(String(20), nullable=False)  # public, private
    established = Column(Integer, nullable=True)
    nirf_rank = Column(Integer, nullable=True)
    naac_grade = Column(String(5), nullable=True)
    website = Column(String(255), nullable=True)
    logo_url = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)
    placement_avg_lpa = Column(Float, nullable=True)
    placement_highest_lpa = Column(Float, nullable=True)
    placement_percent = Column(Float, nullable=True)
    total_seats = Column(Integer, nullable=True)
    hostel_available = Column(Boolean, default=True)
    fee_per_year_inr = Column(Integer, nullable=True)
    branches = Column(JSON, default=list)       # ["CSE", "ECE", ...]
    entrance_exams = Column(JSON, default=list) # ["JEE Advanced", "JEE Main"]
    cutoff_info = Column(JSON, nullable=True)
    facilities = Column(JSON, default=list)
    tags = Column(JSON, default=list)           # ["research", "placements", "arts"]
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    professor_profiles = relationship("ProfessorProfile", back_populates="college")
    saved_by = relationship("SavedCollege", back_populates="college")


class SavedCollege(Base):
    __tablename__ = "saved_colleges"

    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    college_id = Column(Integer, ForeignKey("colleges.id", ondelete="CASCADE"))
    saved_at = Column(DateTime(timezone=True), server_default=func.now())

    student = relationship("User", back_populates="saved_colleges")
    college = relationship("College", back_populates="saved_by")


# ─── MENTOR ────────────────────────────────────────────────────────────────────
class MentorProfile(Base):
    __tablename__ = "mentor_profiles"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    bio = Column(Text, nullable=True)
    education = Column(JSON, default=list)      # [{degree, college, year}]
    work_experience = Column(JSON, default=list)
    specializations = Column(JSON, default=list) # ["JEE", "NEET", "UX Design"]
    streams = Column(JSON, default=list)         # ["engineering", "medical"]
    languages = Column(JSON, default=list)
    session_price_inr = Column(Integer, default=499)
    free_intro_available = Column(Boolean, default=True)
    rating = Column(Float, default=0.0)
    total_reviews = Column(Integer, default=0)
    total_sessions = Column(Integer, default=0)
    linkedin_url = Column(String(255), nullable=True)
    is_verified = Column(Boolean, default=False)
    is_available = Column(Boolean, default=True)
    availability_slots = Column(JSON, default=list)  # [{day, start, end}]

    user = relationship("User", back_populates="mentor_profile")
    bookings = relationship("MentorBooking", back_populates="mentor")
    reviews = relationship("MentorReview", back_populates="mentor")


class MentorBooking(Base):
    __tablename__ = "mentor_bookings"

    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    mentor_id = Column(Integer, ForeignKey("mentor_profiles.id", ondelete="CASCADE"))
    scheduled_at = Column(DateTime(timezone=True), nullable=False)
    duration_minutes = Column(Integer, default=60)
    topic = Column(String(255), nullable=True)
    notes = Column(Text, nullable=True)
    meet_link = Column(String(500), nullable=True)
    status = Column(Enum(BookingStatus), default=BookingStatus.pending)
    is_free_intro = Column(Boolean, default=False)
    amount_inr = Column(Integer, nullable=True)
    student_feedback = Column(Text, nullable=True)
    rating_given = Column(Integer, nullable=True)  # 1-5
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    student = relationship("User", foreign_keys=[student_id], back_populates="mentor_bookings")
    mentor = relationship("MentorProfile", back_populates="bookings")


class MentorReview(Base):
    __tablename__ = "mentor_reviews"

    id = Column(Integer, primary_key=True)
    mentor_id = Column(Integer, ForeignKey("mentor_profiles.id", ondelete="CASCADE"))
    student_name = Column(String(100), nullable=False)
    rating = Column(Integer, nullable=False)
    review = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    mentor = relationship("MentorProfile", back_populates="reviews")


# ─── PROFESSOR SESSION ─────────────────────────────────────────────────────────
class ProfessorProfile(Base):
    __tablename__ = "professor_profiles"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    college_id = Column(Integer, ForeignKey("colleges.id", ondelete="SET NULL"), nullable=True)
    department = Column(String(100), nullable=True)
    designation = Column(String(100), nullable=True)
    bio = Column(Text, nullable=True)
    subjects = Column(JSON, default=list)
    is_verified = Column(Boolean, default=False)

    user = relationship("User", back_populates="professor_profile")
    college = relationship("College", back_populates="professor_profiles")
    sessions = relationship("ProfessorSession", back_populates="professor")


class ProfessorSession(Base):
    __tablename__ = "professor_sessions"

    id = Column(Integer, primary_key=True)
    professor_id = Column(Integer, ForeignKey("professor_profiles.id", ondelete="CASCADE"))
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    scheduled_at = Column(DateTime(timezone=True), nullable=False)
    duration_minutes = Column(Integer, default=60)
    max_students = Column(Integer, default=30)
    meet_link = Column(String(500), nullable=True)
    topics = Column(JSON, default=list)
    status = Column(Enum(SessionStatus), default=SessionStatus.scheduled)
    is_free = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    professor = relationship("ProfessorProfile", back_populates="sessions")
    bookings = relationship("SessionBooking", back_populates="session")


class SessionBooking(Base):
    __tablename__ = "session_bookings"

    id = Column(Integer, primary_key=True)
    session_id = Column(Integer, ForeignKey("professor_sessions.id", ondelete="CASCADE"))
    student_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    registered_at = Column(DateTime(timezone=True), server_default=func.now())
    attended = Column(Boolean, default=False)

    session = relationship("ProfessorSession", back_populates="bookings")
    student = relationship("User", foreign_keys=[student_id], back_populates="session_bookings")


# ─── PROGRESS ──────────────────────────────────────────────────────────────────
class StudentProgress(Base):
    __tablename__ = "student_progress"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    assessment_done = Column(Boolean, default=False)
    colleges_saved = Column(Integer, default=0)
    mentor_sessions_done = Column(Integer, default=0)
    professor_sessions_done = Column(Integer, default=0)
    shortlisted_branches = Column(JSON, default=list)
    shortlisted_colleges = Column(JSON, default=list)
    notes = Column(Text, nullable=True)
    last_active = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="progress")
