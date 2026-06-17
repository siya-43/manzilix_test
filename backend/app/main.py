from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers import auth, assessment, colleges, mentors, sessions, dashboard

app = FastAPI(
    title="Manzilix API",
    description="AI-powered career counselling platform for Indian students",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(assessment.router)
app.include_router(colleges.router)
app.include_router(mentors.router)
app.include_router(sessions.router)
app.include_router(dashboard.router)


@app.get("/")
def root():
    return {
        "app": "Manzilix API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }


@app.get("/health")
def health():
    return {"status": "ok"}
