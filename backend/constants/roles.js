const ROLES = Object.freeze({
  FEES: "fee_faculty",
  ATTENDANCE: "attendance_faculty",
  STUDENT_INFO: "student_info_faculty",
  ADMIN: "admin_readonly",

  // Backward-compatible keys used in existing route middleware
  FEE_FACULTY: "fee_faculty",
  ATTENDANCE_FACULTY: "attendance_faculty",
  STUDENT_INFO_FACULTY: "student_info_faculty",
  ADMIN_READONLY: "admin_readonly",
});

const MUTATING_METHODS = Object.freeze(["POST", "PUT", "PATCH", "DELETE"]);

module.exports = {
  ROLES,
  MUTATING_METHODS,
};
