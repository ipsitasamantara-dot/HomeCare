const mongoose = require("mongoose");

const applianceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: [true, "Name is required"], trim: true },
    category: { type: String, required: [true, "Category is required"] },
    brand: { type: String, required: [true, "Brand is required"], trim: true },
    model: String,
    purchaseDate: Date,
    lastServiceDate: { type: Date, required: [true, "Last service date is required"] },
    intervalMonths: { type: Number, required: [true, "Interval is required"], min: 1, max: 120 },
    notes: String,
  },
  // "model" is also a Mongoose word, so we turn off that warning
  { timestamps: true, suppressReservedKeysWarning: true }
);

module.exports = mongoose.model("Appliance", applianceSchema);
