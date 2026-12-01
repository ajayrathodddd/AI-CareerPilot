const express = require("express");
const router = express.Router();

const { matchJob } = require("../controllers/jobMatchController");
const { protect } = require("../middleware/authMiddleware");

router.post("/match", protect, matchJob);

module.exports = router;