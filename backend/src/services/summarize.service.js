require('dotenv').config();
const axios = require('axios');

const GROQ_API_URL     = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL       = 'llama-3.1-8b-instant';
const CHUNK_SIZE       = 800;
const CHUNK_MAX_TOKENS = 200;
const FINAL_MAX_TOKENS = 200;

const SINGLE_PROMPT = `Summarize this novel chapter clearly. Include main events, key characters, and emotional tone. Keep it under 100 words.`;
const CHUNK_PROMPT  = `Summarize this section briefly. Include main events, characters, and tone. Keep it under 60 words.`;
const MERGE_PROMPT  = `Merge these partial summaries into one flowing paragraph under 100 words.`;

function stripHtml(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function groqHeaders() {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('GROQ_API_KEY is not set in environment variables.');
  return { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' };
}

async function callGroq(systemPrompt, userContent, maxTokens, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await axios.post(
        GROQ_API_URL,
        { model: GROQ_MODEL, max_tokens: maxTokens,
          messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userContent }] },
        { headers: groqHeaders() }
      );
      return response.data.choices[0]?.message?.content?.trim() ?? '';
    } catch (err) {
      const isRateLimit = err?.response?.data?.error?.code === 'rate_limit_exceeded';
      if (isRateLimit && attempt < retries) {
        const waitMs = attempt * 8000;
        console.log(`[Groq] Rate limit. Waiting ${waitMs/1000}s... (attempt ${attempt}/${retries})`);
        await new Promise(r => setTimeout(r, waitMs));
      } else {
        throw err;
      }
    }
  }
}

function splitIntoChunks(text, size = CHUNK_SIZE) {
  const chunks = [];
  for (let i = 0; i < text.length; i += size) chunks.push(text.slice(i, i + size));
  return chunks;
}

async function generateSummary(content) {
  const text = stripHtml(content.trim());
  console.log(`[Groq] Stripped text length: ${text.length} chars`);

  if (text.length <= CHUNK_SIZE) {
    return callGroq(SINGLE_PROMPT, text, FINAL_MAX_TOKENS);
  }

  const chunks = splitIntoChunks(text);
  console.log(`[Groq] Processing ${chunks.length} chunks sequentially...`);

  // Sequential — NOT parallel — to avoid rate limit
  const chunkSummaries = [];
  for (let i = 0; i < chunks.length; i++) {
    console.log(`[Groq] Chunk ${i + 1}/${chunks.length}`);
    const summary = await callGroq(
      CHUNK_PROMPT,
      `[Section ${i + 1} of ${chunks.length}]\n\n${chunks[i]}`,
      CHUNK_MAX_TOKENS
    );
    chunkSummaries.push(summary);
    if (i < chunks.length - 1) {
      await new Promise(r => setTimeout(r, 3000)); // 3s delay between chunks
    }
  }

  if (chunkSummaries.length === 1) return chunkSummaries[0];

  const combined = chunkSummaries.map((s, i) => `[Part ${i + 1}]: ${s}`).join('\n\n');
  return callGroq(MERGE_PROMPT, combined, FINAL_MAX_TOKENS);
}

async function streamSummary(content, res) {
  const text = stripHtml(content.trim());
  let systemPrompt = SINGLE_PROMPT;
  let userContent  = text;

  if (text.length > CHUNK_SIZE) {
    const chunks = splitIntoChunks(text);
    const chunkSummaries = [];
    for (let i = 0; i < chunks.length; i++) {
      const summary = await callGroq(CHUNK_PROMPT, `[Section ${i + 1} of ${chunks.length}]\n\n${chunks[i]}`, CHUNK_MAX_TOKENS);
      chunkSummaries.push(summary);
      if (i < chunks.length - 1) await new Promise(r => setTimeout(r, 3000));
    }
    systemPrompt = MERGE_PROMPT;
    userContent  = chunkSummaries.map((s, i) => `[Part ${i + 1}]: ${s}`).join('\n\n');
  }

  const response = await axios.post(
    GROQ_API_URL,
    { model: GROQ_MODEL, max_tokens: FINAL_MAX_TOKENS, stream: true,
      messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userContent }] },
    { headers: groqHeaders(), responseType: 'stream' }
  );

  let fullSummary = '';
  await new Promise((resolve, reject) => {
    response.data.on('data', (rawChunk) => {
      const lines = rawChunk.toString().split('\n').filter(Boolean);
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const payload = line.replace('data: ', '').trim();
        if (payload === '[DONE]') { resolve(); return; }
        try {
          const delta = JSON.parse(payload).choices?.[0]?.delta?.content ?? '';
          if (delta) { fullSummary += delta; res.write(`data: ${JSON.stringify({ delta })}\n\n`); }
        } catch { /* skip */ }
      }
    });
    response.data.on('end', resolve);
    response.data.on('error', reject);
  });

  return fullSummary;
}

module.exports = { generateSummary, streamSummary };