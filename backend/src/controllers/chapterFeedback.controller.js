const mongoose  = require('mongoose');
const BookThread = require('../models/BookThread');
const Submission = require('../models/Submission');
const { generateFeedback } = require('../services/feedback.service');

// ── Helper: find book containing the chapter (searches both collections) ────────
async function findBookByChapterId(chapterId) {
  let book = await BookThread.findOne(
    { 'chapters._id': chapterId },
    { 'chapters.$': 1 }
  );
  if (book) return { book, model: BookThread };

  book = await Submission.findOne(
    { 'chapters._id': chapterId },
    { 'chapters.$': 1 }
  );
  if (book) return { book, model: Submission };

  return null;
}

// ── Helper: persist feedback back to MongoDB ────────────────────────────────────
async function saveFeedback(Model, chapterId, feedback) {
  await Model.updateOne(
    { 'chapters._id': chapterId },
    {
      $set: {
        'chapters.$.feedback':             feedback,
        'chapters.$.feedbackGeneratedAt':  new Date(),
      },
    }
  );
}

// ── POST /api/chapters/:chapterId/feedback ──────────────────────────────────────
async function getChapterFeedback(req, res) {
  const { chapterId } = req.params;

  // 1. Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(chapterId)) {
    return res.status(400).json({ error: 'Invalid chapterId format.' });
  }

  // 2. Find chapter
  let result;
  try {
    result = await findBookByChapterId(chapterId);
  } catch (err) {
    console.error('[getChapterFeedback] DB error:', err);
    return res.status(500).json({ error: 'Database error.' });
  }

  if (!result) {
    return res.status(404).json({ error: 'Chapter not found.' });
  }

  const { book, model: Model } = result;
  const chapter = book.chapters[0];

  if (!chapter.content || chapter.content.trim().length === 0) {
    return res.status(422).json({ error: 'Chapter has no content to analyze.' });
  }

  // 3. Return cached feedback if it exists
  if (
    chapter.feedback &&
    chapter.feedback.pacing &&
    chapter.feedback.readability &&
    chapter.feedback.engagement
  ) {
    return res.status(200).json({
      feedback: chapter.feedback,
      cached: true,
      generatedAt: chapter.feedbackGeneratedAt,
    });
  }

  // 4. Generate new feedback via Groq
  try {
    const feedback = await generateFeedback(chapter.content);

    // 5. Save to MongoDB
    await saveFeedback(Model, chapterId, feedback);

    return res.status(200).json({
      feedback,
      cached: false,
      generatedAt: new Date(),
    });

  } catch (err) {
    console.error('[getChapterFeedback] Groq error:', err?.response?.data || err.message);

    const payload = {
      error: 'Failed to generate feedback. Please try again later.',
      ...(process.env.NODE_ENV === 'development' && {
        details: err?.response?.data || err.message,
      }),
    };

    return res.status(502).json(payload);
  }
}

// ── DELETE /api/chapters/:chapterId/feedback — clear cached feedback ────────────
async function clearFeedback(req, res) {
  const { chapterId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(chapterId)) {
    return res.status(400).json({ error: 'Invalid chapterId format.' });
  }

  const bt = await BookThread.updateOne(
    { 'chapters._id': chapterId },
    { $set: { 'chapters.$.feedback': null, 'chapters.$.feedbackGeneratedAt': null } }
  );

  if (bt.matchedCount === 0) {
    await Submission.updateOne(
      { 'chapters._id': chapterId },
      { $set: { 'chapters.$.feedback': null, 'chapters.$.feedbackGeneratedAt': null } }
    );
  }

  return res.status(200).json({ message: 'Feedback cleared. It will be regenerated on next request.' });
}

module.exports = { getChapterFeedback, clearFeedback };
