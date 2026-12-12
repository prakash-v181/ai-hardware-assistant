const { getDemoHardware } = require("./demo");

const { getCpuInfo } = require("./cpu");
const { getRamInfo } = require("./ram");
const { getGpuInfo } = require("./gpu");
const { getStorageInfo } = require("./storage");
const { getSystemInfo } = require("./system");

const HARDWARE_MODE = process.env.HARDWARE_MODE || "windows";

async function getHardwareInfo() {
  if (HARDWARE_MODE === "demo") {
    return {
      ...getDemoHardware(),
      source: "demo",
    };
  }

  if (HARDWARE_MODE !== "windows") {
    throw new Error(
      `Invalid HARDWARE_MODE: ${HARDWARE_MODE}. Use "windows" or "demo".`
    );
  }

  if (process.platform !== "win32") {
    throw new Error(
      "Windows hardware detection is only available on Windows. Set HARDWARE_MODE=demo for cloud deployment."
    );
  }

  return {
    cpu: await getCpuInfo(),
    ram: await getRamInfo(),
    gpu: await getGpuInfo(),
    storage: await getStorageInfo(),
    system: await getSystemInfo(),
    source: "windows",
  };
}

module.exports = { getHardwareInfo };