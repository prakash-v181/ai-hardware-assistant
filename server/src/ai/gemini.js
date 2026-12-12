
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

// Check whether the API key exists
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing. Check your .env file.");
}

// Initialize Gemini AI client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Export AI client
module.exports = { ai };
