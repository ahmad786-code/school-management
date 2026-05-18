# School Management System MVP

Production-structured MVP for a private school using Vite, React, Firebase Auth, Firestore, Storage, React Router, Zustand, and Tailwind CSS.

## Features

- Role-based login for admin, teacher, and parent
- Dashboard stats
- Students CRUD
- Teachers CRUD
- Classes CRUD
- Daily attendance marking and history
- Fees monthly tracking
- Results and report cards
- Announcements
- Responsive admin layout
- Firestore security rules
- Seed data script

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create Firebase project

Create a Firebase project, then enable:

- Authentication: Email/Password
- Firestore Database
- Storage

### 3. Add environment variables

Copy `.env.example` to `.env` and fill your Firebase web app config.

```bash
cp .env.example .env
```

### 4. Run locally

```bash
npm run dev
```

### 5. Add Firestore rules

Copy `firestore.rules` into Firebase Console > Firestore Database > Rules.

### 6. Create first admin user

1. Firebase Console > Authentication > Add user
2. Create an email/password admin account
3. Copy the UID
4. Firestore > users > create document with the UID as document ID:

```json
{
  "name": "School Admin",
  "email": "admin@school.com",
  "role": "admin",
  "status": "active",
  "createdAt": "server timestamp"
}
```

### 7. Seed sample data

This uses client Firebase config from `.env`. Make sure your first admin already exists.

```bash
npm run seed
```

Demo login after seeding is not created automatically because Firebase Auth users require passwords. Create users in Firebase Auth, then create matching `users/{uid}` documents.

## Suggested roles

- `admin`: full access
- `teacher`: dashboard, attendance, results, announcements, assigned class data
- `parent`: announcements and own child profile/results/fees if linked later

## Pakistan school usage notes

- Classes are named like Nursery, Prep, 1st, 2nd, Matric
- Fee records include PKR amounts and month field like `2026-05`
- Contact fields support Pakistani phone numbers
- Attendance uses date string format `YYYY-MM-DD`
