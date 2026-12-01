from fastapi import APIRouter, Depends, HTTPException, Query, Body
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from ..database import get_db
from ..models import Training, TrainingParticipant, Client, Staff


router = APIRouter()

@router.get("/admin/training")
def get_classes(
    hall_id: int = Query(...),
    start_date: str = Query(...),
    end_date: str = Query(...),
    db: Session = Depends(get_db)
):
    try:
        start = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d") + timedelta(days=1) 

        
        classes = (
            db.query(Training, Staff)
            .join(Staff, Training.trainer_id == Staff.staff_id)  
            .filter(
                Training.hall_id == hall_id,
                Training.date >= start,
                Training.date < end
            )
            .all()
        )

        result = [
            {
                "id": cls.training_id,
                "hall_id": cls.hall_id,
                "trainer": trainer.full_name,
                "date": cls.date.isoformat(),
                "duration": cls.duration,
                "type": cls.type,
                "status": cls.status
            }
            for cls, trainer in classes
        ]
        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

@router.post("/admin/training")
def create_training(
    hall_id: int = Body(...),
    trainer_id: int = Body(...),
    type: str = Body(...),
    date: str = Body(...),  # ISO datetime
    duration: int = Body(...),
    db: Session = Depends(get_db)
):
    try:
        dt = datetime.fromisoformat(date)

        new_class = Training(
            hall_id=hall_id,
            trainer_id=trainer_id,
            type=type,
            date=dt,
            duration=duration,
            status="planned"
        )

        db.add(new_class)
        db.commit()
        db.refresh(new_class)

        return {"message": "Training created", "id": new_class.training_id}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.delete("/admin/training/{training_id}")
def delete_training(training_id: int, db: Session = Depends(get_db)):
    try:
        training = db.query(Training).filter(Training.training_id == training_id).first()
        if not training:
            raise HTTPException(status_code=404, detail="Training not found")

        db.delete(training)
        db.commit()

        return {"message": "Training deleted"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.get("/trainings/client/{client_id}")
def get_client_trainings(client_id: int, db: Session = Depends(get_db)):
    client = db.query(Client).filter(Client.client_id == client_id).first()
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")

    today = datetime(2025, 11, 23)

    # Получаем все тренировки, на которые записан клиент
    trainings = (
        db.query(Training, Staff)
        .join(TrainingParticipant, TrainingParticipant.training_id == Training.training_id)
        .join(Staff, Training.trainer_id == Staff.staff_id)
        .filter(TrainingParticipant.client_id == client_id)
        .filter(Training.date >= today)
        .order_by(Training.date.asc())
        .all()
    )

    # Формируем результат
    result = [
        {
            "id": t.training_id,
            "hall_id": t.hall_id,
            "trainer": s.full_name,
            "date": t.date.isoformat(),
            "duration": t.duration,
            "type": t.type,
            "status": t.status
        }
        for t, s in trainings
    ]

    return result
