# 🚗 Ride Booking System

A secure and scalable ride booking backend built with **TypeScript**, **Express**, and **MongoDB**, supporting role-based access control and real-world ride management workflows for **riders**, **drivers**, and **admins**.

## 📦 Tech Stack

- **TypeScript**
- **Express.js**
- **MongoDB + Mongoose**
- **JWT** for authentication
- **bcrypt** for password hashing
- **dotenv** for environment config
- **tsx** for dev runtime

<br/><br/>

## 🔐 Roles & Functionalities

### 🧑 Riders
- ✅ Request a ride (pickup + destination)
- ✅ Cancel a ride (within allowed window)
- ✅ View ride history

### 🚗 Drivers
- ✅ Accept/reject ride requests
- ✅ Update ride status (Picked Up → In Transit → Completed)
- ✅ Set availability status (Online/Offline)

### 🛡️ Admins / Super Admin
- ✅ View all users, drivers, and rides
- ✅ Approve or suspend drivers
- ✅ Block or unblock user accounts

<br/><br/>

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/AlfazUlIslam/assignment-5.git
cd assignment-5
```

### Install Dependencies
```bash
npm install
```

### Setup Environement Variables
Create a .env file in the root and configure it as follows:
```env
PORT=5000
MONGODB_URI=mongodb+srv://your-db-uri
NODE_ENV=development

# Super Admin (for seeding initial admin)
SUPER_ADMIN_EMAIL=admin@example.com
SUPER_ADMIN_PASSWORD=securePassword123

# Bcrypt
BCRYPT_SALT_ROUND=10

# JWT
JWT_ACCESS_SECRET=your_jwt_secret
JWT_ACCESS_EXPIRY=1d
```

### Run the App
Development Mode
```bash
npm run dev
```
Production Build
```bash
npm run build
npm start
```

<br/><br/>

## Folder Structure
```bash
src/
│
├── config/              # DB & env config
│   ├── connectDatabase.ts
│   └── env.ts
│
├── modules/             # Feature modules
│   ├── auth/
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       ├── validations/
│       └── auth.module.ts
│   ├── rides/
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       ├── validations/
│       ├── ride.model.ts
│       ├── ride.types.ts
│       └── ride.module.ts
│   ├── users/
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       ├── validations/
│       ├── ride.model.ts
│       ├── ride.types.ts
│       └── ride.module.ts
│   └── index.ts
│
├── shared/              # Utils, middlewares, constants
│       ├── constants/
│       ├── middlewares/
│       ├── utils/
│
├── types/               # Global type extensions (e.g. Express.Request)
│   └── index.d.ts
│
├── app.ts               # Express app instance
└── main.ts              # Server entry point

```

<br/><br/>

## 🔐 Authentication & Middleware
### JWT-based authentication (accessToken)

### Middleware:
- authenticate — verifies access token
- authorize(...roles) — restricts access based on role
- authorizeActiveDriver — ensures driver's status is "approved"

<br/><br/>

## 🧪 API Endpoints Overview
Use a tool like Postman or curl to test the following endpoints.
All protected routes require the Authorization: Bearer <token> header.

- Prefix all endpoints with /api/v1

### Auth
<table>
    <tr>
        <th>Method</th>
        <th>Endpoint</th>
        <th>Description</th>
        <th>Request Body</th>
    </tr>
    <tr>
        <td>POST</td>
        <td>/auth/login/credentials</td>
        <td>Login with email/pass</td>
        <td>{ "email": "user@example.com", "password": "yourPassword" }</td>
    </tr>
    <tr>
        <td>POST</td>
        <td>/auth/logout</td>
        <td>Login with email/pass</td>
        <td>{ "email": "user@example.com", "password": "yourPassword" }</td>
    </tr>
</table>

### Users
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Request Body</th>
  </tr>
  <tr>
    <td>POST</td>
    <td>/users/register</td>
    <td>Register a new user</td>
    <td>{"name": "User", "email": "user@email.com", "password": "123456"}</td>
  </tr>
  <tr>
    <td>POST</td>
    <td>/users/apply-driver</td>
    <td>Apply for driver account</td>
    <td>{"licenseNumber": "userl123","vehicleType": "car"}</td>
  </tr>
  <tr>
    <td>PATCH</td>
    <td>/users/block/:id</td>
    <td>Block a user (admin only)</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>PATCH</td>
    <td>/users/unblock/:id</td>
    <td>Unblock a user (admin only)</td>
    <td>❌</td>
  </tr>
</table>


### Rides
<table> 
    <tr> 
        <th>Method</th> 
        <th>Endpoint</th> 
        <th>Description</th> 
        <th>Request Body</th> 
    </tr> 
    <tr> 
        <td>POST</td> 
        <td>/rides/request</td> 
        <td>Request a new ride</td> 
        <td>{"pickupLocation": "GEC","destinationLocation": "CDA"}</td> 
    </tr> 
    <tr> 
        <td>PATCH</td> 
        <td>/rides/match-driver/:id</td> 
        <td>Match a driver to a ride (admin only)</td> 
        <td>❌</td> 
    </tr> 
    <tr> 
        <td>PATCH</td> 
        <td>/rides/cancel/:id</td> 
        <td>Cancel a ride</td> 
        <td>❌</td> 
    </tr> 
    <tr> 
        <td>GET</td> 
        <td>/rides/history</td> 
        <td>View ride history</td> 
        <td>❌</td> 
    </tr> 
    <tr> 
        <td>PATCH</td> 
        <td>/rides/accept/:id</td> 
        <td>Accept a ride (driver)</td> 
        <td>❌</td> 
    </tr> 
    <tr> 
        <td>PATCH</td> 
        <td>/rides/update-status/:id</td> 
        <td>Update ride status (driver)</td> 
        <td>{"status": "completed"} / {"status": "in_progress"}</td> 
    </tr> 
</table>

### Admins
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Request Body</th>
  </tr>
  <tr>
    <td>POST</td>
    <td>/admins</td>
    <td>Create a new admin (super admin only)</td>
    <td>{"name": "Admin","email": "admin@rbs.com","password": "123456"}</td>
  </tr>
  <tr>
    <td>GET</td>
    <td>/admins/users</td>
    <td>View all users</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>GET</td>
    <td>/admins/rides</td>
    <td>View all rides</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>GET</td>
    <td>/admins/drivers</td>
    <td>View all drivers</td>
    <td>❌</td>
  </tr>
</table>

### Drivers
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Request Body</th>
  </tr>
  <tr>
    <td>GET</td>
    <td>/drivers/applications</td>
    <td>List all pending driver applications</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>PATCH</td>
    <td>/drivers/approve/:id</td>
    <td>Approve a driver application</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>PATCH</td>
    <td>/drivers/reject/:id</td>
    <td>Reject a driver application</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>PATCH</td>
    <td>/drivers/suspend/:id</td>
    <td>Suspend a driver</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>PATCH</td>
    <td>/drivers/unsuspend/:id</td>
    <td>Unsuspend a driver</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>PATCH</td>
    <td>/drivers/availability</td>
    <td>Set driver availability status (Online/Offline)</td>
    <td>{"isAvailable": false} / {"isAvailable": true}</td>
  </tr>
</table>

<br/><br/>

## 🚫 Error Handling
Errors are returned in a consistent format:
```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400
}
```

<br/><br/>

## 🧹 Scripts
```json
"scripts": {
  "dev": "tsx watch src/main.ts",
  "build": "tsc",
  "start": "node dist/main.js"
}
```