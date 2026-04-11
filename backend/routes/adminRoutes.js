const express = require("express");
const { 
    getAllUsers, 
    getAllFees, 
    getAllAttendance, 
    getAllStudents 
} = require("../controllers/adminController");
const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

const router = express.Router();

// Apply protection to all admin routes
router.use(verifyToken);
router.use(checkRole("admin_readonly"));

// GET /api/v1/admin/users
router.get("/users", getAllUsers);

// GET /api/v1/admin/fees
router.get("/fees", getAllFees);

// GET /api/v1/admin/attendance
router.get("/attendance", getAllAttendance);

// GET /api/v1/admin/students
router.get("/students", getAllStudents);

module.exports = router;
