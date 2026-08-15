# SecureAccess – User & Admin Login Management System

A full-stack **Role-Based Authentication System** built using **React.js, Node.js, Express.js, and MongoDB**. The project provides separate login portals for users and administrators with secure JWT authentication, protected routes, and responsive dashboards.

---

## Project Overview

SecureAccess is a role-based login management system where users can register, log in, update their profile, and access a personalized dashboard. Administrators can securely log in, manage registered users, search users, view user details, and activate or deactivate accounts.

---

## Features

### User Features

- User Registration
- User Login
- JWT Authentication
- Protected User Dashboard
- Edit Profile
- Responsive Dashboard
- Logout Functionality
- Success Popups using SweetAlert2

### Admin Features

- Admin Login
- Protected Admin Dashboard
- View Registered Users
- Real User Count
- Search Users
- View User Details Popup
- Activate/Deactivate Users
- Responsive Admin Dashboard

### Security Features

- JWT Authentication
- Protected Routes
- Role-Based Access Control
- Password Hashing using bcrypt
- Unauthorized Route Protection

---

## Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- SweetAlert2
- CSS3

### Backend

- Node.js
- Express.js
- JWT
- bcrypt.js

### Database

- MongoDB Atlas
- Mongoose

---


## Installation

### Clone Repository

### Install Frontend

```bash
npm install
npm start
```

### Install Backend

```bash
cd backend
npm install
npm start
```

---

## Environment Variables

Create a `.env` file inside the `backend` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---



## Testing Completed

- User Registration
- User Login
- Admin Login
- Invalid Credential Validation
- Protected Routes
- Logout
- Profile Update
- Search Users
- View User Details
- Activate/Deactivate Users
- Mobile Responsiveness

---



## Author

**Mohini Wagh**
