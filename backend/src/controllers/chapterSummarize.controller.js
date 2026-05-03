const mongoose                          = require('mongoose');
const BookThread                         = require('../models/BookThread');
const { generateSummary, streamSummary } = require('../services/summarize.service');

/**
 * POST /api/chapters/:chapterId/summarize
 * POST /api/chapters/:chapterId/summarize?stream=true   ← SSE mode
 *
 * Returns: { summary: string, cached: boolean }
 *
 * Since chapters are EMBEDDED inside BookThread documents, we query by
 * chapter subdocument _id using: BookThread.findOne({ 'chapters._id': id })
 */
async function summarizeChapter(req, res) {
  const { chapterId } = req.params;
  const useStream     = req.query.stream === 'true';

  // ── 1. Validate ObjectId format ────────────────────────────────────────────
  if (!mongoose.Types.ObjectId.isValid(chapterId)) {
    return res.status(400).json({ error: 'Invalid chapterId format.' });
  }

  // ── 2. Find the book containing this chapter ───────────────────────────────
  let book;
  try {
    book = await BookThread.findOne(
      { 'chapters._id': chapterId },
      // Project only the matching chapter to keep the payload small
      { 'chapters.$': 1 }
    );
  } catch (err) {
    console.error('[summarizeChapter] DB query error:', err);
    return res.status(500).json({ error: 'Database error.' });
  }

  if (!book) {
    return res.status(404).json({ error: 'Chapter not found.' });
  }

  const chapter = book.chapters[0]; // positional $ projection gives us exactly one

  if (!chapter.content || chapter.content.trim().length === 0) {
    return res.status(422).json({ error: 'Chapter has no content to summarize.' });
  }

  // ── 3. Return cached summary if it already exists ──────────────────────────
  if (chapter.summary) {
    if (useStream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      res.write(`data: ${JSON.stringify({ delta: chapter.summary })}\n\n`);
      res.write(`data: ${JSON.stringify({ done: true, cached: true })}\n\n`);
      return res.end();
    }
    return res.status(200).json({ summary: chapter.summary, cached: true });
  }

  // ── 4. Generate summary via Groq ───────────────────────────────────────────
  try {
    let summary;

    if (useStream) {
      // ── Streaming path ────────────────────────────────────────────────────
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      summary = await streamSummary(chapter.content, res);

      // Persist after stream completes
      await BookThread.updateOne(
        { 'chapters._id': chapterId },
        { $set: { 'chapters.$.summary': summary } }
      );

      res.write(`data: ${JSON.stringify({ done: true, cached: false })}\n\n`);
      return res.end();
    }

    // ── Standard JSON path ────────────────────────────────────────────────
    summary = await generateSummary(chapter.content);

    await BookThread.updateOne(
      { 'chapters._id': chapterId },
      { $set: { 'chapters.$.summary': summary } }
    );

    return res.status(200).json({ summary, cached: false });

  } catch (err) {
    console.error('[summarizeChapter] Groq API error:', err?.response?.data || err.message);

    const payload = {
      error: 'Failed to generate summary. Please try again later.',
      ...(process.env.NODE_ENV === 'development' && {
        details: err?.response?.data || err.message,
      }),
    };

    if (useStream) {
      if (!res.headersSent) {
        res.setHeader('Content-Type', 'text/event-stream');
      }
      res.write(`data: ${JSON.stringify({ error: payload.error })}\n\n`);
      return res.end();
    }

    return res.status(502).json(payload);
  }
}

/**
 * DELETE /api/chapters/:chapterId/summarize
 * Clears a cached summary so it gets regenerated on next request.
 */
async function clearSummary(req, res) {
  const { chapterId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(chapterId)) {
    return res.status(400).json({ error: 'Invalid chapterId format.' });
  }

  const result = await BookThread.updateOne(
    { 'chapters._id': chapterId },
    { $set: { 'chapters.$.summary': null } }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({ error: 'Chapter not found.' });
  }

  return res.status(200).json({ message: 'Summary cleared. It will be regenerated on next request.' });
}

module.exports = { summarizeChapter, clearSummary };
