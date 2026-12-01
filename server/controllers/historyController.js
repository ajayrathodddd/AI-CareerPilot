
const History = require("../models/History");
const Resume = require("../models/Resume");
const JobMatch = require("../models/JobMatch");

// Save a new analysis history record
exports.createHistory = async (req, res) => {
  try {
    const {
      analysis_type,
      title,
      score,
      match_percentage,
      resume_id,
      job_match_id,
      summary,
    } = req.body;

    if (!analysis_type || !title) {
      return res.status(400).json({
        success: false,
        detail: "Analysis type and title are required.",
      });
    }

    const allowedTypes = ["resume", "job_match", "interview", "other"];

    if (!allowedTypes.includes(analysis_type)) {
      return res.status(400).json({
        success: false,
        detail: "Invalid analysis type.",
      });
    }

    let resume = null;
    let jobMatch = null;

    if (resume_id) {
      resume = await Resume.findOne({
        _id: resume_id,
        user: req.user.id,
      });

      if (!resume) {
        return res.status(404).json({
          success: false,
          detail: "Resume not found.",
        });
      }
    }

    if (job_match_id) {
      jobMatch = await JobMatch.findOne({
        _id: job_match_id,
        user: req.user.id,
      });

      if (!jobMatch) {
        return res.status(404).json({
          success: false,
          detail: "Job match not found.",
        });
      }
    }

    const history = await History.create({
      user: req.user.id,
      analysisType: analysis_type,
      title,
      score: score ?? null,
      matchPercentage: match_percentage ?? null,
      resume: resume?._id || null,
      jobMatch: jobMatch?._id || null,
      summary: summary || "",
    });

    return res.status(201).json({
      success: true,
      message: "History saved successfully.",
      history: history,
    });
  } catch (error) {
    console.error("Create history error:", error.message);

    return res.status(500).json({
      success: false,
      detail: "Unable to save analysis history.",
    });
  }
};

// Get only the logged-in user's history
exports.getHistory = async (req, res) => {
  try {
    const history = await History.find({
      user: req.user.id,
    })
      .populate("resume", "originalFilename atsScore")
      .populate("jobMatch", "jobTitle company matchPercentage")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      history,
      total: history.length,
    });
  } catch (error) {
    console.error("Get history error:", error.message);

    return res.status(500).json({
      success: false,
      detail: "Unable to retrieve analysis history.",
    });
  }
};
