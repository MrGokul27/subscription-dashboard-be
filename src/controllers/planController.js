const Plan = require("../models/Plan");

exports.getPlans = async (req, res, next) => {
  try {
    const plans = await Plan.find().lean();
    res.json(plans);
  } catch (err) {
    next(err);
  }
};
