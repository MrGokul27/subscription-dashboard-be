const requireRole = (role) => {
  return (req, res, next) => {
    const userRole = req.user?.role;
    if (!userRole) return res.status(403).json({ message: "Role missing" });
    if (userRole !== role)
      return res
        .status(403)
        .json({ message: "Forbidden: insufficient privileges" });
    next();
  };
};

module.exports = { requireRole };
