# 🏥 Sankat Mochan - Medical QR + NFC System

A full-stack Progressive Web Application (PWA) for managing NCC cadet medical records with QR code generation and NFC tag writing capabilities.

## 🎯 Project Overview

**Sankat Mochan** is a medical emergency information system designed for NCC cadets. It allows:
- **Users** to submit their medical information and generate QR codes
- **Admins** to view and manage all submitted cadet records
- **Emergency responders** to quickly access critical medical information via QR/NFC scanning

## ✨ Features

### User Features
- Submit comprehensive medical information (blood group, allergies, emergency contacts)
- Generate QR codes containing medical data
- Download QR codes as images
- Write medical data to NFC tags (on supported devices)
- Progressive Web App - installable on mobile devices

### Admin Features
- View all submitted cadet records in a dashboard
- Real-time data refresh
- Delete records
- Responsive table view with all medical details

### Backend Features
- RESTful API with Express.js
- JSON file-based storage (no database required)
- CORS enabled for frontend-backend communication
- Automatic data persistence

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Storage**: JSON file system
- **QR Generation**: qrcode.js library
- **NFC**: Web NFC API (Chrome Android)
- **PWA**: Service Worker, Web Manifest

## 📁 Project Structure

```
san/
├── index.html          # Login page (User/Admin)
├── user.html           # User form + QR/NFC generation
├── admin.html          # Admin dashboard
├── server.js           # Express backend server
├── data.json           # JSON database
├── package.json        # Node.js dependencies
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
└── assets/            # Images and icons
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js installed (v14 or higher)
- Modern web browser (Chrome recommended)

### Step 1: Clone the Repository
```bash
git clone https://github.com/mayankk2233/Sankat-Mochan-Mini-Project.git
cd Sankat-Mochan-Mini-Project
npm install
```

### Step 2: Start the Backend Server
```bash
npm start
```

You should see:
```
🚀 SANKAT MOCHAN SERVER RUNNING
📡 Server: http://localhost:3000
```

### Step 3: Open the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## 📖 How to Use

### For Users:
1. Open `http://localhost:3000`
2. Click "User Login" and login
3. Fill in all medical information fields
4. Click "Generate QR Code"
5. Data is automatically saved to the server
6. Download QR code or write to NFC tag

### For Admins:
1. Open `http://localhost:3000`
2. Click "Switch to Admin Login"
3. Login as admin
4. View all submitted cadet records
5. Use "Refresh Data" to reload
6. Delete records using the delete button

## 🔌 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Add User
```http
POST /api/addUser
Content-Type: application/json

{
  "cadetName": "John Doe",
  "enrollmentNumber": "NCC12345",
  "instituteName": "ABC College",
  "bloodGroup": "O+",
  "allergies": "None",
  "emergencyContact": "9876543210",
  "relationEmergencyContact": "Father"
}

Response:
{
  "success": true,
  "message": "Cadet record saved successfully!",
  "data": { ...user object with id and timestamp }
}
```

#### 2. Get All Users
```http
GET /api/getUsers

Response:
{
  "success": true,
  "count": 5,
  "data": [ ...array of user objects ]
}
```

#### 3. Delete User
```http
DELETE /api/deleteUser/:id

Response:
{
  "success": true,
  "message": "User deleted successfully",
  "data": { ...deleted user object }
}
```

## 🎓 College Project Benefits

### Why This Project Stands Out:
1. **Full-Stack Implementation** - Real backend with API endpoints
2. **Practical Use Case** - Solves real problem for NCC cadets
3. **Modern Technologies** - PWA, NFC, QR codes
4. **Clean Architecture** - Easy to explain and demonstrate
5. **Scalable Design** - Can easily migrate to MongoDB

### Demo Flow for Teachers:
1. Show login page (User/Admin toggle)
2. Submit a cadet record as user
3. Show QR code generation
4. Switch to admin dashboard
5. Show the submitted record in the table
6. Demonstrate delete functionality
7. Explain the data flow and API structure

## 🔄 Data Flow

```
User Form → POST /api/addUser → server.js → data.json
                                              ↓
Admin Dashboard ← GET /api/getUsers ← server.js ← data.json
```

## 🚀 Future Enhancements (For Viva Discussion)

1. **Database Migration**: Replace JSON with MongoDB
   - Same API structure, just swap file operations with DB queries
   
2. **Authentication**: Add JWT-based login system

3. **QR Scanner**: Add QR scanning capability for emergency responders

4. **Cloud Deployment**: Deploy to Heroku/Vercel

5. **Mobile App**: Convert to React Native for native mobile experience

## 📝 Notes

- The backend server must be running for the application to work
- Data is stored in `data.json` - you can view/edit it directly
- PWA features work best on HTTPS (use ngrok for mobile testing)
- NFC writing only works on Chrome Android with NFC hardware

## 👨‍💻 Development

To modify the project:
- **Frontend**: Edit HTML files directly
- **Backend**: Modify `server.js`
- **Styling**: Update `<style>` sections in HTML files
- **API**: Add new routes in `server.js`

## 🐛 Troubleshooting

**Problem**: "Cannot connect to server"
- **Solution**: Make sure `npm start` is running

**Problem**: "CORS error"
- **Solution**: CORS is already configured in server.js

**Problem**: "Port 3000 already in use"
- **Solution**: Change PORT in server.js or kill the process using port 3000

---

**Made with ❤️ for NCC Cadets**
