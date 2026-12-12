
const express = require("express");
const { getCpuInfo } = require("./hardware/cpu");
const { getRamInfo } = require("./hardware/ram");
const { getGpuInfo } = require("./hardware/gpu");
const { getStorageInfo } = require("./hardware/storage");
const { getSystemInfo } = require("./hardware/system");
const {
  getHardwareRecommendations,
} = require("./ai/recommendations");
const {
  askHardwareQuestion,
} = require("./ai/chat");
const cors = require("cors");


const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Hardware Assistant API is running",
    status: "OK",
  });
});

// CPU information API
app.get("/api/hardware/cpu", async (req, res) => {
  try {
    const cpu = await getCpuInfo();

    res.status(200).json({
      success: true,
      data: cpu,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// RAM information API
app.get("/api/hardware/ram", async (req, res) => {
  try {
    const ram = await getRamInfo();

    res.status(200).json({
      success: true,
      data: ram,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// GPU information API
app.get("/api/hardware/gpu", async (req, res) => {
  try {
    const gpu = await getGpuInfo();

    res.status(200).json({
      success: true,
      data: gpu,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});



// Storage information API
app.get("/api/hardware/storage", async (req, res) => {
  try {
    const storage = await getStorageInfo();

    res.status(200).json({
      success: true,
      data: storage,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// System information API
app.get("/api/hardware/system", async (req, res) => {
  try {
    const system = await getSystemInfo();

    res.status(200).json({
      success: true,
      data: system,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});





async function collectSafely(collector) {
  try {
    return {
      status: "success",
      data: await collector(),
    };
  } catch (error) {
    return {
      status: "error",
      message: error.message,
    };
  }
}

// Combined hardware information API
app.get("/api/hardware", async (req, res) => {
  const cpu = await collectSafely(getCpuInfo);
  const ram = await collectSafely(getRamInfo);
  const gpu = await collectSafely(getGpuInfo);
  const storage = await collectSafely(getStorageInfo);
  const system = await collectSafely(getSystemInfo);

  const results = { cpu, ram, gpu, storage, system };

  const success = Object.values(results).every(
    (item) => item.status === "success"
  );

  res.status(200).json({
    success,
    data: results,
  });
});





// AI Hardware Recommendations API
app.get("/api/ai/recommendations", async (req, res) => {
  try {
    // Collect hardware information sequentially
    const cpu = await getCpuInfo();
    const ram = await getRamInfo();
    const gpu = await getGpuInfo();
    const storage = await getStorageInfo();
    const system = await getSystemInfo();

    // Combine all hardware information
    const hardware = {
      cpu,
      ram,
      gpu,
      storage,
      system,
    };

    // Generate AI recommendations using Gemini
    const recommendations = await getHardwareRecommendations(hardware);

    res.status(200).json({
      success: true,
      data: {
        hardware,
        recommendations,
      },
    });
  } catch (error) {
    console.error("AI Recommendation Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to generate AI hardware recommendations",
    });
  }
});



// AI Hardware Chat API
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { question } = req.body;

    // Validate user question
    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid question.",
      });
    }

    if (question.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Question must not exceed 1000 characters.",
      });
    }

    // Collect laptop hardware information sequentially
    const cpu = await getCpuInfo();
    const ram = await getRamInfo();
    const gpu = await getGpuInfo();
    const storage = await getStorageInfo();
    const system = await getSystemInfo();

    const hardware = {
      cpu,
      ram,
      gpu,
      storage,
      system,
    };

    // Ask Gemini to answer using actual hardware information
    const answer = await askHardwareQuestion(
      question.trim(),
      hardware
    );

    return res.status(200).json({
      success: true,
      data: {
        question: question.trim(),
        answer,
      },
    });
  } catch (error) {
    console.error("AI Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process your hardware question.",
    });
  }
});





module.exports = app;
