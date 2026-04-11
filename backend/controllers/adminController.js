const User = require("../models/userModel");
const Student = require("../models/studentModel");
const Fee = require("../models/feeModel");
const Attendance = require("../models/attendanceModel");

// GET all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET all fees
const getAllFees = async (req, res) => {
  try {
    const fees = await Fee.find().populate("studentId", "name enrollment");
    res.status(200).json({ success: true, data: fees });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET all attendance
const getAllAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().populate("studentId", "name enrollment");
    res.status(200).json({ success: true, data: attendance });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({ success: true, data: students });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllUsers,
  getAllFees,
  getAllAttendance,
  getAllStudents,
};
