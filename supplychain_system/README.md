# SupplyNet SCMS - Supply Chain Management System

A complete full-stack Supply Chain Management System built with Node.js, Express, MySQL, and React.

## Features
- **Authentication**: Admin login using express-session (secureadmin@gmail.com / admin@20066).
- **Supplier Management**: Full CRUD operations for suppliers.
- **Shipment Management**: Manage shipments linked to suppliers.
- **Delivery Management**: Track deliveries linked to shipments.
- **Reports**: Daily, Weekly, Monthly, and Yearly reports with printing capability.
- **Dashboard**: Overview of system statistics and recent activity.
- **Responsive UI**: Built with Tailwind CSS for mobile and desktop support.
- **Auto-Setup**: Automatic database and table creation on backend startup.

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server (running on localhost)

## Installation & Setup

### 1. Database Configuration
Ensure MySQL is running. The backend will automatically:
- Create the database `SCMS`
- Create all required tables
- Seed the default admin account

Update `backend-project/.env` with your MySQL credentials if necessary:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password_here
DB_NAME=SCMS
SESSION_SECRET=supplynet_secret_key_20066
```

### 2. Backend Setup
```bash
cd backend-project
npm install
npm run dev
```
Backend will run on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd frontend-project
npm install
npm start
```
Frontend will run on `http://localhost:3000`.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Axios, React Router DOM
- **Backend**: Node.js, Express.js, Sequelize (ORM)
- **Database**: MySQL

## Default Credentials
- **Email**: secureadmin@gmail.com
- **Password**: admin@20066
