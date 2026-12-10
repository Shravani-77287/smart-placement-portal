# 🎓 Smart Placement Portal

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat-square&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=flat-square&logo=JSON%20web%20tokens)

A full-stack **MERN** web application built to centralize campus placement workflows. It replaces fragmented spreadsheets and messaging groups with a unified platform where students can track job applications, manage resumes, and practice quizzes, while administrators oversee company drives and student data.

🔗 **Live Demo:** ``  
⚙️ **Backend API:** ``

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
