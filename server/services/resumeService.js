
const { PDFParse } = require("pdf-parse");

const SKILL_KEYWORDS = [
  "javascript",
  "typescript",
  "python",
  "java",
  "c++",
  "react",
  "node.js",
  "express",
  "mongodb",
  "mongoose",
  "sql",
  "mysql",
  "postgresql",
  "html",
  "css",
  "tailwind",
  "bootstrap",
  "redux",
  "next.js",
  "fastapi",
  "django",
  "git",
  "github",
  "docker",
  "aws",
  "azure",
  "machine learning",
  "deep learning",
  "artificial intelligence",
  "rest api",
  "graphql",
  "firebase",
  "redis",
  "figma",
  "pandas",
  "numpy",
  "scikit-learn",
];

const ACTION_VERBS = [
  "developed",
  "created",
  "built",
  "designed",
  "implemented",
  "managed",
  "improved",
  "optimized",
  "achieved",
  "led",
  "automated",
  "deployed",
  "integrated",
  "maintained",
  "engineered",
];

async function extractPdfText(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error("A valid PDF file is required.");
  }

  if (buffer.subarray(0, 5).toString() !== "%PDF-") {
    throw new Error("Invalid PDF file.");
  }

  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();

    const text = result.text
      .replace(/\r/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (!text || text.length < 30) {
      throw new Error(
        "No readable text found. This PDF may be scanned or image-based."
      );
    }

    return text;
  } finally {
    await parser.destroy();
  }
}

function extractSkills(text) {
  const normalizedText = text.toLowerCase();

  return SKILL_KEYWORDS.filter((skill) => {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const pattern = new RegExp(
      `(^|[^a-z0-9+#.])${escaped}($|[^a-z0-9+#.])`,
      "i"
    );

    return pattern.test(normalizedText);
  });
}

function calculateATSScore(text, skills) {
  const normalizedText = text.toLowerCase();

  const hasEmail =
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);

  const hasPhone =
    /(\+?\d[\d\s().-]{7,}\d)/.test(text);

  const hasLinkedIn = /linkedin\.com/i.test(text);
  const hasGitHub = /github\.com/i.test(text);

  const hasSummary =
    /\b(summary|professional summary|career objective|objective|profile)\b/i.test(text);

  const hasProjects = /\b(projects?|personal projects)\b/i.test(text);

  const hasExperience =
    /\b(experience|work experience|internship|employment|professional experience)\b/i.test(text);

  const hasEducation = /\b(education|academic background|qualification)\b/i.test(text);

  const hasCertifications =
    /\b(certifications?|certificates?|courses|training)\b/i.test(text);

  const hasDegree =
    /\b(bachelor|b\.?e\.?|b\.?tech|master|m\.?tech|bca|mca|degree|diploma|university|college)\b/i.test(text);

  const hasNumbers =
    /\b\d+\s*%|\b\d+\+|\b\d{4}\b/.test(text);

  const actionVerbsFound = ACTION_VERBS.filter((verb) =>
    normalizedText.includes(verb)
  );

  // 25 points: Content quality
  const breakdown = {
    content: 0,
    skills: 0,
    experience: 0,
    education: 0,
    formatting: 0,
  };

  breakdown.content =
    (hasSummary ? 5 : 0) +
    (hasProjects ? 8 : 0) +
    (hasExperience ? 7 : 0) +
    (hasCertifications ? 5 : 0);

  // 25 points: Technical skills
  breakdown.skills = Math.min(skills.length * 2, 25);

  // 20 points: Experience and achievements
  breakdown.experience =
    Math.min(actionVerbsFound.length * 2, 10) +
    (hasExperience ? 5 : 0) +
    (hasNumbers ? 5 : 0);

  // 15 points: Education
  breakdown.education =
    (hasEducation ? 8 : 0) +
    (hasDegree ? 5 : 0) +
    (/\b(20\d{2})\b/.test(text) ? 2 : 0);

  // 15 points: Contact and formatting checks
  breakdown.formatting =
    (hasEmail ? 5 : 0) +
    (hasPhone ? 4 : 0) +
    (hasLinkedIn ? 2 : 0) +
    (hasGitHub ? 2 : 0) +
    (text.length >= 500 ? 2 : text.length >= 200 ? 1 : 0);

  const score = Object.values(breakdown).reduce(
    (total, value) => total + value,
    0
  );

  const suggestions = [];

  if (!hasEmail) {
    suggestions.push("Add a professional email address to your resume.");
  }

  if (!hasPhone) {
    suggestions.push("Include a valid contact phone number.");
  }

  if (!hasSummary) {
    suggestions.push("Add a professional summary or career objective.");
  }

  if (!hasProjects) {
    suggestions.push("Add a Projects section describing your practical work.");
  }

  if (!hasExperience) {
    suggestions.push(
      "Add an Experience or Internship section. If you are a student, highlight relevant practical projects."
    );
  }

  if (!hasCertifications) {
    suggestions.push(
      "Include relevant certifications, courses, or technical training."
    );
  }

  if (skills.length < 8) {
    suggestions.push(
      "Include more relevant technical skills that match your target job."
    );
  }

  if (actionVerbsFound.length < 4) {
    suggestions.push(
      "Use action verbs such as Developed, Built, Implemented, and Optimized to describe your work."
    );
  }

  if (!hasNumbers) {
    suggestions.push(
      "Add measurable results, project statistics, or achievements where possible."
    );
  }

  if (!hasEducation || !hasDegree) {
    suggestions.push(
      "Make your Education section clear and include your degree, institution, and relevant dates."
    );
  }

  if (!hasLinkedIn) {
    suggestions.push("Add your LinkedIn profile URL.");
  }

  if (!hasGitHub) {
    suggestions.push("Add your GitHub profile URL to showcase your projects.");
  }

  const checks = [
    {
      name: "Content",
      score: breakdown.content,
      maxScore: 25,
    },
    {
      name: "Technical Skills",
      score: breakdown.skills,
      maxScore: 25,
    },
    {
      name: "Experience",
      score: breakdown.experience,
      maxScore: 20,
    },
    {
      name: "Education",
      score: breakdown.education,
      maxScore: 15,
    },
    {
      name: "Formatting",
      score: breakdown.formatting,
      maxScore: 15,
    },
  ];

  return {
    score,
    breakdown,
    checks,
    suggestions,
    summary:
      score >= 80
        ? "Strong resume structure. Some improvements may still help."
        : score >= 60
        ? "Good start, but several improvements are recommended."
        : "Your resume needs improvement in multiple areas.",
  };
}

async function analyzeResume(buffer) {
  const extractedText = await extractPdfText(buffer);

  const skills = extractSkills(extractedText);

  const atsAnalysis = calculateATSScore(extractedText, skills);

  return {
    extractedText,
    skills,
    atsScore: atsAnalysis.score,
    atsAnalysis,
  };
}

module.exports = {
  extractPdfText,
  extractSkills,
  calculateATSScore,
  analyzeResume,
};
