from fastapi import APIRouter, Depends,  HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models, schemas
from passlib.context import CryptContext
from ..utils import hash_password

router = APIRouter(prefix="/staff", tags=["Staff"])

@router.get("/positions")
def get_positions(db: Session = Depends(get_db)):
    positions = (
        db.query(models.Staff.position)
        .filter(models.Staff.position.isnot(None))
        .distinct()
        .all()
    )

    result = [position[0] for position in positions]

    # Добавляем стандартные должности
    default_positions = [
        "trainer",
        "administrator",
        "manager",
    ]

    for position in default_positions:
        if position not in result:
            result.append(position)

    return result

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
    staff_data_dict = staff_data.dict()

    password = staff_data_dict.pop("password")
    staff_data_dict["password_hash"] = hash_password(password)

    new_staff = models.Staff(**staff_data_dict)

    db.add(new_staff)
    db.commit()
    db.refresh(new_staff)

    return new_staff



@router.put("/{staff_id}", response_model=schemas.StaffOut)
def update_staff(
    staff_id: int,
    staff_data: schemas.StaffUpdate,
    db: Session = Depends(get_db)
):
    staff = db.query(models.Staff).filter(
        models.Staff.staff_id == staff_id
    ).first()

    if not staff:
        raise HTTPException(status_code=404, detail="Staff not found")

    update_data = staff_data.dict(exclude_unset=True)

    if "password" in update_data:
        password = update_data.pop("password")

        if password:
            staff.password_hash = hash_password(password)
        else:
            update_data.pop("password", None)

    for field, value in update_data.items():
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
