const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resume: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume', required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  // For custom JD (not a saved job)
  customJobDescription: String,
  customJobTitle: String,
  customCompany: String,

  result: {
    overallScore: { type: Number, min: 0, max: 100 },
    verdict: String,
    summary: String,
    categoryScores: {
      technicalSkills: Number,
      experience: Number,
      education: Number,
      softSkills: Number,
      keywords: Number,
    },
    matchedSkills: [String],
    missingSkills: [String],
    extraSkills: [String],
    strengths: [String],
    gaps: [String],
    suggestions: [{
      type: { type: String, enum: ['add', 'improve', 'highlight'] },
      text: String
    }],
    atsScore: Number,
    keywordDensity: Number,
    experienceYears: String,
    seniorityMatch: String,
  }
}, { timestamps: true });

matchSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Match', matchSchema);
