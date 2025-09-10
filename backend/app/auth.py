from fastapi import APIRouter, HTTPException, Depends, Header
from pydantic import BaseModel, EmailStr
from .db import save_user, load_user
from .utils import hash_password, verify_password, create_access_token, decode_token

router = APIRouter()

class SignupIn(BaseModel):
    email: EmailStr
    password: str
    name: str = ""

class LoginIn(BaseModel):
    email: EmailStr
    password: str

@router.post("/auth/signup")
def signup(payload: SignupIn):
    existing = load_user(payload.email)
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")
    user = {
        "email": payload.email.lower(),
        "password": hash_password(payload.password),
        "name": payload.name,
    }
    save_user(user)
    token = create_access_token(user["email"])
    return {"access_token": token, "user": {"email": user["email"], "name": user["name"]}}

@router.post("/auth/login")
def login(payload: LoginIn):
    user = load_user(payload.email)
    if not user or not verify_password(payload.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(user["email"])
    return {"access_token": token, "user": {"email": user["email"], "name": user.get("name","")}}

def get_current_user(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing Authorization header")
    scheme, _, token = authorization.partition(" ")
    data = decode_token(token)
    if not data:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = load_user(data["sub"])
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

@router.get("/auth/me")
def me(user: dict = Depends(get_current_user)):
    return {"email": user["email"], "name": user.get("name","")}
