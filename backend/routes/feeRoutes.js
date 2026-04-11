const express = require("express");
const { addFees, getFees, updateFees } = require("../controllers/feeController");
const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

const router = express.Router();

// Apply protection to all routes in this file
router.use(verifyToken);
router.use(checkRole("fee_faculty"));

// POST /api/v1/fees - Add Fees
router.post("/", addFees);

// GET /api/v1/fees - Get All Fees
router.get("/", getFees);

// PUT /api/v1/fees/:id - Update Fees
router.put("/:id", updateFees);

module.exports = router;
