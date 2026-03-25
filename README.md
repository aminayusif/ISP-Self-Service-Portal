🎯 Project Overview

This project replicates a real-world customer-facing platform used by telecom/ISP companies.

Users can:

Log in securely

View their internet data usage

Check their current subscription plan

See billing summaries and due dates


🧠 Key Features


✅ Authentication

User registration & login

JWT-based authentication

Protected API routes

📊 Dashboard


Data usage visualization (progress/chart)

Current plan display

Billing summary


🔌 API Integration

RESTful API design

Aggregated /dashboard endpoint

Backend-driven data flow


📱 Responsive UI

Clean, modern dashboard layout

Mobile-friendly design


🛠️ Tech Stack


Frontend


React (Vite)

Axios

Recharts / Chart.js

Backend

Node.js

Express.js

MongoDB (Mongoose)

Auth

JSON Web Tokens (JWT)

bcrypt


DevOps

Docker (basic setup)

Deployment (Vercel + Render)


📂 Project Structure

/frontend   → React app

/backend    → Express API


⚙️ API Endpoints


Auth

POST /auth/register

POST /auth/login

Dashboard

GET /dashboard (Protected)

Returns:

User info

Data usage

Billing details


🧪 Local Setup
1. Clone the repo

git clone https://github.com/your-username/isp-dashboard.git
cd isp-dashboard

2. Backend setup


cd backend
npm install
npm run dev


3. Frontend setup

cd frontend
npm install
npm run dev


🌍 Deployment

Frontend: Vercel
Backend: Render / Railway



💡 Future Improvements

Admin dashboard
Notifications system
Real-time usage updates
Plan upgrade feature


👩‍💻 Author

Aminatu Yusif