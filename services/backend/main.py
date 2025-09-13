# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from routers import users, documents, notifications

app = FastAPI(title="Docu-Rex")

# --- Database ---
Base.metadata.create_all(bind=engine)

# --- CORS (allow your React frontend to call FastAPI) ---
# Replace "*" with ["http://localhost:5173"] if you want to be strict
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Routers ---
app.include_router(users.router)
app.include_router(documents.router)
app.include_router(notifications.router)

# --- Optional: a root endpoint so you don’t get 404 on "/" ---
@app.get("/")
def root():
    return {"message": "Welcome to Docu-Rex API"}
