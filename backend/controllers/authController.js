const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Appliance = require("../models/Appliance");
const Service = require("../models/Service");

const DEMO_EMAIL = "demo@homecare.app";

function daysAgo(days) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

// Open the demo account and add sample data if it is empty
async function demo(req, res) {
  let user = await User.findOne({ email: DEMO_EMAIL });
  if (!user) {
    const password = await bcrypt.hash(String(Math.random()), 10);
    user = await User.create({ name: "Demo User", email: DEMO_EMAIL, password });
  }
  const userId = user._id;
  if ((await Appliance.countDocuments({ userId })) === 0) {
    const samples = [
      ["Washing Machine", "Laundry", "LG", 240], // overdue
      ["Air Conditioner", "Cooling", "Voltas", 165], // due soon
      ["Water Purifier", "Water Purification", "Kent", 30], // up to date
    ];
    for (const [name, category, brand, days] of samples) {
      const item = await Appliance.create({ userId, name, category, brand, lastServiceDate: daysAgo(days), intervalMonths: 6 });
      await Service.create({ userId, applianceId: item._id, serviceDate: daysAgo(days), provider: "Local Service Center", cost: 500, description: "General service and cleaning" });
    }
  }
  sendToken(user, res);
}

// A token proves that the user has logged in
function sendToken(user, res) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, name: user.name });
}

async function signup(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ message: "Enter name, email and a password of 6 or more characters" });
  }
  if (String(email).toLowerCase().trim() === DEMO_EMAIL) {
    return res.status(400).json({ message: "This email is reserved for the demo" });
  }
  if (await User.findOne({ email: String(email).toLowerCase().trim() })) {
    return res.status(400).json({ message: "This email is already registered" });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  sendToken(user, res);
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  sendToken(user, res);
}

module.exports = { signup, login, demo };
