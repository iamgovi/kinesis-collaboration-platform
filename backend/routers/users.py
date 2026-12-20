# in routers/users.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
import models, schemas, security, database
from dependencies import get_db, get_current_user

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)

@router.post("/", status_code=status.HTTP_201_CREATED)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):

    # --- UPDATED LOGIC ---
    # 1. Check email domain and assign role
    user_role = ""
    if user.email.endswith("@vitstudent.ac.in"):
        user_role = "student"
    elif user.email.endswith("@vit.ac.in"):
        user_role = "mentor"
    else:
        # If it's neither, reject it
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Registration is only allowed for @vit.ac.in or @vitstudent.ac.in emails."
        )
    # --- END OF UPDATED LOGIC ---

    # 2. Check if user already exists
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # 3. Hash the password and create a token
    hashed_password = security.get_password_hash(user.password)
    verification_token = security.create_verification_token()

    # 4. Create new user with the correct role
    new_user = models.User(
        email=user.email,
        hashed_password=hashed_password,
        verification_token=verification_token,
        is_verified=False,
        role=user_role  # <-- Set the role dynamically
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # 5. Simulate sending the email
    print("--- VERIFICATION ---")
    print(f"Token for {user.email}: {verification_token}")
    print("--------------------")

    # Return a message
    return {"message": f"Account created for {user.email}. Please check your email to verify."}

@router.get("/verify", status_code=status.HTTP_200_OK)
def verify_user(token: str, db: Session = Depends(get_db)):

    # 1. Find the user by the token
    user = db.query(models.User).filter(models.User.verification_token == token).first()

    # 2. Check if token is valid
    if not user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired verification token."
        )

    # 3. Verify the user
    user.is_verified = True
    user.verification_token = None  # Token is now used, remove it
    db.commit()

    return {"message": "Your account has been successfully verified."}

@router.get("/me", response_model=schemas.User)
def read_users_me(current_user: models.User = Depends(get_current_user)):
    """
    Fetches the profile for the currently authenticated user.
    """
    return current_user

@router.put("/me", response_model=schemas.User)
def update_users_me(
    profile_data: schemas.ProfileUpdate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Updates the profile for the currently authenticated user.
    """
    update_data = profile_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(current_user, key, value)

    db.add(current_user)
    db.commit()
    db.refresh(current_user)

    return current_user

@router.post("/me/skills/{skill_id}", response_model=schemas.User)
def add_skill_to_user(
    skill_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Adds a skill to the currently authenticated user's profile.
    """
    skill = db.query(models.Skill).filter(models.Skill.id == skill_id).first()
    if not skill:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Skill not found"
        )

    if skill in current_user.skills:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already has this skill"
        )

    current_user.skills.append(skill)
    db.commit()
    db.refresh(current_user)

    return current_user

@router.delete("/me/skills/{skill_id}", response_model=schemas.User)
def remove_skill_from_user(
    skill_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Removes a skill from the currently authenticated user's profile.
    """
    skill = db.query(models.Skill).filter(models.Skill.id == skill_id).first()
    if not skill:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Skill not found"
        )

    try:
        current_user.skills.remove(skill)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User does not have this skill"
        )

    db.commit()
    db.refresh(current_user)

    return current_user