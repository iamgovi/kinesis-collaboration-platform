import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
# --- Import all routers ---
from routers import users, auth, skills, projects, mentors
import models

Base.metadata.create_all(bind=engine)
app = FastAPI(
    title="Kinesis Collaboration Platform API",
    description="Academic prototype API for project discovery and mentorship workflows.",
    version="0.1.0",
)

origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS", "http://localhost,http://localhost:3000"
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

# --- Include all routers ---
app.include_router(users.router)
app.include_router(auth.router)
app.include_router(skills.router)
app.include_router(projects.router)
app.include_router(mentors.router)


@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "ok"}
