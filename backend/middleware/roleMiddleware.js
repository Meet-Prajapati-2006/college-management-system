const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    // 1. Ensure the user is logged in and has a role
    if (!req.user || !req.user.role) {
      return res.status(403).json({ message: "Access denied. No role provided." });
    }

    // 2. Define userRole and Add READ-only (GET only) rule for admin
    const userRole = req.user.role;
    if (userRole === "admin_readonly" && req.method !== "GET") {
      return res.status(403).json({ 
        message: "Access denied. Admins have read-only access." 
      });
    }

    // 3. Check if their role is in the allowed list
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: "Access denied. You do not have permission." });
    }

    // 3. User is allowed! Proceed to the route
    next();
  };
};

module.exports = checkRole;
