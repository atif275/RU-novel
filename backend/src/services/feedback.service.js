require('dotenv').config();
const axios = require('axios');

// ── Constants ──────────────────────────────────────────────────────────────────
const GROQ_API_URL     = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL       = 'llama-3.1-8b-instant';
const MAX_TEXT_LENGTH  = 3000; // chars — if longer, we truncate for feedback
const MAX_TOKENS       = 800;  // enough for structured JSON feedback

// ── Prompt ─────────────────────────────────────────────────────────────────────
const FEEDBACK_PROMPT = `You are an expert novel editor and literary analyst.
Analyze the following chapter and provide structured feedback.
Focus on:
1. Pacing:
- Is the story too fast, too slow, or balanced?
- Are there unnecessary sections or rushed moments?
2. Readability:
- Is the text easy to read and understand?
- Sentence clarity, flow, and structure
3. Engagement:
- How engaging is the chapter?
- Does it maintain reader interest?
- Emotional impact
4. Suggestions:
- Give 3-5 actionable improvements
5. Scoring:
- Give scores out of 10 for: pacing, readability, engagement

IMPORTANT:
- Be concise but insightful
- Be constructive (not harsh)
- Output ONLY valid JSON (no markdown, no extra text, no backticks)

Format:
{
  "pacing": "...",
  "readability": "...",
  "engagement": "...",
  "suggestions": ["...", "...", "..."],
  "score": {
    "pacing": 0,
    "readability": 0,
    "engagement": 0
  }
}

Chapter:
`;

// ── Helpers ────────────────────────────────────────────────────────────────────
function stripHtml(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function groqHeaders() {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('GROQ_API_KEY is not set in environment variables.');
  return {
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
  };
}

// ── Groq call with retry ───────────────────────────────────────────────────────
async function callGroq(prompt, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await axios.post(
        GROQ_API_URL,
        {
          model: GROQ_MODEL,
          max_tokens: MAX_TOKENS,
          temperature: 0.3, // lower = more consistent JSON output
          messages: [
            { role: 'user', content: prompt },
          ],
        },
        { headers: groqHeaders() }
      );
      return response.data.choices[0]?.message?.content?.trim() ?? '';
    } catch (err) {
      const isRateLimit = err?.response?.data?.error?.code === 'rate_limit_exceeded';
      if (isRateLimit && attempt < retries) {
        const waitMs = attempt * 8000;
        console.log(`[Feedback] Rate limit. Waiting ${waitMs / 1000}s... (attempt ${attempt}/${retries})`);
        await new Promise(r => setTimeout(r, waitMs));
      } else {
        throw err;
      }
    }
  }
}

// ── Safe JSON parser ───────────────────────────────────────────────────────────
function parseGroqJson(rawText) {
  // Strip markdown code fences if model adds them
  const cleaned = rawText
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  // Find first { ... } block in case of any leading text
  const start = cleaned.indexOf('{');
  const end   = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) {
    throw new Error('No valid JSON object found in Groq response.');
  }

  return JSON.parse(cleaned.slice(start, end + 1));
}

// ── Main export ────────────────────────────────────────────────────────────────
/**
 * Generates structured AI feedback for a chapter.
 *
 * @param {string} content - Raw chapter text (may contain HTML)
 * @returns {Promise<Object>} - Parsed feedback object
 */
async function generateFeedback(content) {
  // 1. Strip HTML tags
  let text = stripHtml(content.trim());
  console.log(`[Feedback] Text length after stripping HTML: ${text.length} chars`);

  // 2. Truncate if too long (keeps within token limits)
  if (text.length > MAX_TEXT_LENGTH) {
    text = text.slice(0, MAX_TEXT_LENGTH) + '...';
    console.log(`[Feedback] Text truncated to ${MAX_TEXT_LENGTH} chars`);
  }

  // 3. Build prompt
  const prompt = FEEDBACK_PROMPT + text;

  // 4. Call Groq
  console.log('[Feedback] Calling Groq API...');
  const rawResponse = await callGroq(prompt);
  console.log('[Feedback] RAW AI RESPONSE:\n', rawResponse);

  // 5. Parse JSON safely
  const parsed = parseGroqJson(rawResponse);

  // 6. Validate expected fields
  const required = ['pacing', 'readability', 'engagement', 'suggestions', 'score'];
  for (const field of required) {
    if (!(field in parsed)) {
      throw new Error(`Missing field "${field}" in Groq feedback response.`);
    }
  }

  return parsed;
}

module.exports = { generateFeedback };
