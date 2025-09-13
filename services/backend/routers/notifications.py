from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Notification
from routers.users import get_current_user

router = APIRouter(tags=["Notifications"])

@router.get("/notifications")
def get_notifications(user = Depends(get_current_user), db: Session = Depends(get_db)):
    notes = db.query(Notification).filter(Notification.user_id == user["user_id"]).all()
    return notes
