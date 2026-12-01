
const express = require("express");
const router = express.Router();

const { runPractice } = require("../controllers/practiceController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/run", runPractice);

module.exports = router;
