
const express = require("express");
const cors = require("cors");

const { getHardwareInfo } = require("./hardware");

const {
  getHardwareRecommendations,
} = require("./ai/recommendations");

const {
  askHardwareQuestion,
} = require("./ai/chat");

const app = express();

// Allow local frontend and configured deployment frontend.
const allowedOrigins = (
  process.env.CLIENT_ORIGIN || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
  })
);

app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Hardware Assistant API is running",
    status: "OK",
    hardwareMode: process.env.HARDWARE_MODE || "windows",
  });
});

// CPU information API
app.get("/api/hardware/cpu", async (req, res) => {
  try {
    const hardware = await getHardwareInfo();

    res.status(200).json({
      success: true,
      data: hardware.cpu,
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
    const hardware = await getHardwareInfo();

    res.status(200).json({
      success: true,
      data: hardware.ram,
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
    const hardware = await getHardwareInfo();

    res.status(200).json({
      success: true,
      data: hardware.gpu,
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
    const hardware = await getHardwareInfo();

    res.status(200).json({
      success: true,
      data: hardware.storage,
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
    const hardware = await getHardwareInfo();

    res.status(200).json({
      success: true,
      data: hardware.system,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Combined hardware information API
app.get("/api/hardware", async (req, res) => {
  try {
    const hardware = await getHardwareInfo();

    const results = {
      cpu: {
        status: "success",
        data: hardware.cpu,
      },
      ram: {
        status: "success",
        data: hardware.ram,
      },
      gpu: {
        status: "success",
        data: hardware.gpu,
      },
      storage: {
        status: "success",
        data: hardware.storage,
      },
      system: {
        status: "success",
        data: hardware.system,
      },
    };

    res.status(200).json({
      success: true,
      source: hardware.source,
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// AI Hardware Recommendations API
app.get("/api/ai/recommendations", async (req, res) => {
  try {
    const hardware = await getHardwareInfo();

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

    const hardware = await getHardwareInfo();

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

    
  return res.status(503).json({
  success: false,
  message: "AI Service Temporarily Unavailable. Our AI assistant is currently busy. Please try again shortly. Thank you for your patience.",
  });

  }
});

module.exports = app;
