// Legacy API service - all AI operations now go through src/services/gemini.js
// using the Google Generative AI SDK directly.

export { askGemini, askGeminiJSON, createChat } from './gemini';
