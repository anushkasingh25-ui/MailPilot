const campaignRoutes = require("./routes/campaignRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const express = require("express");
const cors = require("cors");
const leadRoutes = require("./routes/leadRoutes");
const startupRoutes = require("./routes/startupRoutes");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({ success: true, message: "Welcome to MailPilot API" });
});
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "MailPilot backend is running" });
});

app.use("/api/leads", leadRoutes);
app.use("/api/startups", startupRoutes);
app.use("/api/campaigns", campaignRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`MailPilot server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
