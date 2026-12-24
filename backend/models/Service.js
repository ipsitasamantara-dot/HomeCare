const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    applianceId: { type: mongoose.Schema.Types.ObjectId, ref: "Appliance", required: true },
    serviceDate: { type: Date, required: [true, "Service date is required"] },
    provider: String,
    cost: { type: Number, min: [0, "Cost cannot be negative"] },
    description: { type: String, required: [true, "Description is required"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
