
const { ai } = require("./gemini");

async function askHardwareQuestion(question, hardware) {
  const isDemo = hardware.source === "demo";

  const hardwareContext = isDemo
    ? `
IMPORTANT: DEMO MODE
The following hardware specifications are SAMPLE DATA.
They do NOT represent the user's actual computer.
Never describe these specifications as the user's real or detected hardware.
Always clarify that your analysis is based on sample/demo hardware data.
`
    : `
IMPORTANT: WINDOWS HARDWARE MODE
The following information was detected from the user's Windows computer.
Use only the supplied hardware information.
`;

  const prompt = `
You are an expert AI hardware assistant.

${hardwareContext}

Hardware Information:
${JSON.stringify(hardware, null, 2)}

User Question:
${question}

Rules:
- Answer based on the provided hardware information.
- In demo mode, clearly identify the information as sample/demo data.
- Never claim demo hardware belongs to the user's actual computer.
- Explain technical terms in simple English.
- Give practical examples where useful.
- Do not invent hardware specifications.
- Be honest about hardware limitations.
- Distinguish local AI execution from cloud-based AI APIs.
- Do not recommend hardware upgrades without verified compatibility.
- If information is missing, clearly say so.
- Keep the answer clear, accurate and helpful.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response.");
    }

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);

    if (error.status === 503) {
      throw new Error(
        "AI service is temporarily busy. Please try again in a few moments."
      );
    }

    if (error.status === 429) {
      throw new Error(
        "AI request limit reached. Please wait before trying again."
      );
    }

    if (error.status === 401 || error.status === 403) {
      throw new Error(
        "AI service authentication failed. Please check the API configuration."
      );
    }

    throw new Error(
      "Unable to get an AI response right now. Please try again later."
    );
  }
}

module.exports = { askHardwareQuestion };
