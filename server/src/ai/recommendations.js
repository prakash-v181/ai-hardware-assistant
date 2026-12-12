
const { ai } = require("./gemini");

async function getHardwareRecommendations(hardware) {
  const prompt = `
You are an expert computer hardware assistant.

Analyze the following laptop hardware information:

${JSON.stringify(hardware, null, 2)}

Provide recommendations covering:

1. CPU performance
2. RAM usage and multitasking
3. GPU capabilities
4. Storage health and performance
5. Software development suitability
6. AI and machine learning suitability
7. Practical ways to improve performance

Rules:
- Use the actual hardware information provided.
- Do not invent hardware specifications.
- Explain technical terms in simple English.
- Give practical recommendations.
- Mention limitations honestly.

Additional accuracy rules:

- Do not assume integrated GPU memory is dedicated VRAM.
- Clearly distinguish dedicated GPU memory from shared memory.
- Do not recommend hardware upgrades without verified compatibility.
- Do not describe basic JavaScript, React, Node.js, or MERN development as unsuitable.
- Distinguish local AI model execution from cloud-based AI API usage.
- Treat RAM usage as a snapshot that can change over time.
- Do not make unsupported claims about performance.
- Clearly identify missing or unavailable hardware information.


Return a clear, well-organized answer.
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

module.exports = { getHardwareRecommendations };
