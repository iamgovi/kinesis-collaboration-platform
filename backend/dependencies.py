# in dependencies.py
import database
from sqlalchemy.orm import Session
from fastapi import Depends, HTTPException, status
import security
import models

# Dependency to get a database session
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_user(
    token: str = Depends(security.oauth2_scheme),
    db: Session = Depends(get_db)
):
    """
    Decodes the token, gets the user from the DB, and returns it.
    This will be our dependency for all protected routes.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    email = security.decode_access_token(token, credentials_exception)
    user = db.query(models.User).filter(models.User.email == email).first()

    if user is None:
        raise credentials_exception

    # You could add checks here, e.g., if user.is_active is False

    return user