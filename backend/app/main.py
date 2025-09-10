from fastapi import FastAPI
from .auth import router as auth_router
from .resume import router as resume_router
from .db import load_user, save_user
from .utils import hash_password
import os

app = FastAPI(title="Resume Platform Demo")

app.include_router(auth_router)
app.include_router(resume_router)

DEMO_EMAIL = os.getenv("DEMO_EMAIL", "hire-me@anshumat.org")
DEMO_PWD = os.getenv("DEMO_PASSWORD", "HireMe@2025!")

@app.on_event("startup")
def startup_event():
    existing = load_user(DEMO_EMAIL)
    if not existing:
        user = {"email": DEMO_EMAIL.lower(), "password": hash_password(DEMO_PWD), "name": "Demo User"}
        save_user(user)
        print("Demo user created:", DEMO_EMAIL)
    else:
        print("Demo user exists:", DEMO_EMAIL)

    # Seed one resume for demo user with provided info
    from .db import save_resume
    demo_resume = {
        "id": "seed-aayushi-1",
        "title": "Aayushi Umredkar - Software / AI Student Resume",
        "personal": {
            "name": "Aayushi Umredkar",
            "email": "umredkaraayushi@gmail.com",
            "phone": "+91-9322871225"
        },
        "education": [
            {"degree": "B.Tech in Artificial Intelligence", "institution": "St.Vincent Pallotti College of Engineering and Technology, Nagpur", "year": "2023-present"},
            {"degree": "Diploma in Computer Engineering", "institution": "NIT Polytechnic, Nagpur", "year": "2020-2023"}
        ],
        "experience": [
            {"role": "Web Development Intern", "company": "ICEICO Technologies Pvt. Ltd.", "from": "2022", "to": "2022"}
        ],
        "skills": ["Python","C","HTML","CSS","JavaScript","PyTorch","TensorFlow","Scikit-learn"]
    }
    save_resume(DEMO_EMAIL, demo_resume["id"], demo_resume)
    print("Seeded demo resume for", DEMO_EMAIL)

@app.get("/")
def root():
    return {"msg": "Resume Platform API up"}
