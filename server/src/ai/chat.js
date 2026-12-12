
const { ai } = require("./gemini");

async function askHardwareQuestion(question, hardware) {
  const prompt = `
You are an expert AI laptop hardware assistant.

Answer the user's question using the actual laptop hardware information below.

Laptop Hardware:
${JSON.stringify(hardware, null, 2)}

User Question:
${question}

Rules:
- Answer based on the provided hardware information.
- Explain technical terms in simple English.
- Give practical examples where useful.
- Do not invent hardware specifications.
- Be honest about hardware limitations.
- Distinguish local AI execution from cloud-based AI APIs.
- Do not recommend hardware upgrades without verified compatibility.
- If information is missing, clearly say so.
- Keep the answer clear and helpful.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty response.");
  }

  return response.text;
}

module.exports = { askHardwareQuestion };
