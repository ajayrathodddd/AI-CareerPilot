
const { extractSkills } = require("./resumeService");

function matchJob(resumeSkills, jobDescription) {
  if (!Array.isArray(resumeSkills) || !jobDescription?.trim()) {
    throw new Error("Resume skills and job description are required.");
  }

  const normalizedResumeSkills = resumeSkills.map((skill) =>
    skill.toLowerCase().trim()
  );

  const requiredSkills = extractSkills(jobDescription);

  const matchedSkills = requiredSkills.filter((skill) =>
    normalizedResumeSkills.includes(skill)
  );

  const missingSkills = requiredSkills.filter(
    (skill) => !normalizedResumeSkills.includes(skill)
  );

  const matchPercentage =
    requiredSkills.length > 0
      ? Math.round(
          (matchedSkills.length / requiredSkills.length) * 100
        )
      : 0;

  let recommendation;

  if (matchPercentage >= 80) {
    recommendation = "Excellent match";
  } else if (matchPercentage >= 60) {
    recommendation = "Good match";
  } else if (matchPercentage >= 40) {
    recommendation = "Moderate match";
  } else {
    recommendation = "Skills improvement recommended";
  }

  return {
    match_percentage: matchPercentage,
    matched_skills: matchedSkills,
    missing_skills: missingSkills,
    total_required_skills: requiredSkills.length,
    total_matched_skills: matchedSkills.length,
    recommendation,
    summary:
      requiredSkills.length === 0
        ? "No recognized technical skills were found in the job description."
        : `Your resume matches ${matchPercentage}% of the recognized technical skills in this job description.`,
  };
}

module.exports = { matchJob };
