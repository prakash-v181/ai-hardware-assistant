
require("dotenv").config();

const { ai } = require("./src/ai/gemini");

async function testGemini() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Explain what RAM does in a computer in 2 simple sentences.",
    });

    console.log("Gemini API Response:");
    console.log(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error.message);
  }
}

testGemini();
