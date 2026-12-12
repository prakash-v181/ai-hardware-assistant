
const { execFile } = require("node:child_process");

function getRamInfo() {
  return new Promise((resolve, reject) => {
    const command = [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      [
        "$os = Get-CimInstance Win32_OperatingSystem",
        "$total = [math]::Round($os.TotalVisibleMemorySize / 1MB, 2)",
        "$free = [math]::Round($os.FreePhysicalMemory / 1MB, 2)",
        "$used = [math]::Round($total - $free, 2)",
        "[PSCustomObject]@{ totalGB=$total; usedGB=$used; freeGB=$free } | ConvertTo-Json -Compress",
      ].join("; "),
    ];

    execFile(
      "powershell.exe",
      command,
      { timeout: 10000, windowsHide: true },
      (error, stdout) => {
        if (error) {
          return reject(new Error("Unable to collect RAM information"));
        }

        try {
          const ram = JSON.parse(stdout.trim());

          resolve({
            totalGB: ram.totalGB,
            usedGB: ram.usedGB,
            availableGB: ram.freeGB,
          });
        } catch {
          reject(new Error("Unable to parse RAM information"));
        }
      }
    );
  });
}

module.exports = { getRamInfo };
