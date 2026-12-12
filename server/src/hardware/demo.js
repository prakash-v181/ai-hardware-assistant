
function getDemoHardware() {
  return {
    cpu: {
      name: "Intel Core i5-12400",
      cores: 6,
      logicalProcessors: 12,
      maxClockSpeedMHz: 4400,
    },

    ram: {
      totalGB: 16,
      usedGB: 8,
      availableGB: 8,
    },

    gpu: [
      {
        name: "NVIDIA GeForce RTX 3060",
        driverVersion: "Demo Driver",
        videoProcessor: "Demo Graphics Processor",
        adapterMemoryBytes: 12884901888,
      },
    ],

    storage: [
      {
        name: "Demo NVMe SSD",
        mediaType: "SSD",
        busType: "NVMe",
        sizeGB: 512,
        healthStatus: "Healthy",
        operationalStatus: "OK",
      },
    ],

    system: {
      operatingSystem: "Sample Data - Windows 11",
      version: "Demo",
      osArchitecture: "64-bit",
      hostname: "demo-device",
      architecture: "x64",
      platform: "win32",
      uptimeHours: 24,
    },
  };
}

module.exports = { getDemoHardware };
