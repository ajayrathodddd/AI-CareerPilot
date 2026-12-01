
const fs = require("fs/promises");
const path = require("path");

const Resume = require("../models/Resume");
const { analyzeResume } = require("../services/resumeService");

exports.uploadResume = async (req, res) => {
  let uploadedFilePath = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        detail: "Please upload a PDF resume.",
      });
    }

    uploadedFilePath = req.file.path;

    const fileBuffer = await fs.readFile(uploadedFilePath);

    // Extract PDF text and perform ATS analysis.
    const analysis = await analyzeResume(fileBuffer);

    // Save resume and analysis in MongoDB.
    const resume = await Resume.create({
      user: req.user.id,
      originalFilename: req.file.originalname,
      storedFilename: req.file.filename,
      filePath: path.relative(
        path.join(__dirname, ".."),
        uploadedFilePath
      ),
      extractedText: analysis.extractedText,
      skills: analysis.skills,
      atsScore: analysis.atsScore,
      atsAnalysis: analysis.atsAnalysis,
      fileSize: req.file.size,
      status: "analyzed",
    });

    return res.status(201).json({
      success: true,
      message: "Resume uploaded and analyzed successfully.",
      filename: req.file.originalname,
      resume_id: resume._id,
      ats_analysis: {
        ...analysis.atsAnalysis,
        score: analysis.atsScore,
      },
      skills_analysis: {
        skills: analysis.skills,
        total_skills: analysis.skills.length,
      },
    });
  } catch (error) {
    console.error("Resume upload error:", error.message);

    if (uploadedFilePath) {
      await fs.unlink(uploadedFilePath).catch(() => {});
    }

    return res.status(500).json({
      success: false,
      detail: error.message || "Resume upload and analysis failed.",
    });
  }
};
