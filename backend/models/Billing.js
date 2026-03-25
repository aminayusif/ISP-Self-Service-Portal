const mongoose = require("mongoose");

const BillingSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  status: String,
  dueDate: Date
});

module.exports = mongoose.model("Billing", BillingSchema);