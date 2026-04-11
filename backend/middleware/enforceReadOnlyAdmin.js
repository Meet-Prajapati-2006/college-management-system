const { MUTATING_METHODS, ROLES } = require("../constants/roles");

const enforceReadOnlyAdmin = (req, res, next) => {
  if (req.user?.role === ROLES.ADMIN_READONLY && MUTATING_METHODS.includes(req.method)) {
    return res.status(403).json({
      message: "Admin role is read-only. Write operations are not allowed.",
    });
  }

  return next();
};

module.exports = enforceReadOnlyAdmin;
