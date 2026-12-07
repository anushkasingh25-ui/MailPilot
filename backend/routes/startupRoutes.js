const router = require("express").Router();
const fs = require("fs");
const path = require("path");

router.get("/", (req, res) => {
  try {
    const filePath = path.join(__dirname, "../data/startups.json");
    const startups = JSON.parse(fs.readFileSync(filePath, "utf8"));

    res.json({
      success: true,
      count: startups.length,
      startups
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load startups"
    });
  }
});

module.exports = router;