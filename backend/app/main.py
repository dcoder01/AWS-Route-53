from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import hosted_zone
from .database import Base, engine
from app.routes import dns_record

import app.models

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AWS Route53 Clone API")



app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(hosted_zone.router)
app.include_router(dns_record.router)

@app.get("/")
def home():
    return {
        "message": "AWS Route53 Clone Backend"
    }