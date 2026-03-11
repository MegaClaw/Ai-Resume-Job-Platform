const express = require('express');
const router = express.Router();
const { analyzeMatch, matchWithSavedJob, getMatchHistory, getMatch } = require('../controllers/matchController');
const { protect } = require('../middleware/auth');
const { matchRules, validate } = require('../middleware/validator');

router.post('/analyze', protect, matchRules, validate, analyzeMatch);
router.post('/job/:jobId', protect, matchWithSavedJob);
router.get('/history', protect, getMatchHistory);
router.get('/:id', protect, getMatch);

module.exports = router;
