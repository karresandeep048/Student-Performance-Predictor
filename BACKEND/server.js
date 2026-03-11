// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import studentRoutes from "./routes/student.js";

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/students", studentRoutes);

// MongoDB connection
const MONGO_URI = "mongodb://127.0.0.1:27017/studentPerformance";

mongoose.connect(MONGO_URI)  // ✅ No useNewUrlParser or useUnifiedTopology needed
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});