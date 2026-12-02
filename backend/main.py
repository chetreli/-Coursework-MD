from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import models
from .database import engine
from .routers import (
    admin,
    admin_clients,
    auth,
    clients,
    financial,
    halls,
    inventory,
    staff,
    subscriptions,
    training,
)

app = FastAPI(title="FitCore API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(clients.router)
app.include_router(auth.router)
app.include_router(subscriptions.router)
app.include_router(staff.router)
app.include_router(halls.router)
app.include_router(admin.router)
app.include_router(training.router)
app.include_router(admin_clients.router)
app.include_router(inventory.router)
app.include_router(financial.router)

