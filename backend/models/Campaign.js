const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    status: { type: String, enum: ["Draft", "Ready"], default: "Draft" },
    leadIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Lead" }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Campaign", campaignSchema);