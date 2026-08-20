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

- **Default Frontend URL:** `http://localhost:5173` (or as displayed in Vite terminal output).

---

## 3. Backend Setup & Run
To install dependencies, configure environment variables, and start the backend Express server:

```bash
cd backend
npm install
# Create local .env file based on .env.example
cp ../.env.example .env
# Start the server
npm start
# OR run directly:
node server.js
```

- **Default Backend URL:** `http://localhost:5000`

---

## 4. MongoDB Setup
1. **Option A (MongoDB Atlas):** Create a free MongoDB cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas). Get your connection string (e.g., `mongodb+srv://<username>:<password>@cluster0.mongodb.net/medcare_db?retryWrites=true&w=majority`).
2. **Option B (Local MongoDB):** Ensure local MongoDB community server is running at `mongodb://127.0.0.1:27017/medcare_db`.
3. **Configure Connection:** Paste your connection URI into `backend/.env`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/medcare_db
   PORT=5000
   ```
4. **Seed Database:** Run the database seed script to populate initial Patient, Doctor, and Appointment documents:
   ```bash
   cd backend
   node seed.js
   ```

---

## 5. Required Environment Variables
- `MONGO_URI`: The MongoDB connection string used by Mongoose to connect to the database.
- `PORT`: The port number on which the backend Express server will listen (defaults to `5000`).
