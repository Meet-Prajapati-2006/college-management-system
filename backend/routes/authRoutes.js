const express = require("express");
const { registerUser, loginUser, getMe, logoutUser } = require("../controllers/authController");
const verifyToken = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { registerSchema, loginSchema } = require("../validators/authValidators");

const router = express.Router();

// The protected test route
router.get("/test", verifyToken, (req, res) => {
  res.status(200).json({ 
      message: "Success! You are verified.",
      user_data: req.user // This prints out the decoded token details!
  });
});

router.post("/register", validateRequest(registerSchema), registerUser);
router.post("/login", validateRequest(loginSchema), loginUser);
router.post("/logout", logoutUser);
router.get("/me", verifyToken, getMe);

module.exports = router;
