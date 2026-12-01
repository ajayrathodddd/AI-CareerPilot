
const mongoose = require("mongoose");

const learningProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    skill: {
      type: String,
      required: true,
      trim: true,
    },

    lessonIndex: {
      type: Number,
      default: 0,
      min: 0,
    },

    lessonCompleted: {
      type: Boolean,
      default: false,
    },

    practiceCompleted: {
      type: Boolean,
      default: false,
    },

    quizPassed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

learningProgressSchema.index(
  { user: 1, skill: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "LearningProgress",
  learningProgressSchema
);
