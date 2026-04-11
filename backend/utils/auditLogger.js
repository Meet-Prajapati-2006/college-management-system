const AuditLog = require("../models/AuditLog");

/**
 * Creates an audit log entry for actions performed in the system.
 * 
 * @param {string} actorUserId - The _id of the user performing the action
 * @param {string} actorRole - The role of the user
 * @param {string} action - Describe the action (e.g. "CREATE_FEE", "UPDATE_ATTENDANCE")
 * @param {string} moduleName - Module name (e.g. "Fees", "Attendance", "Auth")
 * @param {string} targetId - The _id of the entity being acted upon (optional)
 * @param {Object} metadata - Any extra context the admin might need
 */
const logAction = async (actorUserId, actorRole, action, moduleName, targetId = null, metadata = {}) => {
  try {
    await AuditLog.create({
      actorUserId,
      actorRole,
      action,
      module: moduleName,
      targetId,
      metadata
    });
  } catch (error) {
    // We log the error but don't crash the main process as auditing is a side effect
    console.error("Failed to write audit log:", error.message);
  }
};

module.exports = { logAction };
