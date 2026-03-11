const Resume = require('../models/Resume');
const { extractTextFromPDF } = require('../utils/pdfParser');
const { parseResumeWithAI } = require('../utils/openai');

// @route POST /api/resume/upload
// Stream-based upload via multer memoryStorage - no disk I/O
const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

    // Extract text from PDF buffer (stream-based)
    const rawText = await extractTextFromPDF(req.file.buffer);

    // Parse resume using OpenAI
    const parsed = await parseResumeWithAI(rawText);

    // Save or update resume for this user
    let resume = await Resume.findOne({ user: req.user._id });

    if (resume) {
      // Track upload history
      resume.uploadHistory.push({ filename: req.file.originalname });
      resume.filename = req.file.originalname;
      resume.rawText = rawText;
      resume.parsed = parsed;
      await resume.save();
    } else {
      resume = await Resume.create({
        user: req.user._id,
        filename: req.file.originalname,
        rawText,
        parsed,
        uploadHistory: [{ filename: req.file.originalname }]
      });
    }

    res.status(201).json({
      success: true,
      message: 'Resume uploaded and parsed successfully',
      resume: {
        id: resume._id,
        filename: resume.filename,
        parsed: resume.parsed,
        uploadedAt: resume.updatedAt
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/resume/me
const getMyResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user._id }).select('-rawText');
    if (!resume) return res.status(404).json({ success: false, message: 'No resume uploaded yet' });
    res.json({ success: true, resume });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route DELETE /api/resume/me
const deleteResume = async (req, res) => {
  try {
    await Resume.findOneAndDelete({ user: req.user._id });
    res.json({ success: true, message: 'Resume deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { uploadResume, getMyResume, deleteResume };
