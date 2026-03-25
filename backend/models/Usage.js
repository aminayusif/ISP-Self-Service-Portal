const mongoose = require("mongoose");

const UsageSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  dataUsed: Number,
  dataLimit: Number
});

module.exports = mongoose.model("Usage", UsageSchema);