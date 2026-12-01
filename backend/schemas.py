
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List
from datetime import date

class ClientCreate(BaseModel):
    full_name: str
    birth_date: Optional[date] = None
    body_mass_index: float = None
    phone: str
    email: EmailStr
    password: str
    role: Optional[str] = "client"
    subscription_type_id: int

class ClientOut(BaseModel):
    client_id: int
    full_name: str
    birth_date: Optional[date]  
    body_mass_index: Optional[float]
    phone: str
    email: EmailStr
    registration_date: date
    subscription_name: str | None = None
    enddate: str | None = None
    
    model_config = {
        "from_attributes": True  
    }

class ClientLogin(BaseModel):
    email: EmailStr
    password: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class ServiceOut(BaseModel):
    service_id: int
    name: str

    class Config:
        orm_mode = True

class SubscriptionOut(BaseModel):
    type_id: int
    name: str
    price: float
    duration: int
    services: List[ServiceOut]

    class Config:
        orm_mode = True

class StaffOut(BaseModel):
    staff_id: int
    full_name: str
    position: str
    specialization: str | None
    phone: str
    email: EmailStr

    class Config:
        orm_mode = True


class StaffBase(BaseModel):
    full_name: str
    position: str
    specialization: str | None = None
    phone: str
    email: EmailStr


class StaffCreate(StaffBase):
    password: str     
    role: str         


class StaffUpdate(BaseModel):
    full_name: str | None = None
    position: str | None = None
    specialization: str | None = None
    phone: str | None = None
    email: EmailStr | None = None
    password: str | None = None
    role: str | None = None


class HallBase(BaseModel):
    name: str
    capacity: int
    description: str | None = None

class HallCreate(HallBase):
    pass

class HallUpdate(HallBase):
    pass

class HallOut(HallBase):
    hall_id: int
    type: str

    class Config:
        orm_mode = True

class InventoryBase(BaseModel):
    hall_id: int
    name: str
    quantity: int
    condition: str

class InventoryItem(BaseModel):
    inventory_id: int
    name: str
    quantity: int
    condition: str

    class Config:
        orm_mode = True

class HallResponse(BaseModel):
    hall_id: int
    name: str
    capacity: int
    type: str
    inventory_items: list[InventoryItem] = []  

    class Config:
        orm_mode = True

class FinancialOperationOut(BaseModel):
    operation_id: int
    date: datetime
    amount: int
    payment_method: str
    subscription_id: int
    user: str  # Имя клиента

    class Config:
        orm_mode = True

class InventoryCreate(InventoryBase):
    pass

class InventoryUpdate(InventoryBase):
    pass

class InventoryOut(InventoryBase):
    inventory_id: int
    name: str
    quantity: int
    condition: str
    hall_id: int
    hall_name: str

    class Config:
        orm_mode = True