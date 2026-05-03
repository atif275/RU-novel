const mongoose = require('mongoose');

// ── Chapter subdocument schema ─────────────────────────────────────────────────
// 'summary' is null until generated; a string value means it's already cached.
const chapterSchema = new mongoose.Schema({
  title:     { type: String, default: '' },
  content:   { type: String, default: '' },
  summary:   { type: String, default: null }, // AI-generated summary
  // ── AI Feedback ──────────────────────────────────────────────────────────────
  feedback: {
    pacing:       { type: String, default: null },
    readability:  { type: String, default: null },
    engagement:   { type: String, default: null },
    suggestions:  { type: [String], default: [] },
    score: {
      pacing:       { type: Number, default: null },
      readability:  { type: Number, default: null },
      engagement:   { type: Number, default: null },
    },
  },
  feedbackGeneratedAt: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
});

// ── BookThread schema ──────────────────────────────────────────────────────────
const BookThreadSchema = new mongoose.Schema({
  title: { type: String, unique: true },
  url:   { type: String, default: '' },
  image: { type: String, default: '' },
  tags:  { type: [String], default: [] },
  stats: {
    followers:      { type: Number, default: 0 },
    ratingCount:    { type: Number, default: 0 },
    rating: {
      overall:   { type: String, default: '0' },
      style:     { type: String, default: '' },
      story:     { type: String, default: '' },
      grammar:   { type: String, default: '' },
      character: { type: String, default: '' },
    },
    pages:          { type: String, default: '0' },
    views:          { type: Number, default: '0' },
    chapters:       { type: String, default: '0' },
    updatedDate:    { type: Date,   default: Date.now },
    reviewsCount:   { type: Number, default: 0 },
    followersCount: { type: Number, default: 0 },
  },
  description:    { type: String,  default: '' },
  genres:         { type: [String], default: [] },
  warnings:       { type: [String], default: [] },
  ownershipProof: { type: Boolean, default: false },
  manualRelease:  { type: Boolean, default: false },
  chapters:       { type: [chapterSchema], default: [] }, // ← uses named schema above
  author:         { type: String, default: '' },
  synopsis:       { type: String, default: '' },
  ratings: [
    {
      user:   { type: mongoose.Schema.Types.ObjectId, ref: 'UserDB' },
      rating: { type: Number, required: true },
    },
  ],
});

module.exports = mongoose.model('BookThread', BookThreadSchema);