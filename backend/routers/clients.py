from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import date, datetime, timezone
from dateutil.relativedelta import relativedelta
from ..database import get_db
from .. import models, schemas
from ..utils import hash_password, verify_password, create_access_token
from .auth import detect_role_by_email

router = APIRouter(prefix="/clients", tags=["Clients"])


@router.post("/register")
def register_user(user: schemas.ClientCreate, db: Session = Depends(get_db)):

    existing_client = db.query(models.Client).filter_by(email=user.email).first()
    existing_staff = db.query(models.Staff).filter_by(email=user.email).first()

    if existing_client or existing_staff:
        raise HTTPException(status_code=400, detail="Email уже зарегистрирован")

    email = user.email.lower()
    role = detect_role_by_email(email)
    hashed_password = hash_password(user.password)

    # === Если это админ или тренер ===
    if role == "admin" or role == "trainer":
        new_staff = models.Staff(
            full_name=user.full_name,
            position="admin" if role == "admin" else "trainer",
            specialization=None,
            phone=user.phone,
            email=user.email,
            password_hash=hashed_password
        )
        db.add(new_staff)
        db.commit()
        db.refresh(new_staff)

        return {
            "staff_id": new_staff.staff_id,
            "role": role
        }

    # === Клиент ===
    new_client = models.Client(
        full_name=user.full_name,
        birth_date=user.birth_date,
        phone=user.phone,
        email=user.email,
        body_mass_index=user.body_mass_index,
        registration_date=date.today(),
        password_hash=hashed_password,
    )
    db.add(new_client)
    db.commit()
    db.refresh(new_client)

    # === Создаём подписку клиенту ===
    sub_type = db.query(models.SubscriptionType).filter(
        models.SubscriptionType.type_id == user.subscription_type_id
    ).first()

    if not sub_type:
        raise HTTPException(status_code=400, detail="Некорректный абонемент")

    start = datetime.now()
    end = start + relativedelta(months=sub_type.duration)

    new_subscription = models.Subscription(
        client_id=new_client.client_id,
        type_id=sub_type.type_id,
        status="active",
        start_date=start,
        end_date=end
    )
    db.add(new_subscription)
    db.commit()
    db.refresh(new_subscription)

    return {
        "client_id": new_client.client_id,
        "role": "client",
        "subscription": sub_type.name
    }

@router.get("/{client_id}", response_model=schemas.ClientOut)
def get_client(client_id: int, db: Session = Depends(get_db)):
    client = db.query(models.Client).filter(models.Client.client_id == client_id).first()
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")
    return client

@router.post("/login")
def login_client(credentials: schemas.ClientLogin, db: Session = Depends(get_db)):
    client = db.query(models.Client).filter(models.Client.email == credentials.email).first()
    
    if not client or not verify_password(credentials.password, client.password_hash):
        raise HTTPException(status_code=400, detail="Неверный email или пароль")

    token = create_access_token({"sub": client.email, "role": "client"})

    return {
        "access_token": token,
        "token_type": "bearer",
        "client_id": client.client_id,
        "staff_id": None,
        "role": "client",
        "full_name": client.full_name
    }

@router.get("/check-subscription/{client_id}")
def check_subscription(client_id: int, db: Session = Depends(get_db)):
    subscription = (
        db.query(models.Subscription)
        .filter(models.Subscription.client_id == client_id, models.Subscription.status == "active")
        .first()
    )

    if not subscription:
        return {"active": False}

    
    now = datetime.now(timezone.utc)
    if hasattr(subscription, "start_date") and hasattr(subscription, "end_date"):
        active = subscription.start_date <= now <= subscription.end_date
    else:
        active = True  
    return {"active": active}
