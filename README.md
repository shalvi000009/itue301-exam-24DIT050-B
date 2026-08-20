# Hospital Appointment System — ITUE301 Practical Exam (Set A)

A full-stack healthcare web application for **MedCare Plus**, built with React (Vite), Express.js, and MongoDB (Mongoose).

---

## 1. Project Name
**Hospital Appointment System — ITUE301 Practical Exam (Set A)**

---

## 2. Frontend Setup & Run
To install dependencies and start the Vite development server:

```bash
cd frontend
npm install
npm run dev
```

- **Default Frontend URL:** `http://localhost:5173`
- **Features:** React Router navigation, native `fetch()` API integration, dynamic specialization filters, interactive dark/light mode toggle with `localStorage` preference persistence, and warm editorial typography (Fraunces + Inter).

---

## 3. Backend Setup & Run
To install dependencies, configure environment variables, and start the Express backend server:

```bash
cd backend
npm install
# Create local .env file based on .env.example
cp ../.env.example .env
# Start the server using script
npm start
# OR run directly with Node:
node server.js
```

- **Default Backend URL:** `http://localhost:5000`
- **Middlewares:** Global `requestLogger` (`[METHOD] [PATH] [TIMESTAMP]`) and global `errorHandler` returning structured 500 JSON without exposing stack traces.

---

## 4. MongoDB Setup
1. **Option A (MongoDB Atlas):** Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas). Obtain your connection URI string.
2. **Option B (Local MongoDB):** Ensure local MongoDB community server is running at `mongodb://127.0.0.1:27017/medcare_db`.
3. **Configure Connection:** Paste your connection URI into `backend/.env`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/medcare_db
   PORT=5000
   ```
4. **Seed Database:** Run the database seed script to populate sample Patient, Doctor, and Appointment documents:
   ```bash
   cd backend
   node seed.js
   ```

---

## 5. Required Environment Variables
- `MONGO_URI`: The MongoDB connection string used by Mongoose to connect to the database (e.g. `mongodb://127.0.0.1:27017/medcare_db`).
- `PORT`: The port number on which the backend Express server will listen (defaults to `5000`).

---

## 📡 API Endpoints Reference

| Endpoint | Method | Description | Sample Request / Response |
| :--- | :--- | :--- | :--- |
| `/api/v1/doctors` | `GET` | Returns list of all doctors | `200 OK` with JSON array |
| `/api/v1/appointments` | `GET` | Returns list of in-memory appointments | `200 OK` with JSON array |
| `/api/v1/appointments` | `POST` | Creates a new appointment | `201 Created` with created JSON object |
| `/api/v1/force-error` | `GET` | Deliberately throws error to test 500 error handler | `500 Server Error` with structured JSON |
| `/api/v1/test-validation` | `POST` | Tests Mongoose `ValidationError` handling | `400 Bad Request` with clean error message |

---

## 📦 Task-Wise Git Commit History

- `027e647` - `feat(task5): design Mongoose schemas for Patient, Doctor, Appointment and implement seed.js script`
- `91192bd` - `feat(task4): consume REST API in DoctorsPage with 3-column grid, specialization filter, and loading states`
- `66c70c0` - `feat(task3): implement Express REST API endpoints, requestLogger, and global errorHandler middleware`
- `048bab0` - `feat(task2): implement React Router, BookingPage form state, ThemeContext, and AuthContext`
- `9665f47` - `feat(task1): setup project structure and AppointmentCard component architecture`
