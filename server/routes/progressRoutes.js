
const express = require("express");
const router = express.Router();

const {
  getProgress,
  saveProgress,
  deleteProgress,
} = require("../controllers/progressController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", getProgress);
router.post("/save", saveProgress);
router.delete("/:skill", deleteProgress);

module.exports = router;
