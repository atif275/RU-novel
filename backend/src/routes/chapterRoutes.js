const express = require('express');
const router  = express.Router();
const { summarizeChapter, clearSummary }       = require('../controllers/chapterSummarize.controller');
const { getChapterFeedback, clearFeedback }    = require('../controllers/chapterFeedback.controller');

// ── Summary routes ─────────────────────────────────────────────────────────────
// POST   /api/chapters/:chapterId/summarize
// POST   /api/chapters/:chapterId/summarize?stream=true
router.post('/:chapterId/summarize', summarizeChapter);
router.delete('/:chapterId/summarize', clearSummary);

// ── Feedback routes ────────────────────────────────────────────────────────────
// POST   /api/chapters/:chapterId/feedback  → generate or return cached feedback
// DELETE /api/chapters/:chapterId/feedback  → clear cached feedback
router.post('/:chapterId/feedback', getChapterFeedback);
router.delete('/:chapterId/feedback', clearFeedback);

module.exports = router;
