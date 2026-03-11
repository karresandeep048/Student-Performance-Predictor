import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// Predict and save student performance
router.post("/predict", async (req, res) => {
    try {
        const { name, attendance, marks, assignments, hours } = req.body;

        // Validation
        if (!name || attendance == null || marks == null || assignments == null || hours == null) {
            return res.status(400).json({ error: "All fields are required" });
        }

        // Calculate score
        let score = 0;
        score += attendance * 0.3;
        score += marks * 0.4;
        score += assignments * 0.2;
        score += hours * 2;

        // Determine performance
        let performance = "";
        let intervention = "";

        if (score >= 75) {
            performance = "✅ Good Performance";
            intervention = "Keep up the excellent work. Encourage advanced learning activities.";
        } else if (score >= 50) {
            performance = "⚠️ Average Performance";
            intervention = "Provide additional guidance, practice sessions, and mentoring.";
        } else {
            performance = "❌ At Risk";
            intervention = "Immediate intervention required: counseling, tutoring, and parental involvement.";
        }

        // Save to database
        const student = new Student({
            name,
            attendance,
            marks,
            assignments,
            hours,
            score,
            performance,
            intervention
        });

        await student.save();

        res.json({ score, performance, intervention });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server Error" });
    }
});

// Get all student predictions
router.get("/", async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
});

export default router;