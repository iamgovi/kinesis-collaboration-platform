# in routers/projects.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from dependencies import get_db, get_current_user

router = APIRouter(
    prefix="/projects",
    tags=["Projects"]
)

@router.post("/", response_model=schemas.Project, status_code=status.HTTP_201_CREATED)
def create_project(
    project_data: schemas.ProjectCreate, # Changed variable name
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """ Creates a new project. Logged-in user becomes the owner. """
    # Only students can create projects for now
    if current_user.role != "student":
        raise HTTPException(status_code=403, detail="Only students can create projects")

    # Find skills
    skills = db.query(models.Skill).filter(models.Skill.id.in_(project_data.skill_ids)).all()
    if len(skills) != len(project_data.skill_ids):
        raise HTTPException(status_code=400, detail="One or more skill IDs invalid")

    # Create project with all new fields
    new_project = models.Project(
        title=project_data.title,
        short_description=project_data.short_description,
        description=project_data.description,
        category=project_data.category,
        team_size=project_data.team_size,
        timeline=project_data.timeline,
        goals=project_data.goals,
        owner=current_user,
        skills_needed=skills
    )

    new_project.members.append(current_user) # Owner is a member
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project

@router.get("/", response_model=List[schemas.Project])
def read_projects(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """ Retrieves all projects for the main dashboard. """
    projects = db.query(models.Project).offset(skip).limit(limit).all()
    return projects

# --- NEW Endpoint: Request Mentorship ---
@router.post("/{project_id}/request_mentor/{mentor_id}", status_code=status.HTTP_201_CREATED)
def request_mentorship(
    project_id: int,
    mentor_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """ Allows the project owner to request mentorship from a specific mentor. """
    # Get project
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    # Check if current user owns the project
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only the project owner can request mentorship")

    # Get mentor
    mentor = db.query(models.User).filter(models.User.id == mentor_id, models.User.role == 'mentor').first()
    if not mentor:
        raise HTTPException(status_code=404, detail="Mentor not found or user is not a mentor")

    # Check if a request already exists
    existing_request = db.query(models.MentorshipRequest).filter(
        models.MentorshipRequest.project_id == project_id,
        models.MentorshipRequest.mentor_id == mentor_id
    ).first()
    if existing_request:
        raise HTTPException(status_code=400, detail="Mentorship request already sent")

    # Create request
    new_request = models.MentorshipRequest(project_id=project_id, mentor_id=mentor_id, status="pending")
    db.add(new_request)
    db.commit()

    return {"message": "Mentorship request sent successfully"}