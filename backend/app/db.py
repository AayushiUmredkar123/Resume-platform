import os, json
from dotenv import load_dotenv
load_dotenv()
import redis
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")
r = redis.from_url(REDIS_URL, decode_responses=True)

def get_user_key(email: str):
    return f"user:{email.lower()}"

def save_user(user: dict):
    key = get_user_key(user["email"])
    r.set(key, json.dumps(user))
    return user

def load_user(email: str):
    key = get_user_key(email)
    raw = r.get(key)
    if not raw:
        return None
    return json.loads(raw)

def save_resume(user_email: str, resume_id: str, resume: dict):
    key = f"resumes:{user_email.lower()}"
    r.hset(key, resume_id, json.dumps(resume))
    return resume

def get_resumes(user_email: str):
    key = f"resumes:{user_email.lower()}"
    raw = r.hgetall(key)
    return {k: json.loads(v) for k,v in raw.items()}

def get_resume(user_email: str, resume_id: str):
    key = f"resumes:{user_email.lower()}"
    raw = r.hget(key, resume_id)
    if not raw:
        return None
    return json.loads(raw)

def delete_resume(user_email: str, resume_id: str):
    key = f"resumes:{user_email.lower()}"
    return r.hdel(key, resume_id)
