
const LearningProgress = require("../models/LearningProgress");

// Get learning progress for the logged-in user
exports.getProgress = async (req, res) => {
  try {
    const progress = await LearningProgress.find({
      user: req.user.id,
    }).sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      progress,
    });
  } catch (error) {
    console.error("Get progress error:", error.message);

    return res.status(500).json({
      success: false,
      detail: "Unable to retrieve learning progress.",
    });
  }
};

// Save or update learning progress
exports.saveProgress = async (req, res) => {
  try {
    const {
      skill,
      lesson_index,
      lesson_completed,
      practice_completed,
      quiz_passed,
    } = req.body;

    if (!skill || !skill.trim()) {
      return res.status(400).json({
        success: false,
        detail: "Skill name is required.",
      });
    }

    const progress = await LearningProgress.findOneAndUpdate(
      {
        user: req.user.id,
        skill: skill.trim(),
      },
      {
        $set: {
          lessonIndex: lesson_index ?? 0,
          lessonCompleted: lesson_completed ?? false,
          practiceCompleted: practice_completed ?? false,
          quizPassed: quiz_passed ?? false,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Learning progress saved successfully.",
      progress,
    });
  } catch (error) {
    console.error("Save progress error:", error.message);

    return res.status(500).json({
      success: false,
      detail: "Unable to save learning progress.",
    });
  }
};

// Delete learning progress for one skill
exports.deleteProgress = async (req, res) => {
  try {
    const { skill } = req.params;

    const deleted = await LearningProgress.findOneAndDelete({
      user: req.user.id,
      skill,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        detail: "Learning progress not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Learning progress deleted successfully.",
    });
  } catch (error) {
    console.error("Delete progress error:", error.message);

    return res.status(500).json({
      success: false,
      detail: "Unable to delete learning progress.",
    });
  }
};
