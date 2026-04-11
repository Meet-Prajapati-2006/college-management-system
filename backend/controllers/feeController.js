const Fee = require("../models/feeModel");

// Add Fees
const addFees = async (req, res) => {
  try {
    const { studentId, amount, status, date } = req.body;
    const fee = await Fee.create({ studentId, amount, status, date });
    res.status(201).json({ success: true, data: fee });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get All Fees
const getFees = async (req, res) => {
  try {
    const fees = await Fee.find().populate("studentId", "name enrollment");
    res.status(200).json({ success: true, data: fees });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update Fees
const updateFees = async (req, res) => {
  try {
    const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!fee) {
      return res.status(404).json({ success: false, message: "Fee record not found" });
    }
    res.status(200).json({ success: true, data: fee });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  addFees,
  getFees,
  updateFees,
};
