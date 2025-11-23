require("dotenv").config();
const connectDB = require("./config/db");
const Plan = require("./models/Plan");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

const seed = async () => {
  await connectDB(
    process.env.MONGODB_URI ||
      "mongodb://localhost:27017/subscription_dashboard"
  );

  // clear existing if desired
  await Plan.deleteMany({});
  await User.deleteMany({});

  const plans = [
    {
      name: "Starter",
      price: 9,
      features: ["1 project", "Basic support", "Community access"],
      duration: 30,
    },
    {
      name: "Pro",
      price: 29,
      features: ["10 projects", "Priority support", "Analytics"],
      duration: 30,
    },
    {
      name: "Annual Pro",
      price: 299,
      features: [
        "Unlimited projects",
        "Priority support",
        "Analytics",
        "Team seats",
      ],
      duration: 365,
    },
    {
      name: "Enterprise",
      price: 999,
      features: ["Custom SLA", "Dedicated support", "SSO"],
      duration: 365,
    },
  ];

  await Plan.insertMany(plans);
  console.log("Seeded plans");

  // create admin user
  const adminPwd = await bcrypt.hash("AdminPass123", 10);
  const userPwd = await bcrypt.hash("UserPass123", 10);

  const admin = await User.create({
    name: "Admin",
    email: "admin@gmail.com",
    password: adminPwd,
    role: "admin",
  });
  const user = await User.create({
    name: "User",
    email: "user@example.com",
    password: userPwd,
    role: "user",
  });

  // console.log(
  //   "Created admin and user: admin@example.com / AdminPass123 , user@example.com / UserPass123"
  // );

  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
