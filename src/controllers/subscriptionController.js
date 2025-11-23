const Subscription = require("../models/Subscription");
const Plan = require("../models/Plan");
const User = require("../models/User");

exports.subscribe = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const planId = req.params.planId;

    const plan = await Plan.findById(planId);
    if (!plan) return res.status(404).json({ message: "Plan not found" });

    // compute start and end
    const start_date = new Date();
    const end_date = new Date(
      start_date.getTime() + plan.duration * 24 * 60 * 60 * 1000
    );

    // mark existing active subscriptions expired
    await Subscription.updateMany(
      { user: userId, status: "active" },
      { status: "expired" }
    );

    const subscription = await Subscription.create({
      user: userId,
      plan: planId,
      start_date,
      end_date,
      status: "active",
    });

    res.status(201).json({ message: "Subscribed", subscription });
  } catch (err) {
    next(err);
  }
};

exports.getMySubscription = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const sub = await Subscription.findOne({ user: userId, status: "active" })
      .populate("plan")
      .lean();
    if (!sub) return res.json({ subscription: null });
    // check expiry
    const now = new Date();
    if (sub.end_date < now) {
      // update status
      await Subscription.findByIdAndUpdate(sub._id, { status: "expired" });
      return res.json({ subscription: null });
    }
    res.json({ subscription: sub });
  } catch (err) {
    next(err);
  }
};

exports.getAllSubscriptionsAdmin = async (req, res, next) => {
  try {
    const subs = await Subscription.find()
      .populate("user", "name email")
      .populate("plan")
      .sort({ createdAt: -1 })
      .lean();
    res.json({ subscriptions: subs });
  } catch (err) {
    next(err);
  }
};
