import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    attendance: { type: Number, required: true },
    marks: { type: Number, required: true },
    assignments: { type: Number, required: true },
    hours: { type: Number, required: true },
    score: { type: Number },
    performance: { type: String },
    intervention: { type: String },
    createdAt: { type: Date, default: Date.now }
});

const Student = mongoose.model("Student", studentSchema);

export default Student;