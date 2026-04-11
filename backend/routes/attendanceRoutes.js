const express = require("express");
const { markAttendance, getAttendance } = require("../controllers/attendanceController");
const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

const router = express.Router();

// Apply protection to all attendance routes
router.use(verifyToken);
router.use(checkRole("attendance_faculty"));

// POST /api/v1/attendance - Mark Attendance
router.post("/", markAttendance);

// GET /api/v1/attendance - Get Attendance
router.get("/", getAttendance);

module.exports = router;
