# 🎓 Smart Placement Portal

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat-square&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=flat-square&logo=JSON%20web%20tokens)

A full-stack **MERN** web application built to centralize campus placement workflows. It replaces fragmented spreadsheets and messaging groups with a unified platform where students can track job applications, manage resumes, and practice quizzes, while administrators oversee company drives and student data.

🔗 **Live Demo:** ``  
⚙️ **Backend API:` `

---
## 📌 Problem Statement

Campus placement processes are often disorganized—students track applications across personal spreadsheets, switch between multiple sites for aptitude practice, and rely on scattered chat groups for updates, while placement cells struggle to manage drives and student records centrally. **Smart Placement Portal** brings tracking, preparation, resume management, and administration into one secure, role-based web application.


---

## ✨ Key Features

### 🔐 Authentication & Security
* **Stateless JWT Authentication:** Secure login and registration using JSON Web Tokens stored client-side.
* **Password Encryption:** Passwords hashed with `bcryptjs` before database storage.
* **Role-Based Access Control (RBAC):** Custom backend middleware separates **Student** and **Admin** access (with an optional Staff Access Code during registration).

### 👩‍🎓 Student Dashboard
* **Application Tracker:** Log applications with company name and role, search entries, and filter by application status.
* **Resume Management:** Upload PDF resumes and view them directly from the dashboard.
* **Practice Quizzes & Prep:** Access database-backed practice quizzes and mock interview preparation modules.
* **Visual Analytics:** Track placement progress with reusable analytics components.

### 🛠️ Admin Dashboard
* **Drive Management:** Create, update, and manage campus recruitment drives and company listings.
* **Student Oversight:** Role-protected access to monitor student placement records.

---

## 🧰 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Vite), React Router, Axios |
| **Backend** | Node.js, Express.js (RESTful API, MVC Architecture) |
| **Database** | MongoDB Atlas, Mongoose |
| **Security & Auth** | JSON Web Tokens (JWT), bcryptjs, Custom RBAC Middleware, CORS |
| **File Handling** | Multer, Express Static Serving |
| **Deployment** | Vercel (Frontend), Render (Backend), MongoDB Atlas (Database) |

---

## 🏗️ Architecture & Project Structure

The application follows a **3-tier Client–Server architecture** with an **MVC** backend and a dedicated Axios service layer on the frontend:

```text
React Frontend (Vercel)  ──[Axios + JWT]──▶  Node/Express API (Render)  ──[Mongoose]──▶  MongoDB Atlas
```

```text
smart-placement-portal/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB Atlas connection
│   ├── controllers/
│   │   ├── authController.js     # Register, login, JWT generation
│   │   ├── companyController.js  # Company drive CRUD logic
│   │   ├── quizController.js     # Quiz retrieval logic
│   │   └── userController.js     # Application tracker & resume logic
│   ├── middlewares/
│   │   ├── authMiddleware.js     # JWT verification & RBAC guard
│   │   └── uploadMiddleware.js   # Multer PDF upload handler
│   ├── models/
│   │   ├── User.js               # User, role, tracker & resume schema
│   │   ├── company.js            # Company drive schema
│   │   └── Question.js           # Practice quiz question schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── companyRoutes.js
│   │   ├── quizRoutes.js
│   │   └── userRoutes.js
│   ├── questionsData.json        # Seed dataset for practice quizzes
│   ├── seeder.js                 # Database seeding script
│   └── server.js                 # Express app entry point
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── components/
        │   └── Analytics.jsx     # Reusable visual analytics
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── AdminDashboard.jsx
        │   └── Quiz.jsx
        ├── services/
        │   ├── authService.js    # Auth API calls & session handling
        │   ├── companyService.js # Company drive API calls
        │   ├── quizService.js    # Quiz API calls
        │   └── userService.js    # Tracker & resume API calls
        ├── App.jsx               # Client-side routing
        └── main.jsx              # React entry point
```

---

## 🔌 API Endpoints

| Route Group | Base Path | Description |
| :--- | :--- | :--- |
| **Auth** | `/api/auth` | User registration (`/register`) and login (`/login`) |
| **Users** | `/api/users` | Application tracker operations and PDF resume uploads *(Protected)* |
| **Companies** | `/api/companies` | Fetch and manage campus placement drives *(Protected / Admin)* |
| **Quiz** | `/api/quiz` | Retrieve seeded practice quiz questions *(Protected)* |
| **Static Files** | `/uploads` | Serves uploaded PDF resumes |

---

## 🚀 Getting Started (Local Setup)

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+ recommended)
* A [MongoDB Atlas](https://www.mongodb.com/atlas) account (or local MongoDB instance)

### 1. Clone the Repository
```bash
git clone [https://github.com/Shravani-77287/smart-placement-portal.git](https://github.com/Shravani-77287/smart-placement-portal.git)
cd smart-placement-portal
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
STAFF_ACCESS_CODE=your_optional_admin_code
```

Seed the practice quiz questions into your database:
```bash
node seeder.js
```

Start the backend server:
```bash
npm start
```

### 3. Frontend Setup

Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

The frontend will run locally via Vite (typically at `http://localhost:5173`).

---

## 🧩 Production Challenges Solved

* **Cross-OS Case Sensitivity:** Resolved Render deployment crashes caused by Windows (case-insensitive) vs. Linux (case-sensitive) module imports (`company.js`).
* **Environment-Aware Configuration:** Prevented `dotenv` production crashes on Render by conditionally loading `dotenv` only when `process.env.NODE_ENV !== 'production'`.
* **API Route Alignment:** Debugged post-deployment `404` registration failures using browser DevTools Network logs and aligned frontend Axios service paths (`/api/auth`).
* **Cloud Database Seeding:** Populated empty production MongoDB Atlas collections using a standalone `seeder.js` script.

---

## 🗺️ Future Enhancements

* **Cloud File Storage (Cloudinary):** Migrate PDF resume uploads from Render's ephemeral disk storage to Cloudinary for permanent hosting.
* **HttpOnly Cookies:** Transition JWT storage from `localStorage` to `HttpOnly` cookies for enhanced XSS protection.
* **Email Notifications:** Automated alerts for upcoming company drives and application status updates.

---

## 👩‍💻 Author

**Vishwanadhula Shravani**  
* GitHub: [@Shravani-77287](https://github.com/Shravani-77287/)
* LinkedIn: [shravanivishwanadhula](https://www.linkedin.com/in/shravanivishwanadhula)
* Portfolio : [Shravani Vishwanadhula's Portfolio](https://cyber-pastel-career-canvas.lovable.app/)
