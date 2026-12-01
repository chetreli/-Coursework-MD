from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey, Table,DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from .database import Base


subscription_services = Table(
    "subscriptionservices",
    Base.metadata,
    Column("type_id", Integer, ForeignKey("subscriptiontypes.type_id"), primary_key=True),
    Column("service_id", Integer, ForeignKey("services.service_id"), primary_key=True)
)

class Service(Base):
    __tablename__ = "services"

    service_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)


class SubscriptionType(Base):
    __tablename__ = "subscriptiontypes"

    type_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    price = Column(Float, nullable=False)
    duration = Column(Integer, nullable=False)

    services = relationship(
        "Service",
        secondary=subscription_services,
        backref="subscriptions"
    )
    
class Client(Base):
    __tablename__ = "clients"

    client_id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    birth_date = Column(Date, nullable=True)
    body_mass_index = Column(Float, nullable=True)
    phone = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    registration_date = Column(Date, server_default=func.current_date())
    password_hash = Column(String, nullable=False)

    subscriptions = relationship("Subscription", backref="client", cascade="all, delete-orphan")

class Staff(Base):
    __tablename__ = "staff"

    staff_id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    position = Column(String, nullable=False)  
    specialization = Column(String, nullable=True)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False, unique=True)
    password_hash = Column(String, nullable=False)

class Hall(Base):
    __tablename__ = "halls"

    hall_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    capacity = Column(Integer, nullable=False)
    type = Column(String, nullable=False)

    inventory_items = relationship("Inventory", back_populates="hall") 

class Subscription(Base):
    __tablename__ = "subscriptions"

    subscription_id = Column(Integer, primary_key=True, index=True)
    client_id = Column(Integer, ForeignKey("clients.client_id"), nullable=False)
    type_id = Column(Integer, ForeignKey("subscriptiontypes.type_id"), nullable=False)
    status = Column(String, nullable=False)
    start_date = Column(DateTime, server_default=func.now())
    end_date = Column(DateTime, nullable=True)

    type = relationship("SubscriptionType", backref="subscriptions")


class Training(Base):
    __tablename__ = "trainings"

    training_id = Column(Integer, primary_key=True, index=True)
    hall_id = Column(Integer, ForeignKey("halls.hall_id"), nullable=False)
    trainer_id = Column(Integer, ForeignKey("staff.staff_id"), nullable=False)
    date = Column(DateTime, nullable=False)
    duration = Column(Integer)
    type = Column(String)
    status = Column(String)

    hall = relationship("Hall", backref="trainings")
    trainer = relationship("Staff", backref="trainings")

class TrainingParticipant(Base):
    __tablename__ = "trainingparticipants"

    id = Column(Integer, primary_key=True, index=True)
    training_id = Column(Integer, ForeignKey("trainings.training_id"), nullable=False)
    client_id = Column(Integer, ForeignKey("clients.client_id"), nullable=False)

class Inventory(Base):
    __tablename__ = "inventory"

    inventory_id = Column(Integer, primary_key=True, index=True)
    hall_id = Column(Integer, ForeignKey("halls.hall_id"))
    name = Column(String, nullable=False)
    quantity = Column(Integer, default=1)
    condition = Column(String, default="хорошее")

    hall = relationship("Hall", back_populates="inventory_items")
    
    @property
    def hall_name(self):
        return self.hall.name if self.hall else None
    
class FinancialOperation(Base):
    __tablename__ = "financialoperations"

    operation_id = Column(Integer, primary_key=True, index=True)
    date = Column(DateTime, server_default=func.now())
    amount = Column(Integer, nullable=False)
    payment_method = Column(String, nullable=False)
    subscription_id = Column(Integer, ForeignKey("subscriptions.subscription_id"), nullable=False)

    subscription = relationship("Subscription", backref="financialoperations")
