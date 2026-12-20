# in models.py
from sqlalchemy import Column, Integer, String, Boolean, Table, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

# Junction table for User <-> Skill (many-to-many)
user_skill_table = Table(
    'user_skills', Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id'), primary_key=True),
    Column('skill_id', Integer, ForeignKey('skills.id'), primary_key=True)
)

# Junction table for Project <-> Skill (many-to-many)
project_skill_table = Table(
    'project_skills_needed', Base.metadata,
    Column('project_id', Integer, ForeignKey('projects.id'), primary_key=True),
    Column('skill_id', Integer, ForeignKey('skills.id'), primary_key=True)
)

# Junction table for Project <-> User (many-to-many for team members)
project_member_table = Table(
    'project_members', Base.metadata,
    Column('project_id', Integer, ForeignKey('projects.id'), primary_key=True),
    Column('user_id', Integer, ForeignKey('users.id'), primary_key=True)
)

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="student", nullable=False) # 'student' or 'mentor'
    is_verified = Column(Boolean, default=False, nullable=False)
    verification_token = Column(String(36), unique=True, index=True, nullable=True)
    name = Column(String, index=True)
    bio = Column(String)
    location = Column(String)

    # --- NEW: Mentor Availability ---
    availability = Column(String, default="Available", nullable=True) # Available, Limited, Unavailable

    # Relationships
    skills = relationship("Skill", secondary=user_skill_table, back_populates="users")
    owned_projects = relationship("Project", back_populates="owner")
    projects = relationship("Project", secondary=project_member_table, back_populates="members")

    # --- NEW: Relationships for Mentorship ---
    mentorship_requests_received = relationship("MentorshipRequest", foreign_keys="[MentorshipRequest.mentor_id]", back_populates="mentor")

class Skill(Base):
    __tablename__ = "skills"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)

    users = relationship("User", secondary=user_skill_table, back_populates="skills")
    projects_needed_for = relationship("Project", secondary=project_skill_table, back_populates="skills_needed")

class Project(Base):
    __tablename__ = "projects"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)

    # --- NEW: Fields from your form ---
    short_description = Column(String, nullable=True)
    description = Column(String, nullable=False)
    category = Column(String, nullable=True)
    team_size = Column(Integer, nullable=True)
    timeline = Column(String, nullable=True)
    goals = Column(String, nullable=True)
    # ---

    status = Column(String, default="Recruiting", nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="owned_projects")
    skills_needed = relationship("Skill", secondary=project_skill_table, back_populates="projects_needed_for")
    members = relationship("User", secondary=project_member_table, back_populates="projects")

    mentorship_requests = relationship("MentorshipRequest", back_populates="project")

# --- NEW: Mentorship Request Table ---
class MentorshipRequest(Base):
    __tablename__ = "mentorship_requests"
    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    mentor_id = Column(Integer, ForeignKey("users.id"))
    status = Column(String, default="pending") # pending, accepted, declined

    project = relationship("Project", back_populates="mentorship_requests")
    mentor = relationship("User", foreign_keys=[mentor_id], back_populates="mentorship_requests_received")