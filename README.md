# 🚀 LearnSphere | Learning Management System

![LearnSphere](https://img.shields.io/badge/LEARNSPHERE-Learn%20Without%20Limits-6366F1?style=for-the-badge&logo=bookstack&logoColor=white)

### 🎓 Learn. Connect. Grow.

**A modern, secure and scalable Learning Management System built with Spring Boot and React.**

![Java](https://img.shields.io/badge/Java-25-orange?style=flat-square&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.6-6DB33F?style=flat-square&logo=springboot)
![Spring Security](https://img.shields.io/badge/Spring%20Security-7.0-6DB33F?style=flat-square&logo=springsecurity)
![React](https://img.shields.io/badge/React-JS-61DAFB?style=flat-square&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?style=flat-square&logo=mysql)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?style=flat-square&logo=jsonwebtokens)
![Status](https://img.shields.io/badge/Development-Active-success?style=flat-square)

---

## 📖 About LearnSphere

**LearnSphere** is a full-stack Learning Management System (LMS) designed to create a connected learning environment for students, instructors, and administrators.

The platform combines secure authentication, role-based authorization, course management, and student enrollment into a unified application.

Built using Java, Spring Boot, Spring Security, React, and MySQL, LearnSphere focuses on clean architecture, secure API development, and scalable application design.

🎯 **Our Mission:** Make digital learning accessible, organized, interactive, and intelligent.

## ✨ Platform Features

### 🔐 Authentication & Security
- JWT-based authentication
- Secure user registration and login
- Access and refresh token management
- Secure logout and token revocation
- Stateless session management
- Role-Based Access Control (RBAC)
- Password hashing and protection

### 🎓 Student Experience
- Student registration and authentication
- Browse available courses
- Enroll in courses
- View personal enrollments
- Secure access to student-specific resources

### 📚 Course Management
- Course listing and discovery
- Course creation authorization
- Course-related REST APIs
- Course ownership and access control
- Enrollment integration

### 👨‍🏫 Instructor & Administration
- Role-based permissions
- Instructor course management
- Instructor approval workflow *(planned)*
- Instructor dashboard *(planned)*
- Administrative management *(planned)*

## 🧰 Technology Stack

| Backend | Frontend | Database & Tools |
|:---:|:---:|:---:|
| Java 25 | React.js | MySQL 8.4 |
| Spring Boot 4 | JavaScript | Maven |
| Spring Security 7 | React Router | Git & GitHub |
| Spring Data JPA | Axios | Postman |
| Hibernate 7 | HTML5 / CSS3 | IntelliJ IDEA |
| JWT Authentication | Responsive UI | REST APIs |

## 🏛️ System Architecture

```mermaid
flowchart TD
    A["👥 Students / Instructors / Admin"]
    B["React Frontend"]
    C["Axios API Client"]
    D["Spring Boot REST APIs"]
    E["Spring Security + JWT"]
    F["Controller Layer"]
    G["Service Layer"]
    H["Spring Data JPA"]
    I[("MySQL Database")]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
```

**Request Lifecycle:** React UI → Axios → REST API → JWT Authentication → Controller → Service → Repository → MySQL.

## 🔒 Authentication & Authorization

LearnSphere implements a stateless security architecture using Spring Security and JSON Web Tokens.

| Component | Implementation |
|:---|:---|
| Authentication | Username and password |
| Access Token | JWT |
| Refresh Token | Secure random token with hashed database storage |
| Token Expiration | Expiry-based validation |
| Logout | Refresh token revocation |
| Authorization | Role-based endpoint access |
| Password Security | Password hashing |

### 👥 User Roles

| Role | Responsibilities |
|:---|:---|
| `ROLE_STUDENT` | Browse courses, enroll and view personal enrollments |
| `ROLE_INSTRUCTOR` | Authorized course management |
| `ROLE_ADMIN` | Administrative access and management |

## 📁 Project Structure

```text
LearnSphere/
│
├── src/main/java/com/learnsphere/
│   ├── controller/
│   ├── entity/
│   ├── repository/
│   ├── service/
│   └── config/
│
├── src/main/resources/
│   └── application.properties
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.js
│
├── pom.xml
└── README.md
```

## ⚡ Getting Started

### Prerequisites

- Java 25
- Maven
- Node.js and npm
- MySQL 8+

### 1. Clone the Repository

```bash
git clone https://github.com/nimeshjumde26/Learnsphere-lms.git
cd Learnsphere-lms
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE studentdb;
```

Configure the following environment variables:

- `DB_USERNAME` – Your MySQL username
- `DB_PASSWORD` – Your MySQL password
- `JWT_SECRET` – Your secure JWT secret

### 3. Run Backend

```bash
mvn spring-boot:run
```

**Backend URL:** http://localhost:8080

### 4. Run Frontend

```bash
cd frontend
npm install
npm start
```

**Frontend URL:** http://localhost:3000

## 🛣️ Development Progress

| Module | Status |
|:---|:---:|
| Backend project setup | ✅ Completed |
| User registration and login | ✅ Completed |
| JWT access token | ✅ Completed |
| Refresh token implementation | ✅ Completed |
| Secure logout | ✅ Completed |
| Role-Based Access Control | ✅ Implemented |
| Enrollment APIs | ✅ Implemented |
| Initial React frontend | ✅ Implemented |
| Instructor management | 🔄 In Progress |
| Complete course management | 📅 Upcoming |
| Course modules and lessons | 📅 Upcoming |
| AI-powered learning | 🚀 Planned |
| Assessments and progress tracking | 🚀 Planned |

## 🔮 Future Enhancements

- 👨‍🏫 Instructor onboarding, verification and dashboard.
- 📚 Advanced course creation, editing and publishing.
- 🎬 Course modules, lessons and learning materials.
- 📊 Student learning progress and analytics.
- 📝 Quizzes, assessments and certificates.
- 🤖 AI-powered learning assistant.
- 🧠 Personalized learning recommendations.
- 💳 Payment and subscription integration.

## 🎯 Project Vision

LearnSphere aims to evolve into a comprehensive digital learning ecosystem connecting students and instructors through technology, interactive learning experiences, and AI-powered educational tools.

The goal is to build a platform that makes learning smarter, teaching easier, and education more accessible.

## 👨‍💻 Developer

**Nimesh Jumde**

Java Backend Engineer | Spring Boot | REST APIs | Microservices | React

[![GitHub](https://img.shields.io/badge/GitHub-nimeshjumde26-181717?style=for-the-badge&logo=github)](https://github.com/nimeshjumde26)

---

### 🌍 Learn. Connect. Grow.

**LearnSphere — Building the Future of Digital Learning.**

⭐ If you find this project interesting, consider giving the repository a star!

