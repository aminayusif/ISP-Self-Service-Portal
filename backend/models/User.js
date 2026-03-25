const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  plan: { type: String, default: "Fiber 50Mbps" }
});

module.exports = mongoose.model("User", UserSchema);