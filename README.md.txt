# SmartHire AI – Full Stack Job Portal

A full-stack job portal application built using **React, Python, Django REST Framework, and SQLite**. SmartHire connects job seekers with employers through a simple and user-friendly platform.

## 🚀 Project Overview

SmartHire AI is designed to simplify the recruitment process. Job seekers can create accounts, explore job opportunities, upload resumes, and track applications. Employers can post job openings and manage applications.

## ✨ Features

- User registration and login
- Separate Job Seeker and Employer accounts
- JWT-based authentication
- Browse and search job opportunities
- Apply for jobs with resume uploads
- Track application status
- Employer dashboard
- Post and manage job openings
- View applications received
- Update application status

## 🖥️ Screenshots

### 1. Login Page

![SmartHire Login Page](screenshots/login.png)

### 2. Registration Page

![SmartHire Registration Page](screenshots/register.png)

### 3. Application Dashboard

![SmartHire Dashboard](screenshots/dashboard.png)

### 4. Job Listings

![SmartHire Job Listings](screenshots/job-list.png)

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Django | Backend framework |
| Django REST Framework | REST APIs |
| React.js | Frontend |
| Vite | Frontend development |
| Axios | API integration |
| SQLite | Database |
| JWT | Authentication |
| HTML, CSS, JavaScript | User interface |

## 📂 Project Structure

```text
SmartHire/
├── backend/
│   ├── accounts/
│   ├── jobs/
│   └── config/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       └── pages/
│
├── screenshots/
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

### Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

`http://localhost:5173/`

## 👩‍💻 User Roles

**Job Seeker**
- Register and log in
- Search for jobs
- Upload resume and apply
- Track applications

**Employer**
- Register and log in
- Post job opportunities
- View applicants
- Update application status

## 🎯 Project Objective

The objective of SmartHire AI is to develop a user-friendly job portal that connects employers and job seekers while demonstrating full-stack web development, REST API integration, authentication, and database management.

## 👩‍💻 Developer

**Bindushree R.**

BE – Computer Science and Engineering | 2026 Graduate

