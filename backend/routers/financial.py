from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session, joinedload
from datetime import date, datetime
from ..database import get_db
from .. import models, schemas

router = APIRouter(prefix="/financial", tags=["Financial"])

@router.get("/", response_model=list[schemas.FinancialOperationOut])
def get_operations(
    start_date: date | None = None,
    end_date: date | None = None,
    method: str | None = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.FinancialOperation).join(models.Subscription).join(models.Client).options(joinedload(models.FinancialOperation.subscription).joinedload(models.Subscription.client))

    if start_date:
        query = query.filter(models.FinancialOperation.date >= datetime.combine(start_date, datetime.min.time()))
    if end_date:
        query = query.filter(models.FinancialOperation.date <= datetime.combine(end_date, datetime.max.time()))
    if method:
        query = query.filter(models.FinancialOperation.payment_method == method)

    ops = query.all()
    result = []

    for op in ops:
        user_name = op.subscription.client.full_name if op.subscription.client else "Неизвестно"
        op_date = op.date or datetime.now()
        result.append(
            schemas.FinancialOperationOut(
                operation_id=op.operation_id,
                date=op_date,
                amount=op.amount,
                payment_method=op.payment_method,
                subscription_id=op.subscription_id,
                user=user_name
        )
        )
    return result
