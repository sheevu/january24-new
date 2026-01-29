import { GoogleGenAI } from '@google/genai';
import type { Personality } from '../types';
import { getSystemInstruction } from '../services/systemInstruction';

const CHAT_MODEL = 'gemini-2.5-flash-preview-09-2025';
const MAX_RETRIES = 5;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const withRetry = async <T>(fn: () => Promise<T>, retries = MAX_RETRIES): Promise<T> => {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt >= retries) break;
      const delay = 400 * Math.pow(2, attempt) + Math.random() * 250;
      await sleep(delay);
    }
  }
  throw lastError;
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'Missing GEMINI_API_KEY' });
    return;
  }

  const { prompt, personality } = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim()) {
    res.status(400).json({ error: 'Prompt is required' });
    return;
  }

  const safePersonality = (typeof personality === 'string' ? personality : 'balanced') as Personality;
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await withRetry(() => ai.models.generateContent({
      model: CHAT_MODEL,
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(safePersonality),
      },
    }));
    res.status(200).json({ text: response.text || '' });
  } catch (error) {
    console.error('Gemini API error:', error);
    res.status(500).json({ error: 'Gemini API error' });
  }
}
