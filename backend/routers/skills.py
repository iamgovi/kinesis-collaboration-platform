# in routers/skills.py

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
import models, schemas
from dependencies import get_db

router = APIRouter(
    prefix="/skills",
    tags=["Skills"]
)

@router.post("/", response_model=schemas.Skill, status_code=status.HTTP_201_CREATED)
def create_skill(skill: schemas.SkillBase, db: Session = Depends(get_db)):
    """
    Creates a new skill in the database.
    (In a real app, this might be admin-only)
    """
    # Check if skill already exists
    db_skill = db.query(models.Skill).filter(models.Skill.name == skill.name).first()
    if db_skill:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Skill with this name already exists"
        )

    new_skill = models.Skill(name=skill.name)
    db.add(new_skill)
    db.commit()
    db.refresh(new_skill)
    return new_skill

@router.get("/", response_model=list[schemas.Skill])
def read_skills(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """
    Retrieves a list of all available skills.
    This will power the search/add-skill UI on the frontend.
    """
    skills = db.query(models.Skill).offset(skip).limit(limit).all()
    return skills