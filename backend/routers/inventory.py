from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload
from pydantic import BaseModel
from ..database import get_db
from ..models import Inventory
from ..schemas import InventoryOut, InventoryCreate,  InventoryUpdate

router = APIRouter(prefix="/inventory", tags=["Inventory"])

@router.get("/", response_model=list[InventoryOut])
def get_inventory(db: Session = Depends(get_db)):
    items = db.query(Inventory).options(joinedload(Inventory.hall)).all()
    return items


@router.get("/{item_id}", response_model=InventoryOut)
def get_inventory_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(Inventory).filter(Inventory.inventory_id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Оборудование не найдено")
    return item



@router.post("/", response_model=InventoryOut)
def create_inventory(data: InventoryCreate, db: Session = Depends(get_db)):
    item = Inventory(**data.dict())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{item_id}", response_model=InventoryOut)
def update_inventory(item_id: int, data: InventoryUpdate, db: Session = Depends(get_db)):
    item = db.query(Inventory).filter(Inventory.inventory_id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Оборудование не найдено")

    for key, value in data.dict().items():
        setattr(item, key, value)

    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}")
def delete_inventory(item_id: int, db: Session = Depends(get_db)):
    item = db.query(Inventory).filter(Inventory.inventory_id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Оборудование не найдено")

    db.delete(item)
    db.commit()
    return {"detail": "Удалено"}
