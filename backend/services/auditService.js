const AuditLog = require("../models/AuditLog");

const createAuditLog = async ({
  actorUserId,
  actorRole,
  action,
  module,
  targetId = null,
  metadata = {},
}) => {
  try {
    await AuditLog.create({
      actorUserId,
      actorRole,
      action,
      module,
      targetId,
      metadata,
    });
  } catch (error) {
    console.error("Audit log failed:", error.message);
  }
};

module.exports = {
  createAuditLog,
};
