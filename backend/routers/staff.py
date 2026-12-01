from fastapi import APIRouter, Depends,  HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models, schemas

router = APIRouter(prefix="/staff", tags=["Staff"])


@router.get("/trainers", response_model=list[schemas.StaffOut])
def get_trainers(db: Session = Depends(get_db)):
    trainers = db.query(models.Staff).filter(models.Staff.position == "trainer").all()
    return trainers


@router.get("/", response_model=list[schemas.StaffOut])
def get_all_stuff(db: Session = Depends(get_db)):
    stuff = db.query(models.Staff).all()
    return stuff

@router.get("/{staff_id}", response_model=schemas.StaffOut)
def get_staff(staff_id: int, db: Session = Depends(get_db)):
    staff = db.query(models.Staff).filter(models.Staff.staff_id == staff_id).first()
    if not staff:
        raise HTTPException(status_code=404, detail="Staff not found")
    return staff



@router.post("/", response_model=schemas.StaffOut)
def create_staff(staff_data: schemas.StaffCreate, db: Session = Depends(get_db)):
    new_staff = models.Staff(**staff_data.dict())
    db.add(new_staff)
    db.commit()
    db.refresh(new_staff)
    return new_staff



@router.put("/{staff_id}", response_model=schemas.StaffOut)
def update_staff(staff_id: int, staff_data: schemas.StaffUpdate, db: Session = Depends(get_db)):
    staff = db.query(models.Staff).filter(models.Staff.staff_id == staff_id).first()
    if not staff:
        raise HTTPException(status_code=404, detail="Staff not found")

    for field, value in staff_data.dict().items():
        setattr(staff, field, value)

    db.commit()
    db.refresh(staff)
    return staff



@router.delete("/{staff_id}")
def delete_staff(staff_id: int, db: Session = Depends(get_db)):
    staff = db.query(models.Staff).filter(models.Staff.staff_id == staff_id).first()
    if not staff:
        raise HTTPException(status_code=404, detail="Staff not found")

    db.delete(staff)
    db.commit()

    return {"detail": "Staff deleted successfully"}
