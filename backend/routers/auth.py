from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from passlib.context import CryptContext

from .. import models, schemas
from ..database import get_db
from ..utils import verify_password, create_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def detect_role_by_email(email: str):
    email = email.lower()

    if email.endswith("@admin.com") or email.endswith("@admin.ru"):
        return "admin"

    if email.endswith("@staff.com") or email.endswith("@staff.ru"):
        return "trainer"

    return "client"


@router.post("/login")
def login_staff(
    request: schemas.LoginRequest,
    db: Session = Depends(get_db)
):
    email = request.email.lower()

    user = db.query(models.Staff).filter(
        models.Staff.email == email
    ).first()

    if not user or not verify_password(
        request.password,
        user.password_hash
    ):
        raise HTTPException(
            status_code=401,
            detail="Неверный email или пароль"
        )

    # Определяем роль по должности
    position = user.position.strip().lower()

    if position in ["administrator", "admin"]:
        role = "admin"

    elif position == "trainer":
        role = "trainer"

    else:
        raise HTTPException(
            status_code=403,
            detail="Для этой должности вход в систему не предусмотрен"
        )

    token = create_access_token({
        "sub": email,
        "role": role
    })

    return {
        "access_token": token,
        "role": role,
        "staff_id": user.staff_id,
        "client_id": None,
        "full_name": user.full_name
    }
