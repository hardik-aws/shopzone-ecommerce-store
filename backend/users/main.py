from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import mysql.connector
import os
from typing import Optional
from pydantic import BaseModel
import uuid
import hashlib

app = FastAPI(title="Users Service", version="1.0.0")
security = HTTPBearer()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "mysql"),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", "rootpassword"),
        database="users_db"
    )

class UserRegister(BaseModel):
    name: str
    email: str
    password: str
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str

class User(BaseModel):
    id: str
    name: str
    email: str
    phone: Optional[str]
    avatar: Optional[str]

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    # Simple token verification - in production use JWT
    return credentials.credentials

@app.post("/auth/register")
def register(user: UserRegister):
    db = get_db()
    cursor = db.cursor()
    
    # Check if user exists
    cursor.execute("SELECT id FROM users WHERE email = %s", (user.email,))
    if cursor.fetchone():
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = str(uuid.uuid4())
    hashed_password = hash_password(user.password)
    
    cursor.execute(
        "INSERT INTO users (id, name, email, phone, avatar) VALUES (%s, %s, %s, %s, %s)",
        (user_id, user.name, user.email, user.phone, "/placeholder.svg")
    )
    
    db.commit()
    cursor.close()
    db.close()
    
    return {"message": "User registered successfully", "user_id": user_id}

@app.post("/auth/login")
def login(user: UserLogin):
    db = get_db()
    cursor = db.cursor(dictionary=True)
    
    cursor.execute("SELECT * FROM users WHERE email = %s", (user.email,))
    db_user = cursor.fetchone()
    cursor.close()
    db.close()
    
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # In production, verify hashed password
    token = f"token_{db_user['id']}"
    
    return {"access_token": token, "token_type": "bearer", "user": db_user}

@app.get("/users/me", response_model=User)
def get_current_user(token: str = Depends(verify_token)):
    user_id = token.replace("token_", "")
    
    db = get_db()
    cursor = db.cursor(dictionary=True)
    
    cursor.execute("SELECT * FROM users WHERE id = %s", (user_id,))
    user = cursor.fetchone()
    cursor.close()
    db.close()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return user

@app.put("/users/me")
def update_user(user_data: dict, token: str = Depends(verify_token)):
    user_id = token.replace("token_", "")
    
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute(
        "UPDATE users SET name = %s, phone = %s WHERE id = %s",
        (user_data.get("name"), user_data.get("phone"), user_id)
    )
    
    db.commit()
    cursor.close()
    db.close()
    
    return {"message": "User updated successfully"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8004)