const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filename: { type: String, required: true },
  rawText: { type: String, required: true },
  parsed: {
    name: String,
    email: String,
    phone: String,
    skills: [String],
    experience: [{
      company: String,
      role: String,
      duration: String,
      description: String
    }],
    education: [{
      institution: String,
      degree: String,
      year: String
    }],
    summary: String,
    totalExperienceYears: Number,
  },
  uploadHistory: [{
    uploadedAt: { type: Date, default: Date.now },
    filename: String
  }]
}, { timestamps: true });

// Index for fast user lookups
resumeSchema.index({ user: 1 });

module.exports = mongoose.model('Resume', resumeSchema);
