const Student = require("../models/studentModel");

// Add Student
const addStudent = async (req, res) => {
  try {
    const { name, email, enrollment, course } = req.body;
    const student = await Student.create({ name, email, enrollment, course });
    res.status(201).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get All Students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({ success: true, data: students });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  addStudent,
  getStudents,
};
