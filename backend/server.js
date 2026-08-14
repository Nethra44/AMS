const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const students = [
  { id: 1, name: "Arun" },
  { id: 2, name: "Priya" },
  { id: 3, name: "Rahul" },
];

const attendance = [];

// Get all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Mark attendance
app.post("/api/attendance", (req, res) => {
  const { studentId, status } = req.body;

  attendance.push({
    studentId,
    status,
    date: new Date().toISOString().split("T")[0],
  });

  res.json({
    message: "Attendance marked successfully",
  });
});

// Get attendance
app.get("/api/attendance", (req, res) => {
  res.json(attendance);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
