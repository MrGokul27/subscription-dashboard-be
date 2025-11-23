const express = require("express");
const router = express.Router();
const subController = require("../controllers/subscriptionController");
const { verifyAccessToken } = require("../middleware/auth");

router.post("/subscribe/:planId", verifyAccessToken, subController.subscribe);
router.get(
  "/my-subscription",
  verifyAccessToken,
  subController.getMySubscription
);

module.exports = router;
