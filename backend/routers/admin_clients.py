from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from datetime import date, datetime, timedelta
from ..database import get_db
from .. import models, schemas
from ..utils import hash_password

router = APIRouter(prefix="/admin/clients", tags=["AdminClients"])

@router.get("/", response_model=list[schemas.ClientOut])
def get_all_clients(db: Session = Depends(get_db)):
    clients = db.query(models.Client).all()
    result = []

    for client in clients:
        subscription = (
            db.query(models.Subscription)
            .filter(models.Subscription.client_id == client.client_id)
            .first()
        )
        
        result.append(schemas.ClientOut(
            client_id=client.client_id,
            full_name=client.full_name,
            birth_date=client.birth_date,
            phone=client.phone,
            email=client.email,
            body_mass_index=client.body_mass_index,
            registration_date=client.registration_date,
            subscription_name=subscription.type.name if subscription else None,
            enddate = subscription.end_date.strftime("%d-%m-%Y") if subscription and subscription.end_date else None
        ))

    return result

@router.post("/", response_model=schemas.ClientOut)
def create_client(client_data: dict, db: Session = Depends(get_db)):
    subscription_type_id = client_data.pop("subscription_type_id", None)
    if not subscription_type_id:
        raise HTTPException(status_code=400, detail="Не выбран тип абонемента")

    existing = db.query(models.Client).filter(models.Client.email == client_data.get("email")).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email уже зарегистрирован")

    hashed_password = hash_password(client_data.pop("password", ""))

    new_client = models.Client(
        full_name=client_data.get("full_name"),
        birth_date=client_data.get("birth_date"),
        body_mass_index=client_data.get("body_mass_index"),
        phone=client_data.get("phone"),
        email=client_data.get("email"),
        registration_date=client_data.get("registration_date") or date.today(),
        password_hash=hashed_password
    )
    db.add(new_client)
    db.commit()
    db.refresh(new_client)

    # Получаем тип абонемента
    sub_type = db.query(models.SubscriptionType).filter(models.SubscriptionType.type_id == subscription_type_id).first()
    if not sub_type:
        raise HTTPException(status_code=404, detail="Subscription type not found")

    # Вычисляем даты
    start_date = datetime.now()
    end_date = start_date + timedelta(days=sub_type.duration)

    subscription = models.Subscription(
        client_id=new_client.client_id,
        type_id=subscription_type_id,
        status="active",
        start_date=start_date,
        end_date=end_date
    )
    db.add(subscription)
    db.commit()
    db.refresh(subscription)

    # Создаём финансовую операцию
    financial_op = models.FinancialOperation(
        subscription_id=subscription.subscription_id,
        amount=sub_type.price,
        payment_method="card"
    )
    db.add(financial_op)
    db.commit()
    db.refresh(financial_op)

    return new_client

@router.put("/{client_id}", response_model=schemas.ClientOut)
def update_client(client_id: int, client: schemas.ClientCreate, db: Session = Depends(get_db)):
    db_client = db.query(models.Client).filter(models.Client.client_id == client_id).first()
    if not db_client:
        raise HTTPException(status_code=404, detail="Клиент не найден")

    db_client.full_name = client.full_name
    db_client.birth_date = client.birth_date
    db_client.body_mass_index = client.body_mass_index
    db_client.phone = client.phone
    db_client.email = client.email
    if client.password:
        db_client.password_hash = hash_password(client.password)

    db.commit()
    db.refresh(db_client)
    return db_client

@router.delete("/{client_id}")
def delete_client(client_id: int, db: Session = Depends(get_db)):
    db_client = db.query(models.Client).filter(models.Client.client_id == client_id).first()
    if not db_client:
        raise HTTPException(status_code=404, detail="Клиент не найден")

   
    subscriptions = db.query(models.Subscription).filter(models.Subscription.client_id == client_id).all()
    for sub in subscriptions:
        db.query(models.FinancialOperation).filter(models.FinancialOperation.subscription_id == sub.subscription_id).delete()
    db.commit()

   
    db.query(models.Subscription).filter(models.Subscription.client_id == client_id).delete()
    db.commit()

    
    db.delete(db_client)
    db.commit()

    return {"detail": "Клиент удален"}
