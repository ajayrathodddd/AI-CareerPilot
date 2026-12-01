

const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    analysisType: {
      type: String,
      enum: ["resume", "job_match", "interview", "other"],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    score: {
      type: Number,
      default: null,
    },

    matchPercentage: {
      type: Number,
      default: null,
    },

    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      default: null,
    },

    jobMatch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobMatch",
      default: null,
    },

    summary: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("History", historySchema);
