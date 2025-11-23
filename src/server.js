require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;
connectDB(
  process.env.MONGODB_URI || "mongodb://localhost:27017/subscription_dashboard"
);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
