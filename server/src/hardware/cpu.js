
const { execFile } = require("node:child_process");

function getCpuInfo() {
  return new Promise((resolve, reject) => {
    const command = [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      "Get-CimInstance Win32_Processor | Select-Object -First 1 Name,NumberOfCores,NumberOfLogicalProcessors,MaxClockSpeed | ConvertTo-Json -Compress",
    ];

    execFile(
      "powershell.exe",
      command,
      { timeout: 10000, windowsHide: true },
      (error, stdout, stderr) => {
        if (error) {
          return reject(new Error("Unable to collect CPU information"));
        }

        try {
          const cpu = JSON.parse(stdout.trim());

          resolve({
            name: cpu.Name,
            cores: cpu.NumberOfCores,
            logicalProcessors: cpu.NumberOfLogicalProcessors,
            maxClockSpeedMHz: cpu.MaxClockSpeed,
          });
        } catch {
          reject(new Error("Unable to parse CPU information"));
        }
      }
    );
  });
}

module.exports = { getCpuInfo };
