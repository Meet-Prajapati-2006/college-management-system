const mongoose = require("mongoose");

const feeRecordSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    session: {
      type: String,
      required: true,
      trim: true,
    },
    totalFee: {
      type: Number,
      required: true,
      min: 0,
    },
    paidAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    dueAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["paid", "partial", "unpaid"],
      default: "unpaid",
    },
  },
  { timestamps: true }
);

feeRecordSchema.index({ studentId: 1, session: 1 }, { unique: true });

feeRecordSchema.pre("validate", function normalizeFeeState(next) {
  const total = Number(this.totalFee || 0);
  const paid = Number(this.paidAmount || 0);
  const due = Math.max(total - paid, 0);

  this.dueAmount = due;

  if (paid <= 0) {
    this.status = "unpaid";
  } else if (due === 0) {
    this.status = "paid";
  } else {
    this.status = "partial";
  }

  next();
});

module.exports = mongoose.model("FeeRecord", feeRecordSchema);
