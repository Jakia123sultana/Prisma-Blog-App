# 📝 Prisma Blog App

A modern full-stack blog backend built with **Node.js**, **Express.js**, **TypeScript**, **Prisma ORM**, and **PostgreSQL**. The project features secure authentication using **Better Auth**, Google OAuth, email verification, role-based authorization, and a modular architecture for managing blog posts and comments.

---

## ✨ Features

- 🔐 Better Auth Authentication
- 🌐 Google OAuth Login
- 📧 Email Verification
- 👤 User Registration & Login
- 🛡️ Protected Routes
- ✍️ Create, Update & Delete Blog Posts
- 💬 Comment Management
- 👑 Seed Admin Script
- 🗄️ Prisma ORM with PostgreSQL
- ⚡ RESTful API
- 📂 Modular Project Structure

---

## 🛠 Tech Stack

### Backend

- Node.js
- Express.js
- TypeScript

### Database

- PostgreSQL
- Prisma ORM

### Authentication

- Better Auth
- Google OAuth
- Email Verification

### Tools

- Git
- Postman
- Prisma Studio
- Nodemailer

---

## 📁 Project Structure

```text
src/
│
├── helpers/
├── lib/
│   ├── auth/
│   └── prisma/
│
├── middlewares/
│
├── modules/
│   ├── post/
│   └── comment/
│
├── scripts/
│   └── seedAdmin.ts
│
├── app.ts
└── server.ts
```

---

## 📂 Folder Description

| Folder | Description |
|----------|-------------|
| helpers | Utility helper functions |
| lib/auth | Better Auth configuration |
| lib/prisma | Prisma Client configuration |
| middlewares | Authentication and error handling middleware |
| modules/post | Blog post APIs |
| modules/comment | Comment APIs |
| scripts | Database scripts (Seed Admin) |
| app.ts | Express application configuration |
| server.ts | Server entry point |

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/Jakia123sultana/prisma-blog-app.git
```

```bash
cd prisma-blog-app
```

---

### Install dependencies

```bash
npm install
```

---

### Configure Environment Variables

Create a `.env` file.

```env
DATABASE_URL=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

---

### Generate Prisma Client

```bash
npx prisma generate
```

---

### Run Database Migration

```bash
npx prisma migrate dev
```

---

### Seed Admin User

```bash
npm run seed
```

---

### Run Development Server

```bash
npm run dev
```

---

## 🔑 Authentication

- Email & Password Login
- Google OAuth Login
- Email Verification
- Protected Routes
- Better Auth Session Management

---

## 📌 API Modules

- Authentication
- Posts
- Comments

---

## 📬 API Testing

You can test the API using:

- Postman
- Thunder Client
- Insomnia

---

## 📚 Learning Outcomes

This project demonstrates:

- Better Auth Integration
- Google OAuth Authentication
- Email Verification
- Prisma ORM
- PostgreSQL
- REST API Development
- Modular Architecture
- Authentication & Authorization
- Database Relationships

---

## 👩‍💻 Author

**Jakia Sultana**

- GitHub: https://github.com/Jakia123sultana
- LinkedIn: https://www.linkedin.com/in/jakia-sultana-ania/
- Email: jakiasultanaania@gmail.com
