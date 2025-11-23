const jwt = require("jsonwebtoken");
const User = require("../models/User");

const verifyAccessToken = (req, res, next) => {
  const authHeader = req.headers["authorization"] || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;
  if (!token) return res.status(401).json({ message: "Access token missing" });

  try {
    const payload = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = payload; // { id, role, email }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired access token" });
  }
};

const verifyRefreshToken = async (req, res, next) => {
  // refresh token is expected in httpOnly cookie 'refreshToken'
  const token = req.cookies?.refreshToken;
  if (!token) return res.status(401).json({ message: "Refresh token missing" });

  try {
    const payload = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    // confirm token matches the user saved token
    const user = await User.findById(payload.id);
    if (!user || !user.refreshToken || user.refreshToken !== token) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
};

module.exports = { verifyAccessToken, verifyRefreshToken };
