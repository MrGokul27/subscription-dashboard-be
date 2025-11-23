const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const plansRoutes = require("./routes/plans");
const subRoutes = require("./routes/subscription");
const adminRoutes = require("./routes/admin");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/plans", plansRoutes);
app.use("/api", subRoutes); // subscribe/my-subscription
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => res.send("Subscription Management Dashboard API"));

app.use(errorHandler);

module.exports = app;
