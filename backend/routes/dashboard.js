const express = require("express");
const auth = require("../middleware/authMiddleware");

const User = require("../models/User");
const Usage = require("../models/Usage");
const Billing = require("../models/Billing");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const usage = await Usage.findOne({ userId: req.user.id });
    const billing = await Billing.findOne({ userId: req.user.id });

    res.json({
      user: {
        name: user.name,
        plan: user.plan
      },
      usage,
      billing
    });

    if (!usage || !billing) {
  return res.json({
    user,
    usage: usage || { dataUsed: 0, dataLimit: 0 },
    billing: billing || { amount: 0, status: "N/A" }
  });
}
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;