"""Initial schema

Revision ID: 0001_initial
Revises:
Create Date: 2025-01-01 00:00:00.000000
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = '0001_initial'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # users
    op.create_table('users',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('email', sa.String(255), unique=True, nullable=False),
        sa.Column('full_name', sa.String(255), nullable=False),
        sa.Column('hashed_password', sa.String(255), nullable=False),
        sa.Column('role', sa.Enum('student','mentor','professor','admin', name='userrole'), nullable=False, server_default='student'),
        sa.Column('phone', sa.String(20)),
        sa.Column('city', sa.String(100)),
        sa.Column('state', sa.String(100)),
        sa.Column('class_year', sa.Integer()),
        sa.Column('stream', sa.String(50)),
        sa.Column('is_active', sa.Boolean(), server_default='true'),
        sa.Column('is_verified', sa.Boolean(), server_default='false'),
        sa.Column('avatar_url', sa.String(500)),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('updated_at', sa.DateTime(timezone=True), onupdate=sa.func.now()),
    )

    # refresh_tokens
    op.create_table('refresh_tokens',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('token', sa.String(500), unique=True, nullable=False),
        sa.Column('user_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE')),
        sa.Column('expires_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # assessments
    op.create_table('assessments',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('user_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE'), unique=True),
        sa.Column('messages', postgresql.JSON(), server_default='[]'),
        sa.Column('result', postgresql.JSON()),
        sa.Column('completed', sa.Boolean(), server_default='false'),
        sa.Column('started_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('completed_at', sa.DateTime(timezone=True)),
    )

    # colleges
    op.create_table('colleges',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('name', sa.String(255), nullable=False),
        sa.Column('short_name', sa.String(50)),
        sa.Column('city', sa.String(100), nullable=False),
        sa.Column('state', sa.String(100), nullable=False),
        sa.Column('type', sa.String(50), nullable=False),
        sa.Column('ownership', sa.String(20), nullable=False),
        sa.Column('established', sa.Integer()),
        sa.Column('nirf_rank', sa.Integer()),
        sa.Column('naac_grade', sa.String(5)),
        sa.Column('website', sa.String(255)),
        sa.Column('logo_url', sa.String(500)),
        sa.Column('description', sa.Text()),
        sa.Column('placement_avg_lpa', sa.Float()),
        sa.Column('placement_highest_lpa', sa.Float()),
        sa.Column('placement_percent', sa.Float()),
        sa.Column('total_seats', sa.Integer()),
        sa.Column('hostel_available', sa.Boolean(), server_default='true'),
        sa.Column('fee_per_year_inr', sa.Integer()),
        sa.Column('branches', postgresql.JSON(), server_default='[]'),
        sa.Column('entrance_exams', postgresql.JSON(), server_default='[]'),
        sa.Column('cutoff_info', postgresql.JSON()),
        sa.Column('facilities', postgresql.JSON(), server_default='[]'),
        sa.Column('tags', postgresql.JSON(), server_default='[]'),
        sa.Column('is_active', sa.Boolean(), server_default='true'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # saved_colleges
    op.create_table('saved_colleges',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('student_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE')),
        sa.Column('college_id', sa.Integer(), sa.ForeignKey('colleges.id', ondelete='CASCADE')),
        sa.Column('saved_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # mentor_profiles
    op.create_table('mentor_profiles',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('user_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE'), unique=True),
        sa.Column('bio', sa.Text()),
        sa.Column('education', postgresql.JSON(), server_default='[]'),
        sa.Column('work_experience', postgresql.JSON(), server_default='[]'),
        sa.Column('specializations', postgresql.JSON(), server_default='[]'),
        sa.Column('streams', postgresql.JSON(), server_default='[]'),
        sa.Column('languages', postgresql.JSON(), server_default='[]'),
        sa.Column('session_price_inr', sa.Integer(), server_default='499'),
        sa.Column('free_intro_available', sa.Boolean(), server_default='true'),
        sa.Column('rating', sa.Float(), server_default='0.0'),
        sa.Column('total_reviews', sa.Integer(), server_default='0'),
        sa.Column('total_sessions', sa.Integer(), server_default='0'),
        sa.Column('linkedin_url', sa.String(255)),
        sa.Column('is_verified', sa.Boolean(), server_default='false'),
        sa.Column('is_available', sa.Boolean(), server_default='true'),
        sa.Column('availability_slots', postgresql.JSON(), server_default='[]'),
    )

    # mentor_bookings
    op.create_table('mentor_bookings',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('student_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE')),
        sa.Column('mentor_id', sa.Integer(), sa.ForeignKey('mentor_profiles.id', ondelete='CASCADE')),
        sa.Column('scheduled_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('duration_minutes', sa.Integer(), server_default='60'),
        sa.Column('topic', sa.String(255)),
        sa.Column('notes', sa.Text()),
        sa.Column('meet_link', sa.String(500)),
        sa.Column('status', sa.Enum('pending','confirmed','cancelled','completed', name='bookingstatus'), server_default='pending'),
        sa.Column('is_free_intro', sa.Boolean(), server_default='false'),
        sa.Column('amount_inr', sa.Integer()),
        sa.Column('student_feedback', sa.Text()),
        sa.Column('rating_given', sa.Integer()),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # mentor_reviews
    op.create_table('mentor_reviews',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('mentor_id', sa.Integer(), sa.ForeignKey('mentor_profiles.id', ondelete='CASCADE')),
        sa.Column('student_name', sa.String(100), nullable=False),
        sa.Column('rating', sa.Integer(), nullable=False),
        sa.Column('review', sa.Text()),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # professor_profiles
    op.create_table('professor_profiles',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('user_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE'), unique=True),
        sa.Column('college_id', sa.Integer(), sa.ForeignKey('colleges.id', ondelete='SET NULL')),
        sa.Column('department', sa.String(100)),
        sa.Column('designation', sa.String(100)),
        sa.Column('bio', sa.Text()),
        sa.Column('subjects', postgresql.JSON(), server_default='[]'),
        sa.Column('is_verified', sa.Boolean(), server_default='false'),
    )

    # professor_sessions
    op.create_table('professor_sessions',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('professor_id', sa.Integer(), sa.ForeignKey('professor_profiles.id', ondelete='CASCADE')),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text()),
        sa.Column('scheduled_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('duration_minutes', sa.Integer(), server_default='60'),
        sa.Column('max_students', sa.Integer(), server_default='30'),
        sa.Column('meet_link', sa.String(500)),
        sa.Column('topics', postgresql.JSON(), server_default='[]'),
        sa.Column('status', sa.Enum('scheduled','completed','cancelled', name='sessionstatus'), server_default='scheduled'),
        sa.Column('is_free', sa.Boolean(), server_default='true'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # session_bookings
    op.create_table('session_bookings',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('session_id', sa.Integer(), sa.ForeignKey('professor_sessions.id', ondelete='CASCADE')),
        sa.Column('student_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE')),
        sa.Column('registered_at', sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column('attended', sa.Boolean(), server_default='false'),
    )

    # student_progress
    op.create_table('student_progress',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('user_id', sa.Integer(), sa.ForeignKey('users.id', ondelete='CASCADE'), unique=True),
        sa.Column('assessment_done', sa.Boolean(), server_default='false'),
        sa.Column('colleges_saved', sa.Integer(), server_default='0'),
        sa.Column('mentor_sessions_done', sa.Integer(), server_default='0'),
        sa.Column('professor_sessions_done', sa.Integer(), server_default='0'),
        sa.Column('shortlisted_branches', postgresql.JSON(), server_default='[]'),
        sa.Column('shortlisted_colleges', postgresql.JSON(), server_default='[]'),
        sa.Column('notes', sa.Text()),
        sa.Column('last_active', sa.DateTime(timezone=True), server_default=sa.func.now()),
    )


def downgrade() -> None:
    op.drop_table('student_progress')
    op.drop_table('session_bookings')
    op.drop_table('professor_sessions')
    op.drop_table('professor_profiles')
    op.drop_table('mentor_reviews')
    op.drop_table('mentor_bookings')
    op.drop_table('mentor_profiles')
    op.drop_table('saved_colleges')
    op.drop_table('colleges')
    op.drop_table('assessments')
    op.drop_table('refresh_tokens')
    op.drop_table('users')
    op.execute("DROP TYPE IF EXISTS userrole")
    op.execute("DROP TYPE IF EXISTS bookingstatus")
    op.execute("DROP TYPE IF EXISTS sessionstatus")
