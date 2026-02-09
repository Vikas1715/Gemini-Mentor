import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI = null;
let model = null;

function getModel() {
  if (!model) {
    if (!API_KEY) {
      throw new Error('VITE_GEMINI_API_KEY is not set. Please add it to your environment variables.');
    }
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  }
  return model;
}

/**
 * Send a prompt to Gemini and return the text response.
 */
export async function askGemini(prompt) {
  const m = getModel();
  const result = await m.generateContent(prompt);
  const response = result.response;
  return response.text();
}

/**
 * Send a prompt and parse the response as JSON.
 * Handles markdown code fences around JSON.
 */
export async function askGeminiJSON(prompt) {
  const text = await askGemini(prompt);
  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.error('Failed to parse Gemini JSON response:', cleaned);
    throw new Error('Failed to parse AI response as JSON. Please try again.');
  }
}

/**
 * Create a chat session for multi-turn conversations (e.g., interview).
 */
export function createChat(systemInstruction) {
  const m = getModel();
  return m.startChat({
    history: [
      {
        role: 'user',
        parts: [{ text: `System instruction: ${systemInstruction}\n\nPlease acknowledge and follow these instructions for the entire conversation.` }],
      },
      {
        role: 'model',
        parts: [{ text: 'Understood. I will follow these instructions throughout our conversation.' }],
      },
    ],
  });
}
