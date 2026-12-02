# 🚀 SmartHire AI – Intelligent Recruitment Platform

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-REST_API-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

## 📌 Project Overview

SmartHire AI is a full-stack, AI-powered recruitment platform designed to bridge the gap between job seekers and recruiters.

The platform simplifies the hiring process through intelligent job recommendations, resume analysis, applicant tracking, live job discovery, and AI-assisted interview preparation.

Built using the MERN stack, SmartHire AI provides dedicated interfaces for candidates and recruiters, making recruitment more efficient, accessible, and organized.

## 🌐 Live Demo

**Website:** [SmartHire AI](https://smart-hire-ai-swart.vercel.app)

**Backend:** [Render Server](https://smarthire-ai-vm20.onrender.com)

## 🎯 Problem Statement

Traditional recruitment platforms often make it difficult for candidates to discover relevant opportunities and for recruiters to efficiently manage applications.

SmartHire AI addresses these challenges by combining recruitment management with intelligent resume analysis, personalized job recommendations, and interview preparation tools within a single platform.

## ✨ Key Features

### 👨‍🎓 Candidate Module

- Secure registration and login
- Personalized candidate dashboard
- Resume PDF upload and analysis
- ATS score and skill analysis
- AI-powered job recommendations
- Job browsing and application submission
- Application tracking
- AI-assisted mock interviews
- Notifications and application updates
- Live job opportunities through Adzuna API

### 🏢 Recruiter Module

- Secure recruiter registration and login
- Dedicated recruiter dashboard
- Job posting and management
- View candidate applications
- Applicant tracking
- Recruitment workflow management

### 🤖 AI-Powered Features

- Resume analysis
- Skill identification
- ATS compatibility assessment
- Intelligent job matching
- Mock interview evaluation

### 🔐 Authentication and Security

- JWT-based authentication
- Password hashing using bcrypt
- Role-based access control
- Protected routes
- Backend input validation

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Axios, REST APIs |
| Routing | React Router |
| File Upload | Multer |
| External Integration | Adzuna Jobs API |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git and GitHub |

## 🏗️ System Architecture

The application follows a client-server architecture with separate frontend and backend layers.

**React Frontend → REST API → Express Server → Controllers → Mongoose Models → MongoDB Atlas**

- The frontend handles user interactions and interface rendering.
- Axios manages communication between the frontend and backend.
- Express routes receive and process API requests.
- Controllers implement application business logic.
- Mongoose models manage database operations.
- External API integration provides additional live job opportunities.

## 🔄 Application Workflow

### Candidate Workflow

1. Register or log in as a candidate.
2. Upload a resume for analysis.
3. Explore available and recommended jobs.
4. Apply for suitable job opportunities.
5. Track submitted applications.
6. Practice interviews using AI-assisted tools.

### Recruiter Workflow

1. Register or log in as a recruiter.
2. Access the recruiter dashboard.
3. Create and publish job openings.
4. View applications submitted by candidates.
5. Manage the recruitment process.

## 📂 Project Structure

```text
SmartHire-AI/
│
├── backend/
│   ├── Backend application
│   ├── API routes and controllers
│   ├── Database models
│   └── Authentication and services
│
├── frontend/
│   ├── React application
│   ├── Components and pages
│   └── Application styling
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/suhanichug22/SmartHire-AI.git
cd SmartHire-AI
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Configure the required environment variables for MongoDB, JWT authentication, and external API integrations.

Use the start script defined in the backend `package.json`.

### 3. Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## 🔒 Environment Variables

The application uses environment variables to securely manage database connections, authentication secrets, and external API credentials.

Sensitive credentials and `.env` files should never be committed to GitHub.

## 🚀 Future Enhancements

- Advanced recruiter analytics
- Real-time candidate-recruiter messaging
- Automated interview scheduling
- Enhanced AI-based candidate ranking
- Advanced job search filters
- Personalized career development insights

## 📚 Learning Outcomes

Through the development of SmartHire AI, I gained practical experience in:

- Full-stack MERN development
- REST API design and integration
- Authentication and authorization
- Database schema design
- Role-based application architecture
- Third-party API integration
- AI-assisted application features
- Cloud deployment and debugging
- Git and GitHub version control

## 👩‍💻 Developer

**Suhani Chug**

Computer Science Engineering Student | Full-Stack Development Enthusiast

[GitHub Profile](https://github.com/suhanichug22) | [LeetCode Profile](https://leetcode.com/u/suhanichug22/)

---

⭐ If you find this project useful, consider giving it a star!

**SmartHire AI — Connecting Talent with Opportunity.**
