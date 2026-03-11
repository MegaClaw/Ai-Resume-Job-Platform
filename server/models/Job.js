const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String },
  type: { type: String, enum: ['full-time', 'part-time', 'contract', 'internship'], default: 'full-time' },
  description: { type: String, required: true },
  requirements: [String],
  skills: [String],
  experienceLevel: { type: String, enum: ['junior', 'mid', 'senior', 'lead'], default: 'mid' },
  salary: { min: Number, max: Number, currency: { type: String, default: 'USD' } },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Indexes for fast filtering
jobSchema.index({ title: 'text', description: 'text', skills: 1 });
jobSchema.index({ isActive: 1, experienceLevel: 1 });

module.exports = mongoose.model('Job', jobSchema);
