# Coursify - E-Learning Platform

Coursify is a full-stack e-learning platform built with the MERN stack (MongoDB, Express, React, Node.js). It provides a seamless experience for both students and instructors, featuring course creation, enrollment, progress tracking, and AI-powered learning assistance.

## 🚀 Features

### For Students
- **Course Discovery**: Browse and search through a variety of courses.
- **Secure Enrollment**: Integrated with **Razorpay** for seamless course purchases.
- **Learning Dashboard**: Track progress, watch lectures, and manage enrolled courses.
- **AI Assistant**: Get help with course content using the built-in AI assistantpowered by **OpenRouter (Llama 3.3 70B)**.
- **Reviews & Ratings**: Share feedback and see what others think about courses.

### For Instructors
- **Instructor Dashboard**: Manage courses and track student enrollments.
- **Course Builder**: Create comprehensive courses with sections and lectures.
- **Media Uploads**: High-quality video and image uploads powered by **Cloudinary**.
- **Analytics**: Monitor earnings and course performance.

### Core Features
- **OTP-based Authentication**: Secure registration and password recovery.
- **User Profile**: Manage personal information and roles.
- **Dynamic Frontend**: Modern, responsive UI built with **Tailwind CSS**.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios, React Hot Toast.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Authentication**: JWT, BcryptJS.
- **File Storage**: Cloudinary.
- **Payments**: Razorpay.
- **Email Service**: SendGrid.
- **AI**: OpenRouter API.

## 📂 Project Structure

```text
├── root/
│   ├── backend/            # Express server & API routes
│   │   ├── config/         # Database & app configurations
│   │   ├── controllers/    # Business logic for routes
│   │   ├── middleware/     # Auth & error handling middlewares
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API endpoint definitions
│   │   └── server.js       # Entry point for the backend
│   ├── frontend/           # React frontend (Vite)
│   │   ├── public/         # Static assets
│   │   ├── src/
│   │   │   ├── api/        # Axios API instances
│   │   │   ├── components/ # Reusable UI components
│   │   │   ├── pages/      # Application screens
│   │   │   └── context/    # State management
│   │   └── index.html      # Main entry point
└── README.md
```

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Atlas or Local)
- Cloudinary Account
- Razorpay Key
- SendGrid API Key
- OpenRouter API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=<your_mongodb_uri>
   JWT_SECRET=<your_jwt_secret>
   CLOUDINARY_CLOUD_NAME=<your_cloud_name>
   CLOUDINARY_API_KEY=<your_api_key>
   CLOUDINARY_API_SECRET=<your_api_secret>
   RAZORPAY_KEY_ID=<your_razorpay_key>
   RAZORPAY_KEY_SECRET=<your_razorpay_secret>
   SENDGRID_API_KEY=<your_sendgrid_key>
   OPENROUTER_API_KEY=<your_openrouter_key>
   FRONTEND_URL=http://localhost:5173
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```
   Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

### Running the App

1. **Start the Backend**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

## 📄 License
This project is licensed under the ISC License.
