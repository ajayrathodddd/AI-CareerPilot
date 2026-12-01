
const Resume = require("../models/Resume");
const JobMatch = require("../models/JobMatch");
const { matchJob } = require("../services/jobMatchService");

exports.matchJob = async (req, res) => {
  try {
    const { resume_id, job_description, job_title, company } = req.body;

    if (!resume_id || !job_description?.trim()) {
      return res.status(400).json({
        success: false,
        detail: "Resume ID and job description are required.",
      });
    }

    const resume = await Resume.findOne({
      _id: resume_id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        detail: "Resume not found.",
      });
    }

    const result = matchJob(resume.skills, job_description);

    const savedMatch = await JobMatch.create({
      user: req.user.id,
      resume: resume._id,
      jobTitle: job_title || "Untitled Position",
      company: company || "",
      jobDescription: job_description,
      matchedSkills: result.matched_skills,
      missingSkills: result.missing_skills,
      matchPercentage: result.match_percentage,
      matchResult: result,
    });

    return res.status(200).json({
      success: true,
      match_id: savedMatch._id,
      match_result: result,
    });
  } catch (error) {
    console.error("Job matching error:", error.message);

    return res.status(500).json({
      success: false,
      detail: error.message || "Job matching failed.",
    });
  }
};
