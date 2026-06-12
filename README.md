<div align="center">

<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
<img src="https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" />
<img src="https://img.shields.io/badge/Helmet-Security-success?style=for-the-badge" />
<img src="https://img.shields.io/badge/Rate%20Limiting-Enabled-red?style=for-the-badge" />

# 🔐 AuthFlow

### Production-Ready Authentication & User Management Service

Secure authentication service built with **Node.js, Express.js, MongoDB, and JWT** featuring access-refresh token rotation, HTTP-only cookie authentication, secure file uploads, Cloudinary integration, and production-grade security middleware.

**JWT Authentication • Refresh Token Rotation • Cloudinary Uploads • Secure Cookies • Helmet • Rate Limiting**

</div>

---

## 🚀 Overview

AuthFlow is a scalable authentication and user management backend designed for modern web applications.

The project implements industry-standard authentication practices including JWT-based authorization, refresh token rotation, password hashing with bcrypt, secure cookie management, media uploads with Cloudinary, and production-ready security hardening using Helmet, CORS, and Rate Limiting.

---

## 🏗 Architecture

```text
Client
   │
   ▼
Express Routes
   │
   ▼
Authentication Middleware
   │
   ▼
Controllers
   │
   ▼
MongoDB Database

        ▲
        │
   Cloudinary Storage
```

---

## ✨ Features

### 🔐 Authentication

* JWT Access Token Authentication
* Refresh Token Rotation
* Secure Login & Logout
* Password Change Functionality
* Session Management
* Protected Route Authorization

### 👤 User Management

* User Registration
* User Login
* User Logout
* Current User Retrieval
* Profile Updates
* Avatar Upload
* Cover Image Upload

### 📂 Media Management

* Avatar Upload Support
* Cover Image Upload Support
* Cloudinary Integration
* Multer File Processing
* Automatic Temporary File Cleanup

### 🛡 Security

* bcrypt Password Hashing
* HTTP-Only Cookies
* Helmet Security Headers
* Rate Limiting
* CORS Protection
* Secure Environment Variables
* Token Verification Middleware

---

## 🛡 Security Features

| Feature                 | Implementation              |
| ----------------------- | --------------------------- |
| Authentication          | JWT Access & Refresh Tokens |
| Password Security       | bcrypt Hashing              |
| Session Management      | Refresh Token Rotation      |
| Cookie Security         | HTTP-Only Cookies           |
| Brute Force Protection  | Rate Limiting               |
| Security Headers        | Helmet                      |
| Cross-Origin Protection | CORS                        |
| File Upload Security    | Multer + Cloudinary         |
| Error Handling          | Centralized API Responses   |
| Environment Security    | dotenv Configuration        |

---

## 🛠 Tech Stack

| Layer             | Technology                                      |
| ----------------- | ----------------------------------------------- |
| Runtime           | Node.js                                         |
| Framework         | Express.js                                      |
| Database          | MongoDB + Mongoose                              |
| Authentication    | JWT (jsonwebtoken)                              |
| Password Security | bcrypt                                          |
| File Upload       | Multer                                          |
| Cloud Storage     | Cloudinary                                      |
| Security          | Helmet, CORS, Cookie Parser, Express Rate Limit |
| Development Tools | Nodemon, dotenv                                 |

---

## 🚀 Getting Started

### Prerequisites

* Node.js v18+
* MongoDB Instance (Local or Atlas)
* Cloudinary Account

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/authflow.git

cd authflow
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CORS_ORIGIN=http://localhost:3000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_secret_key
```

### 4. Start Server

```bash
# Development
npm run dev

# Production
npm start
```

Server starts at:

```bash
http://localhost:8000
```

---

## 📁 Project Structure

```text
src/
│
├── controllers/
│   └── user.controller.js
│
├── models/
│   └── user.model.js
│
├── routes/
│   └── user.routes.js
│
├── middleware/
│   ├── auth.middleware.js
│   └── multer.middleware.js
│
├── utils/
│   ├── ApiError.js
│   ├── ApiResponse.js
│   ├── asyncHandler.js
│   └── cloudinary.js
│
├── db/
│   └── index.js
│
├── app.js
└── server.js
```

---

## 📡 API Reference

### Base URL

```http
/api/v1
```

### 🔓 Public Routes

| Method | Endpoint             | Description               |
| ------ | -------------------- | ------------------------- |
| POST   | /users/register      | Register New User         |
| POST   | /users/login         | Login User                |
| POST   | /users/refresh-token | Generate New Access Token |

### 🔒 Protected Routes

| Method | Endpoint               | Description            |
| ------ | ---------------------- | ---------------------- |
| POST   | /users/logout          | Logout User            |
| POST   | /users/change-password | Change Password        |
| GET    | /users/current-user    | Get Current User       |
| PATCH  | /users/update-account  | Update Account Details |
| PATCH  | /users/avatar          | Update Avatar          |
| PATCH  | /users/cover-image     | Update Cover Image     |

---

## 🔑 Authentication Flow

```text
Register User
      │
      ▼
Password Hashing (bcrypt)
      │
      ▼
MongoDB

Login
      │
      ▼
Generate JWT Tokens
      │
      ├── Access Token (1 Day)
      └── Refresh Token (10 Days)

      ▼
Stored as HTTP-Only Cookies

Protected Request
      │
      ▼
JWT Verification Middleware

Access Token Expired
      │
      ▼
Refresh Token Endpoint

      ▼
New Access Token Generated

Logout
      │
      ▼
Refresh Token Invalidated
Cookies Cleared
```

---

## ⚠️ Error Response Format

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Descriptive error message",
  "errors": []
}
```

---

## 🧪 Available Scripts

```bash
npm run dev     # Start development server
npm start       # Start production server
```

---

## 📚 Learning Outcomes

This project demonstrates practical experience with:

* JWT Authentication & Authorization
* Refresh Token Rotation Strategy
* Express Middleware Architecture
* MongoDB & Mongoose ODM
* Secure File Upload Handling
* Cloudinary Storage Integration
* REST API Design
* Error Handling Patterns
* Backend Security Best Practices
* Production-Ready Node.js Development

---

## 🚀 Future Improvements

* Redis Token Blacklisting
* Docker Support
* CI/CD Pipeline
* Swagger API Documentation
* Unit & Integration Testing
* Role-Based Access Control (RBAC)
* Winston Logging
* Email Verification & Password Reset

---

## 📄 License

Distributed under the MIT License.

---

<div align="center">

### 👨‍💻 Utkarsh Ranjan

Backend Developer | Node.js | Express.js | MongoDB

⭐ If you found this project useful, consider giving it a star.

Built with ❤️ using Node.js & Express.js

</div>
