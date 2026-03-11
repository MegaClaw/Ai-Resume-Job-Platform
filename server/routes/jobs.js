const express = require('express');
const router = express.Router();
const { getJobs, getJob, createJob, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');
const { jobRules, validate } = require('../middleware/validator');

router.get('/', getJobs);
router.get('/:id', getJob);
router.post('/', protect, authorize('recruiter'), jobRules, validate, createJob);
router.put('/:id', protect, authorize('recruiter'), updateJob);
router.delete('/:id', protect, authorize('recruiter'), deleteJob);

module.exports = router;
