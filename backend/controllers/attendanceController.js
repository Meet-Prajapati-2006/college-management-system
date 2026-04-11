const Attendance = require("../models/attendanceModel");

// Mark Attendance
const markAttendance = async (req, res) => {
  try {
    const { studentId, date, status } = req.body;
    const attendance = await Attendance.create({ studentId, date, status });
    res.status(201).json({ success: true, data: attendance });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get Attendance
const getAttendance = async (req, res) => {
  try {
    const filters = {};
    if (req.query.studentId) filters.studentId = req.query.studentId;
    if (req.query.date) filters.date = req.query.date;

    const attendanceRecords = await Attendance.find(filters).populate(
      "studentId",
      "name enrollment"
    );
    res.status(200).json({ success: true, data: attendanceRecords });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  markAttendance,
  getAttendance,
};
