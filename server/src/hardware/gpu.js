
const { execFile } = require("node:child_process");

function getGpuInfo() {
  return new Promise((resolve, reject) => {
    const command = [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      "Get-CimInstance Win32_VideoController | Select-Object Name,DriverVersion,AdapterRAM,VideoProcessor | ConvertTo-Json -Compress",
    ];

    execFile(
      "powershell.exe",
      command,
      { timeout: 10000, windowsHide: true },
      (error, stdout) => {
        if (error) {
          return reject(new Error("Unable to collect GPU information"));
        }

        try {
          const result = JSON.parse(stdout.trim());
          const gpus = Array.isArray(result) ? result : [result];

          resolve(
            gpus.map((gpu) => ({
              name: gpu.Name,
              driverVersion: gpu.DriverVersion,
              adapterMemoryBytes: gpu.AdapterRAM,
              videoProcessor: gpu.VideoProcessor,
            }))
          );
        } catch {
          reject(new Error("Unable to parse GPU information"));
        }
      }
    );
  });
}

module.exports = { getGpuInfo };
