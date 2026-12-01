
const express = require("express");
const router = express.Router();

const {
  createHistory,
  getHistory,
} = require("../controllers/historyController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", createHistory);
router.get("/", getHistory);

module.exports = router;
