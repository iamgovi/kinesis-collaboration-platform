# in schemas.py
from pydantic import BaseModel
from typing import List, Optional

# --- Skill Schemas ---
class SkillBase(BaseModel):
    name: str

class Skill(SkillBase):
    id: int
    class Config: from_attributes = True

# --- Project Schemas ---
class ProjectOwner(BaseModel):
    id: int
    name: Optional[str] = None
    email: str
    class Config: from_attributes = True

# --- UPDATED: Matches your multi-step form ---
class ProjectCreate(BaseModel):
    title: str
    short_description: str
    description: str
    category: str
    team_size: Optional[int] = None
    timeline: Optional[str] = None
    goals: Optional[str] = None
    skill_ids: List[int] # A list of Skill IDs needed

class Project(BaseModel):
    id: int
    title: str
    short_description: Optional[str] = None
    description: str
    category: Optional[str] = None
    team_size: Optional[int] = None
    timeline: Optional[str] = None
    goals: Optional[str] = None
    status: str
    owner: ProjectOwner
    skills_needed: List[Skill] = []
    members: List[ProjectOwner] = []
    class Config: from_attributes = True

# --- User Schemas ---
class UserCreate(BaseModel):
    email: str
    password: str

# --- UPDATED: This is your "Smart Profile" schema ---
class User(BaseModel):
    id: int
    email: str
    role: str
    name: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None
    availability: Optional[str] = None # For mentors

    skills: List[Skill] = []
    projects: List[Project] = [] # Projects student is a member of

    # --- NEW: For Mentor's Profile "My Mentees" tab ---
    mentee_projects: List[Project] = []

    class Config: from_attributes = True

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None

# --- NEW: Mentor Schemas ---
class MentorAvailabilityUpdate(BaseModel):
    availability: str # "Available", "Limited", or "Unavailable"

# --- NEW: Mentorship Schemas ---
class MentorshipRequest(BaseModel):
    id: int
    project: Project
    status: str
    class Config: from_attributes = True

# --- Token Schema ---
class Token(BaseModel):
    access_token: str
    token_type: str