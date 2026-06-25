ERP Lite System

A mini Enterprise Resource Planning (ERP) application built using React.js, Node.js, Express.js, and MySQL. This project demonstrates the core functionality of an ERP system by integrating employee management, attendance tracking, inventory management, and user authentication into a single application.


Features

- User Login Authentication
- Employee Management
- Attendance Management
- Inventory Management
- Dashboard
- REST API Integration
- MySQL Database Connectivity


Tech Stack

 Frontend
- React.js
- Axios
- React Router

 Backend
- Node.js
- Express.js

 Database
- MySQL

---

 Project Structure

```
erp-lite-system/
│
├── backend/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```


 Modules

 Authentication
- User Login
- User Registration
- Role-based User Management

 Employee Module
- View Employees
- Store Employee Details

 Attendance Module
- Track Employee Attendance

 Inventory Module
- Manage Inventory Items
- View Stock Information


Database Tables

- users
- employees
- attendance
- inventory


Installation

 Clone Repository

```bash
git clone https://github.com/Shreyakr21/erp-lite-system.git
```

Backend

```bash
cd backend
npm install
node server.js
```

Frontend

```bash
cd frontend
npm install
npm start
```


Database

Create a MySQL database named:

```
erp_lite
```

Import the required tables:

- users
- employees
- attendance
- inventory

Update the database credentials in:

backend/db.js
```

Future Improvements

- JWT Authentication
- Password Encryption using bcrypt
- Payroll Module
- Leave Management
- Role-Based Dashboard
- Reports & Analytics


## Author

**Shreya Kumari**

B.E. Computer Science Engineering
