# in routers/mentors.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from dependencies import get_db, get_current_user

router = APIRouter(
    prefix="/mentors",
    tags=["Mentors"]
)

# Dependency to ensure the user is a mentor
def get_current_mentor(current_user: models.User = Depends(get_current_user)):
    if current_user.role != "mentor":
        raise HTTPException(status_code=403, detail="Access forbidden: Requires mentor role")
    return current_user

@router.put("/me/availability", response_model=schemas.User)
def update_mentor_availability(
    availability_data: schemas.MentorAvailabilityUpdate,
    db: Session = Depends(get_db),
    current_mentor: models.User = Depends(get_current_mentor)
):
    """ Updates the availability status for the currently logged-in mentor. """
    valid_statuses = ["Available", "Limited", "Unavailable"]
    if availability_data.availability not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid availability status. Must be one of: {valid_statuses}")

    current_mentor.availability = availability_data.availability
    db.add(current_mentor)
    db.commit()
    db.refresh(current_mentor)
    return current_mentor

@router.get("/me/requests", response_model=List[schemas.MentorshipRequest])
def get_pending_mentor_requests(
    db: Session = Depends(get_db),
    current_mentor: models.User = Depends(get_current_mentor)
):
    """ Gets the list of pending mentorship requests for the current mentor. """
    requests = db.query(models.MentorshipRequest).filter(
        models.MentorshipRequest.mentor_id == current_mentor.id,
        models.MentorshipRequest.status == "pending"
    ).all()
    return requests

@router.post("/me/requests/{request_id}/accept", status_code=status.HTTP_200_OK)
def accept_mentorship_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_mentor: models.User = Depends(get_current_mentor)
):
    """ Accepts a pending mentorship request. """
    request = db.query(models.MentorshipRequest).filter(
        models.MentorshipRequest.id == request_id,
        models.MentorshipRequest.mentor_id == current_mentor.id,
        models.MentorshipRequest.status == "pending"
    ).first()

    if not request:
        raise HTTPException(status_code=404, detail="Pending request not found")

    request.status = "accepted"
    # Optional: Add mentor to project members list?
    # project = request.project
    # if current_mentor not in project.members:
    #     project.members.append(current_mentor)
    db.add(request)
    db.commit()
    return {"message": "Mentorship request accepted"}

@router.post("/me/requests/{request_id}/decline", status_code=status.HTTP_200_OK)
def decline_mentorship_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_mentor: models.User = Depends(get_current_mentor)
):
    """ Declines a pending mentorship request. """
    request = db.query(models.MentorshipRequest).filter(
        models.MentorshipRequest.id == request_id,
        models.MentorshipRequest.mentor_id == current_mentor.id,
        models.MentorshipRequest.status == "pending"
    ).first()

    if not request:
        raise HTTPException(status_code=404, detail="Pending request not found")

    request.status = "declined"
    db.add(request)
    db.commit()
    return {"message": "Mentorship request declined"}

# --- Public endpoint to list all mentors ---
@router.get("/", response_model=List[schemas.User])
def read_mentors(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """ Retrieves a list of all verified mentors for the directory. """
    mentors = db.query(models.User).filter(
        models.User.role == 'mentor',
        models.User.is_verified == True # Only show verified mentors
    ).offset(skip).limit(limit).all()
    # We might want a different schema here that doesn't expose everything
    return mentors