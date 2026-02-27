# HealthGuard NE - Smart Community Health Monitoring System

> **Smart Community Health Monitoring System for Waterborne Disease in Rural Northeast India**

A full-stack web application that monitors, predicts, and visualizes waterborne diseases in rural communities using React.js, Flask, MySQL, Chart.js, and a Decision Tree ML model.

---

## 🚀 Quick Start

### Frontend (React + Tailwind CSS)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

**Demo Credentials:**
| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| Health Worker | `worker1` | `worker123` |

> ✅ **Frontend runs independently with mock data!** No backend needed for demo.

---

### Backend (Flask + MySQL)

**Prerequisites:** Python 3.9+, MySQL 8.0+

```bash
# 1. Create MySQL database
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed_data.sql

# 2. Install Python dependencies
cd backend
pip install -r requirements.txt

# 3. Set environment variables (optional)
set MYSQL_USER=root
set MYSQL_PASSWORD=yourpassword
set MYSQL_HOST=localhost
set MYSQL_DB=health_monitoring

# 4. Run the server
python app.py
```

API will be available at **http://localhost:5000**

---

## 📁 Project Structure

```
Health/
├── frontend/                   # React.js Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx          # Main layout with alert banner
│   │   │   ├── Sidebar.jsx         # Navigation sidebar
│   │   │   ├── SplashCursor.jsx    # WebGL fluid cursor effect
│   │   │   ├── LightPillar/        # Three.js light pillar shader
│   │   │   └── MagicBento/         # Animated bento grid cards
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx       # Auth with SplashCursor bg
│   │   │   ├── DashboardPage.jsx   # Charts & stats
│   │   │   ├── PatientEntryPage.jsx # Data entry + prediction
│   │   │   ├── PatientListPage.jsx  # Records table + CSV
│   │   │   ├── WaterQualityPage.jsx # Water monitoring
│   │   │   └── ReportsPage.jsx      # PDF reports
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # JWT auth context
│   │   └── data/
│   │       └── mockData.js         # Demo data + prediction engine
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                    # Flask REST API
│   ├── app.py                  # Application factory
│   ├── config.py               # Configuration
│   ├── models.py               # SQLAlchemy models
│   ├── ml_model.py             # Decision Tree ML model
│   ├── routes/
│   │   ├── auth.py             # /api/auth/*
│   │   ├── patients.py         # /api/patients/*
│   │   ├── dashboard.py        # /api/dashboard/*
│   │   ├── water_quality.py    # /api/water-quality/*
│   │   └── prediction.py       # /api/prediction/*
│   └── requirements.txt
│
└── database/                   # MySQL Schema
    ├── schema.sql              # Table definitions
    └── seed_data.sql           # Sample data (35+ patients)
```

---

## 🔑 Features

### Authentication
- JWT-based login for Admin & Health Workers
- Role-based access control

### Patient Module
- Data entry with auto date & district fill
- Symptom checkboxes for 7 symptoms
- **Rule-based disease prediction** (Cholera, Typhoid, Dysentery, Hepatitis A)

### Dashboard
- Total cases, alerts, villages monitored stats (MagicBento cards)
- Disease distribution pie chart (Chart.js)
- Monthly trend line chart
- Village-wise bar chart with risk colors
- Village risk indicator (Green/Yellow/Red)
- Active alert notifications

### Water Quality Monitoring
- pH, turbidity, temperature recording
- Automatic unsafe detection with alerts
- pH level visualization per village

### Reports
- PDF generation with jsPDF
- Monthly disease summary
- Village risk ranking table

### ML Model
- **Decision Tree classifier** for outbreak risk prediction
- Features: case count, month, pH, turbidity, water source, disease
- Auto-trained on startup with real or synthetic data
- `/api/prediction/outbreak-risk` endpoint

### Premium UI Components
- **SplashCursor** - WebGL fluid simulation cursor effect
- **LightPillar** - Three.js volumetric light shader
- **MagicBento** - Animated stat cards with spotlight glow

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | JWT login |
| POST | `/api/auth/register` | Register user |
| GET | `/api/auth/me` | Current user |
| GET | `/api/patients` | List patients (search/filter) |
| POST | `/api/patients` | Create + predict disease |
| GET | `/api/patients/export/csv` | Export CSV |
| GET | `/api/dashboard/stats` | Dashboard data |
| GET | `/api/dashboard/trends` | Monthly trends |
| GET | `/api/dashboard/alerts` | Active alerts |
| GET | `/api/water-quality` | Water readings |
| POST | `/api/water-quality` | New reading + safety check |
| POST | `/api/prediction/disease` | Predict disease |
| POST | `/api/prediction/outbreak-risk` | ML outbreak risk |
| POST | `/api/prediction/train` | Retrain ML model |

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS 3, Vite 5 |
| Charts | Chart.js 4, react-chartjs-2 |
| Effects | Three.js, GSAP, WebGL |
| Icons | Lucide React |
| PDF | jsPDF, jspdf-autotable |
| Backend | Python Flask 3.0, Flask-JWT-Extended |
| Database | MySQL 8.0, SQLAlchemy |
| ML | scikit-learn Decision Tree |

---

**© 2026 HealthGuard NE — Rural Northeast India Health Initiative**
