# 📘 Employee Management System – Machine Test

## 📌 Project Overview

This project implements a **Dynamic Employee Management System** with authentication, dynamic form creation, employee CRUD operations, and search functionality using **Django REST Framework** and **Vanilla JavaScript**.

The system allows administrators to:
- Design dynamic forms
- Create and manage employees based on those forms
- Search employees using dynamic fields
- Secure all operations using JWT authentication

---

## 🛠️ Technology Stack

### Backend
- Python 3
- Django
- Django REST Framework
- SimpleJWT (JWT Authentication)
- PostgreSQL / SQLite
- JSONField for dynamic employee data

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript (Fetch API)

### Tools
- Postman (API testing)
- Git / GitHub

---

## 🔐 Authentication & User Management

Authentication is implemented using **JWT (JSON Web Tokens)**.

### Features
- User Registration
- User Login
- JWT Access & Refresh Tokens
- Change Password
- Profile View (logged-in user details)
- Logout (client-side token removal)

### Authentication APIs

| Action | Endpoint |
|------|---------|
| Register | POST `/api/auth/register/` |
| Login | POST `/api/auth/token/` |
| Refresh Token | POST `/api/auth/token/refresh/` |
| Profile | GET `/api/auth/profile/` |
| Change Password | POST `/api/auth/change-password/` |

---

## 🧩 Dynamic Form Builder

### Features
- Create forms dynamically
- Add fields with types:
  - Text
  - Number
  - Date
  - Password
- Mark fields as required
- Drag & Drop to reorder fields
- Save form definitions via REST API

### Form APIs

| Action | Endpoint |
|------|---------|
| Create / List Forms | GET / POST `/api/forms/` |

---

## 👤 Employee Management

### Features
- Create employees using selected dynamic form
- Update employee details
- Delete employees
- List employees in a dynamic table
- Search employees using dynamic field labels
- Sensitive fields (e.g. Password) are excluded from UI and search

### Employee APIs

| Action | Endpoint |
|------|---------|
| List / Create Employees | GET / POST `/api/employees/` |
| Retrieve / Update / Delete | GET / PUT / DELETE `/api/employees/{id}/` |
| Dynamic Search | GET `/api/employees/?field=<key>&value=<value>` |

---

## 🔍 Dynamic Search

Employee attributes are stored in a **JSONField**.  
Search is implemented by dynamically filtering JSON keys.

Example:
GET /api/employees/?field=Name&value=John


This enables schema-less employee records with flexible searching.

---

## 🖥️ Frontend Pages

| Page | Description |
|----|----|
| `login.html` | User login |
| `register.html` | User registration |
| `dashboard.html` | Form builder + Employee CRUD |
| `profile.html` | Logged-in user profile |
| `change-password.html` | Change user password |

All frontend interactions use **AJAX (Fetch API)** — no Django form submissions.

---

## 🧪 Postman Collection

A Postman collection is included to test:
- Authentication APIs
- Dynamic Form APIs
- Employee CRUD APIs
- Search functionality

**File:**  
`Employee_Management_System.postman_collection.json`

---
---

## 📑 API Documentation (Swagger)

The project includes **Swagger UI** for interactive API documentation and testing.

### Swagger URL
http://127.0.0.1:8000/api/docs/


### Schema URL
http://127.0.0.1:8000/api/schema/

## ▶️ How to Run the Project

### Backend Setup

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver

Backend runs at: http://127.0.0.1:8000/

Frontend Access

Open directly in browser: /static/frontend/login.html
🔐 Security Notes

All protected APIs require JWT access token

Password fields are excluded from listing and search

Change Password validates current password

Tokens are stored client-side (localStorage) for simplicity

🧠 Design Decisions

JSONField used for dynamic employee attributes

Single REST endpoint used for dynamic search via query parameters

Frontend kept framework-free for clarity

Refresh token support available via SimpleJWT

Auto refresh logic intentionally omitted (manual re-login acceptable for scope)