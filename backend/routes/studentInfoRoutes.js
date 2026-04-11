const express = require("express");
const { addStudent, getStudents } = require("../controllers/studentInfoController");
const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

const router = express.Router();

// Apply protection to all student-info routes
router.use(verifyToken);
router.use(checkRole("student_info_faculty"));

// POST /api/v1/student-info/students
router.post("/students", addStudent);

// GET /api/v1/student-info/students
router.get("/students", getStudents);

module.exports = router;
