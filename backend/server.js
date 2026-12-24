require("dotenv").config({ path: __dirname + "/.env" });
require("dns").setServers(["8.8.8.8", "1.1.1.1"]); // use Google and Cloudflare DNS
require("dotenv").config({ path: __dirname + "/.env" });
const path = require("path");
const express = require("express");
const connectDB = require("./config/db");
const { dashboard } = require("./controllers/applianceController");

const app = express();
app.use(express.json()); // read JSON sent by the frontend

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
const protect = require("./middleware/authMiddleware");
app.use("/api/auth", require("./routes/authRoutes"));
app.get("/api/dashboard", protect, dashboard);
app.use("/api/appliances", protect, require("./routes/applianceRoutes"));
app.use("/api/services", protect, require("./routes/serviceRoutes"));

// When the app is live, this server also shows the built React files
app.use(express.static(path.join(__dirname, "../frontend/dist")));
app.use(require("./middleware/errorMiddleware"));

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log("Server running on port " + PORT)))
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
