from fastapi import APIRouter, Depends
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db
from .. import models

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/subscriptions/count")
def count_subscriptions(start_date: str, end_date: str, db: Session = Depends(get_db)):
    start_dt = datetime.fromisoformat(start_date)
    end_dt = datetime.fromisoformat(end_date)
    
    count = db.query(models.Subscription).filter(
        models.Subscription.start_date <= end_dt,
        models.Subscription.end_date >= start_dt
    ).count()
    return {"count": count}


@router.get("/trainings/count")
def count_trainings(start_date: str, end_date: str, db: Session = Depends(get_db)):
    count = db.query(models.Training).filter(
        models.Training.status == "passed",
        models.Training.date >= start_date,
        models.Training.date <= end_date
    ).count()
    return {"count": count}


@router.get("/trainers/top")
def top_trainers(limit: int = 3, db: Session = Depends(get_db)):
    result = (
        db.query(
            models.Staff.full_name,
            func.count(models.Training.training_id).label("trainings_count")
        )
        .join(models.Training, models.Training.trainer_id == models.Staff.staff_id)
        .filter(models.Training.status == "passed")
        .group_by(models.Staff.staff_id)
        .order_by(func.count(models.Training.training_id).desc())
        .limit(limit)
        .all()
    )
    return [{"full_name": r[0], "trainings_count": r[1]} for r in result]
