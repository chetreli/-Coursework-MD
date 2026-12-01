from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from .. import models, schemas

router = APIRouter(prefix="/subscriptions", tags=["Subscriptions"])

@router.get("/", response_model=list[schemas.SubscriptionOut])
def get_all_subscriptions(db: Session = Depends(get_db)):
    subs = db.query(models.SubscriptionType).all()
    return subs


@router.get("/{type_id}", response_model=schemas.SubscriptionOut)
def get_subscription(type_id: int, db: Session = Depends(get_db)):
    sub = db.query(models.SubscriptionType).filter(models.SubscriptionType.type_id == type_id).first()
    if not sub:
        raise HTTPException(status_code=404, detail="Subscription not found")
    return sub
