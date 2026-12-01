from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.orm import joinedload

from ..database import get_db
from .. import models, schemas

router = APIRouter(prefix="/halls", tags=["Halls"])


@router.get("/", response_model=list[schemas.HallOut])
def get_halls(db: Session = Depends(get_db)):
    halls = db.query(models.Hall).all()
    return halls

@router.get("/{hall_id}", response_model=schemas.HallOut)
def get_hall(hall_id: int, db: Session = Depends(get_db)):
    hall = db.query(models.Hall).filter(models.Hall.hall_id == hall_id).first()
    if not hall:
        raise HTTPException(status_code=404, detail="Hall not found")
    return hall

@router.get("/admin", response_model=list[schemas.HallResponse])
def get_halls_admin(db: Session = Depends(get_db)):
    halls = db.query(models.Hall).options(joinedload(models.Hall.inventory_items)).all()
    return halls

@router.post("/", response_model=schemas.HallOut)
def create_hall(hall_data: schemas.HallCreate, db: Session = Depends(get_db)):
    hall = models.Hall(**hall_data.dict())
    db.add(hall)
    db.commit()
    db.refresh(hall)
    return hall


@router.put("/{hall_id}", response_model=schemas.HallOut)
def update_hall(hall_id: int, hall_data: schemas.HallUpdate, db: Session = Depends(get_db)):
    hall = db.query(models.Hall).filter(models.Hall.hall_id == hall_id).first()
    if not hall:
        raise HTTPException(status_code=404, detail="Hall not found")
    
    for field, value in hall_data.dict().items():
        setattr(hall, field, value)

    db.commit()
    db.refresh(hall)
    return hall


@router.delete("/{hall_id}")
def delete_hall(hall_id: int, db: Session = Depends(get_db)):
    hall = db.query(models.Hall).filter(models.Hall.hall_id == hall_id).first()
    if not hall:
        raise HTTPException(status_code=404, detail="Hall not found")

    db.delete(hall)
    db.commit()
    return {"message": "Hall deleted"}
