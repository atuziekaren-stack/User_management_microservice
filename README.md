# User Management Microservice

A production-grade, scalable RESTful API for **User Authentication**, **Account Recovery**, and **Profile Management**, built with **Node.js**, **Express.js**, **TypeScript**, **Prisma ORM**, and **PostgreSQL**.

---

## 📖 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Dependencies](#-project-dependencies)
- [Prerequisites](#-prerequisites)
- [Environment Variables](#-environment-variables)
- [Installation & Setup](#-installation--setup)
- [Available Scripts](#-available-scripts)
- [API Documentation](#-api-documentation)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Security Features](#-security-features)
- [License](#-license)

---

## 🚀 Features

- 🔐 **JWT Authentication** — Short-lived access and refresh tokens
- 🔑 **Account Recovery & Password Management** — Forgot password, token reset, and change password
- 🎲 **Cryptographic Security** — Node.js `crypto` for secure reset token generation
- 🔒 **Secure Password Hashing** — Using `bcryptjs`
- 👤 **User Registration & Login**
- 📄 **User Profile Management**
- 👥 **User Enumeration** — Retrieve all users through protected routes
- ✏️ **Update User Profile**
- ❌ **Delete User Account**
- ✅ **Strict Request Validation** — Using Joi
- 📐 **TypeScript Interface Contracts** — OOP blueprinting for controllers and DTOs
- 🛡️ **Protected Routes** — Custom JWT authentication middleware
- 🗄️ **PostgreSQL Database** — Managed through Prisma ORM
- 📚 **Interactive API Documentation** — Swagger/OpenAPI
- 🏗️ **Clean Layered Architecture** — Routes → Controllers → Services → Prisma
- 💯 **Fully Written in TypeScript**

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript Runtime |
| Express.js | Web Framework |
| TypeScript | Type Safety & OOP Interfaces |
| PostgreSQL | Relational Database |
| Prisma ORM | Database ORM & Migrations |
| JWT | Authentication & Token Refreshing |
| Node.js Crypto | Cryptographically Secure Token Generation |
| bcryptjs | Password Hashing |
| Joi | Request Validation |
| Swagger | Interactive API Documentation |

---

## 📦 Project Dependencies

### Production Dependencies

| Package | Purpose |
|---------|---------|
| `@prisma/client` | Prisma Database Client |
| `bcryptjs` | Password Hashing |
| `dotenv` | Environment Variables Management |
| `express` | Web Server Framework |
| `joi` | Schema Validation |
| `jsonwebtoken` | JWT Signing & Verification |
| `swagger-jsdoc` | Generate Swagger Specifications from JSDoc |
| `swagger-ui-express` | Render Interactive Swagger UI |

### Development Dependencies

| Package | Purpose |
|---------|---------|
| `prisma` | Prisma CLI & Migration Engine |
| `typescript` | TypeScript Compiler |
| `nodemon` | Automatically Restart Server on Code Changes |
| `ts-node` | Execute TypeScript Directly |
| `@types/node` | Node.js Type Definitions |
| `@types/express` | Express Type Definitions |
| `@types/bcryptjs` | bcryptjs Type Definitions |
| `@types/jsonwebtoken` | JWT Type Definitions |
| `@types/swagger-jsdoc` | Swagger JSDoc Type Definitions |
| `@types/swagger-ui-express` | Swagger UI Type Definitions |

---

## 📋 Prerequisites

Before running this project, ensure the following are installed:

- **Node.js** — v22 or later
- **npm** — v10 or later
- **PostgreSQL**
- **Git**

---

## 🔑 Environment Variables

Create a `.env` file in the project root.

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# PostgreSQL Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/user_management_db?schema=public"

# JWT Configuration
JWT_SECRET="your_super_secret_access_jwt_key_32_chars_long"
JWT_REFRESH_SECRET="your_super_secret_refresh_jwt_key_32_chars_long"

JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
```

> **Important:** Never commit your `.env` file or real JWT secrets to GitHub. Use `.env.example` for sharing the required environment variable structure.

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Derique18/user-management-service.git
cd user-management-service
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using the environment variable template provided above.

Make sure PostgreSQL is running and that the database specified in `DATABASE_URL` is available.

### 4. Run Prisma Migration

```bash
npx prisma migrate dev --name init
```

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Start the Development Server

```bash
npm run dev
```

Expected output:

```text
[nodemon] starting...
Server running on http://localhost:3000

Swagger Docs:
http://localhost:3000/api-docs
```

### 7. Build for Production

```bash
npm run build
```

### 8. Start the Production Server

```bash
npm start
```

---

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the development server with Nodemon |
| `npm run build` | Compile TypeScript into JavaScript in `dist/` |
| `npm start` | Run the compiled JavaScript production server |
| `npx prisma migrate dev` | Apply database migrations |
| `npx prisma generate` | Regenerate the Prisma Client |

---

## 📚 API Documentation

Once the server is running, interactive Swagger/OpenAPI documentation is available at:

```text
http://localhost:3000/api-docs
```

The Swagger interface allows you to:

- View all available endpoints
- Inspect request and response schemas
- Test API endpoints directly from the browser
- Review authentication requirements
- Explore API parameters and validation rules

---

## 🌐 API Endpoints

### 🔐 Authentication — `/api/auth`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login and receive authentication tokens |
| `POST` | `/api/auth/refresh-token` | Public | Refresh an expired access token |
| `POST` | `/api/auth/logout` | Protected | Invalidate the refresh session and log out |
| `POST` | `/api/auth/forgot-password` | Public | Request a password reset token |
| `POST` | `/api/auth/reset-password` | Public | Reset password using a 6-digit token |
| `POST` | `/api/auth/change-password` | Protected | Change password for the authenticated user |

### 👤 User Management — `/api/users`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/users` | Protected | Retrieve a list of all users |
| `GET` | `/api/users/profile` | Protected | Retrieve the current user's profile |
| `PUT` | `/api/users/profile` | Protected | Update the current user's profile |
| `DELETE` | `/api/users/profile` | Protected | Delete the current user's account |

---

## 📁 Project Structure

```text
user-management-service/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   │   └── swagger.ts
│   │
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   └── user.controller.ts
│   │
│   ├── interfaces/
│   │   ├── auth.interface.ts
│   │   └── user.interface.ts
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   └── validation.middleware.ts
│   │
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   └── user.routes.ts
│   │
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── user.service.ts
│   │
│   ├── utils/
│   │   ├── token.helper.ts
│   │   └── validation.ts
│   │
│   └── app.ts
│
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🏗️ Architecture

The application follows a **Layered Architecture** that separates responsibilities across different components and keeps business logic independent from HTTP and database concerns.

```text
Client Request
      │
      ▼
Routes
(Swagger Annotations & Middleware Mapping)
      │
      ▼
Controllers
(Interface Blueprint Contracts)
      │
      ▼
Services
(Business Logic & Security Helpers)
      │
      ▼
Prisma ORM
(Type-Safe Database Queries)
      │
      ▼
PostgreSQL Database
```

### Layer Responsibilities

**Routes**
- Define API endpoints
- Connect endpoints to controllers
- Apply authentication and validation middleware
- Contain Swagger/OpenAPI annotations

**Controllers**
- Receive HTTP requests
- Validate controller-level contracts
- Call the appropriate service
- Return HTTP responses

**Services**
- Contain the application's business logic
- Handle authentication and user operations
- Interact with Prisma
- Handle password and token-related operations

**Prisma ORM**
- Provides type-safe database access
- Manages database migrations
- Communicates with PostgreSQL

**PostgreSQL**
- Stores persistent application data
- Handles relational database operations

---

## 🔐 Security Features

- **Password Hashing:** Passwords are securely hashed with `bcryptjs` before being stored.
- **JWT Authentication:** Access and refresh tokens are used to authenticate users and maintain sessions.
- **Cryptographically Secure Reset Tokens:** Password reset tokens are generated using Node.js's built-in `crypto` module.
- **User Enumeration Defense:** Generic responses are used during password recovery to avoid revealing whether an email address is registered.
- **Protected Routes:** JWT verification middleware prevents unauthorized access to protected resources.
- **Input Validation:** Joi schemas validate incoming request payloads.
- **Environment-Based Secrets:** Sensitive configuration such as database credentials and JWT secrets is stored in environment variables.
- **Strict TypeScript Typing:** TypeScript interfaces and contracts help ensure consistent endpoint implementations.

---

## 📄 License

This project is licensed under the **MIT License**.
