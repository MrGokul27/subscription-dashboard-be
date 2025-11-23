const express = require("express");
const router = express.Router();
const { verifyAccessToken } = require("../middleware/auth");
const { requireRole } = require("../middleware/roles");
const subController = require("../controllers/subscriptionController");

router.get(
  "/subscriptions",
  verifyAccessToken,
  requireRole("admin"),
  subController.getAllSubscriptionsAdmin
);

module.exports = router;
