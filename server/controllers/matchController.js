const Resume = require('../models/Resume');
const Job = require('../models/Job');
const Match = require('../models/Match');
const { matchResumeToJob } = require('../utils/openai');
const { sanitize } = require('../middleware/validator');

// @route POST /api/match/analyze
// Match resume against a custom job description (pasted JD)
const analyzeMatch = async (req, res) => {
  try {
    let { jobDescription, jobTitle, company } = req.body;

    // Sanitize all inputs before sending to LLM
    jobDescription = sanitize(jobDescription);
    jobTitle = sanitize(jobTitle || '');
    company = sanitize(company || '');

    // Get the user's resume
    const resume = await Resume.findOne({ user: req.user._id });
    if (!resume) return res.status(404).json({ success: false, message: 'Please upload your resume first' });

    // Run AI matching
    const result = await matchResumeToJob(resume.rawText, jobDescription, jobTitle);

    // Save match to history
    const match = await Match.create({
      user: req.user._id,
      resume: resume._id,
      customJobDescription: jobDescription,
      customJobTitle: jobTitle,
      customCompany: company,
      result
    });

    res.json({ success: true, matchId: match._id, result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/match/job/:jobId
// Match resume against a saved job in the database
const matchWithSavedJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    const resume = await Resume.findOne({ user: req.user._id });
    if (!resume) return res.status(404).json({ success: false, message: 'Please upload your resume first' });

    const result = await matchResumeToJob(resume.rawText, job.description, job.title);

    const match = await Match.create({
      user: req.user._id,
      resume: resume._id,
      job: job._id,
      result
    });

    res.json({ success: true, matchId: match._id, result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/match/history
// Get all past analyses for the logged-in user
const getMatchHistory = async (req, res) => {
  try {
    const matches = await Match.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('job', 'title company')
      .select('-result.suggestions -result.strengths -result.gaps');

    res.json({ success: true, matches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/match/:id
const getMatch = async (req, res) => {
  try {
    const match = await Match.findOne({ _id: req.params.id, user: req.user._id })
      .populate('job', 'title company location');
    if (!match) return res.status(404).json({ success: false, message: 'Match not found' });
    res.json({ success: true, match });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { analyzeMatch, matchWithSavedJob, getMatchHistory, getMatch };
