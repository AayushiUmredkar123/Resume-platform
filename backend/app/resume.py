from fastapi import APIRouter, HTTPException, Depends, Response
from pydantic import BaseModel
from uuid import uuid4
from .db import save_resume, get_resumes, get_resume, delete_resume
from .auth import get_current_user
from io import BytesIO
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

router = APIRouter()

class ResumeIn(BaseModel):
    title: str = "Untitled"
    personal: dict
    education: list = []
    experience: list = []
    skills: list = []

@router.post("/resume")
def create_resume(payload: ResumeIn, user: dict = Depends(get_current_user)):
    rid = str(uuid4())
    data = payload.dict()
    data.update({"id": rid})
    save_resume(user["email"], rid, data)
    return data

@router.get("/resume")
def list_resumes(user: dict = Depends(get_current_user)):
    return get_resumes(user["email"])

@router.get("/resume/{rid}")
def read_resume(rid: str, user: dict = Depends(get_current_user)):
    res = get_resume(user["email"], rid)
    if not res:
        raise HTTPException(status_code=404, detail="Resume not found")
    return res

@router.put("/resume/{rid}")
def update_resume(rid: str, payload: ResumeIn, user: dict = Depends(get_current_user)):
    existing = get_resume(user["email"], rid)
    if not existing:
        raise HTTPException(status_code=404, detail="Resume not found")
    data = payload.dict()
    data.update({"id": rid})
    save_resume(user["email"], rid, data)
    return data

@router.delete("/resume/{rid}")
def remove_resume(rid: str, user: dict = Depends(get_current_user)):
    deleted = delete_resume(user["email"], rid)
    if deleted == 0:
        raise HTTPException(status_code=404, detail="Resume not found")
    return {"ok": True}

@router.get("/resume/{rid}/pdf")
def resume_pdf(rid: str, user: dict = Depends(get_current_user)):
    res = get_resume(user["email"], rid)
    if not res:
        raise HTTPException(status_code=404, detail="Resume not found")
    buffer = BytesIO()
    c = canvas.Canvas(buffer, pagesize=letter)
    x = 50
    y = 750
    c.setFont("Helvetica-Bold", 16)
    name = res.get("personal", {}).get("name", "No Name")
    c.drawString(x, y, name)
    y -= 24
    c.setFont("Helvetica", 10)
    email = res.get("personal", {}).get("email", user["email"])
    phone = res.get("personal", {}).get("phone", "")
    c.drawString(x, y, f"Email: {email}   Phone: {phone}")
    y -= 20
    c.line(x, y, 550, y)
    y -= 20
    c.setFont("Helvetica-Bold", 12)
    c.drawString(x, y, "Education")
    y -= 16
    c.setFont("Helvetica", 10)
    for edu in res.get("education", []):
        c.drawString(x, y, f"- {edu.get('degree','')} ({edu.get('year','')}) — {edu.get('institution','')}")
        y -= 14
        if y < 60:
            c.showPage()
            y = 750
    y -= 8
    c.setFont("Helvetica-Bold", 12)
    c.drawString(x, y, "Experience")
    y -= 16
    c.setFont("Helvetica", 10)
    for exp in res.get("experience", []):
        c.drawString(x, y, f"- {exp.get('role','')} at {exp.get('company','')} ({exp.get('from','')}-{exp.get('to','')})")
        y -= 14
        if y < 60:
            c.showPage()
            y = 750
    y -= 8
    c.setFont("Helvetica-Bold", 12)
    c.drawString(x, y, "Skills")
    y -= 16
    c.setFont("Helvetica", 10)
    c.drawString(x, y, ", ".join(res.get("skills", [])))
    c.save()
    buffer.seek(0)
    return Response(content=buffer.read(), media_type="application/pdf")
