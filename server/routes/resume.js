const express = require('express');
const router = express.Router();
const { uploadResume, getMyResume, deleteResume } = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', protect, upload.single('resume'), uploadResume);
router.get('/me', protect, getMyResume);
router.delete('/me', protect, deleteResume);

module.exports = router;
