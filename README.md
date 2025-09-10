# Resume Platform - Full Stack Project

## 📌 Project Overview
This project is built as part of the **Full Stack Developer Internship – Demo Assignment**.  
It implements a **Resume Platform** where users can log in, create multiple resumes, manage them from a dashboard, and download resumes as PDF.

---

## 🚀 Features

### ✅ MVP (Must-Have)
- Secure **Login/Signup** (email + password)
- Resume Builder Form (Personal details, Education, Experience, Skills)
- Save **multiple resume versions**
- **Dashboard** to view, edit, and delete resumes
- Download resume as **basic PDF**

### ⭐ Optional (Good-to-Have)
- Responsive UI with **React + TailwindCSS**
- Clean folder structure and reusable components
- Ready-to-extend backend with FastAPI and Redis



## 📸 Screenshots

Here are some UI previews of the application:

![Login + Resume + Dashboard Preview](./screenshots/ui-preview.png)

---

## 🛠 Tech Stack & Justification

- **Frontend**: React + TailwindCSS  
  → Fast development, responsive UI, modern component-based architecture

- **Backend**: FastAPI (Python)  
  → High performance, easy to implement APIs, async support

- **Database**: Redis  
  → Lightweight, fast, and simple for storing user + resume data

- **Other Tools**:  
  - JWT Authentication  
  - PDF generation using Python libraries  
  - Docker-ready structure (optional)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```
git clone https://github.com/your-username/resume-platform.git
cd resume-platform
```

### 2️⃣ Backend Setup
```
cd backend
python -m venv venv
source venv/bin/activate   # (Linux/Mac)
venv\Scripts\activate    # (Windows)

pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at: **http://localhost:8000**

### 3️⃣ Frontend Setup
```
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔑 Demo Login (Mandatory)
Use the following credentials to test the app (pre-seeded):

- **Email**: `hire-me@anshumat.org`  
- **Password**: `HireMe@2025!`  

---

## 📡 API Endpoints

### Authentication
- `POST /auth/signup` → Register new user
- `POST /auth/login` → Login & return JWT token
- `GET /auth/me` → Get current user profile

### Resume
- `POST /resume` → Create new resume version
- `GET /resume` → List all resumes
- `PUT /resume/{id}` → Update resume
- `DELETE /resume/{id}` → Delete resume

---

## 📊 Evaluation Checklist

- ✅ MVP features implemented  
- ✅ Required API endpoints functional  
- ✅ Clean code structure  
- ✅ Responsive UI/UX  
- ✅ Demo login available  
- ✅ README with setup instructions and stack justification  

---

## 👨‍💻 Author
Submitted as part of **Full Stack Developer Internship – Demo Assignment**
