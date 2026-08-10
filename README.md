# Budget Saathi 💰

Budget Saathi is a full-stack personal finance management web application designed to help users track their expenses, monitor their monthly budget, and understand their spending habits through a simple and intuitive dashboard.

## 🚀 Live Demo

🌐 **Live Website:**  
https://budget-saathi-1.onrender.com

💻 **GitHub Repository:**  
https://github.com/7Rohan3/budget-saathi

> Note: The application is deployed on Render's free tier. The service may take some time to respond after a period of inactivity.

---

## ✨ Features

- 🔐 User registration and login
- 🔑 JWT-based authentication
- 🔒 Secure password hashing using bcrypt
- 💸 Add and manage expenses
- 📊 Expense dashboard
- 📈 Monthly spending summary
- 🧮 Total spending calculation
- 📉 Average expense calculation
- 💰 Monthly budget tracking
- 📊 Budget usage indicator
- 🗄️ PostgreSQL database
- 🌐 REST API backend
- 📱 Responsive web interface

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Passlib
- bcrypt

### Database

- PostgreSQL

### Deployment

- Render
- GitHub

---

## 🏗️ Application Architecture

```text
                    ┌─────────────────────┐
                    │     React + Vite    │
                    │      Frontend       │
                    └──────────┬──────────┘
                               │
                               │ REST API
                               ▼
                    ┌─────────────────────┐
                    │       FastAPI       │
                    │       Backend       │
                    └──────────┬──────────┘
                               │
                               │ SQLAlchemy
                               ▼
                    ┌─────────────────────┐
                    │     PostgreSQL      │
                    │       Database      │
                    └─────────────────────┘


budget-saathi/
│
├── backend/
│   │
│   ├── app/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── models.py
│   │   └── schemas.py
│   │
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── ...
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── ...
│
├── .gitignore
└── README.md
