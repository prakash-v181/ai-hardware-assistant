
const { execFile } = require("node:child_process");

function getStorageInfo() {
  return new Promise((resolve, reject) => {
    const command = [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      "Get-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, Size, HealthStatus, OperationalStatus | ConvertTo-Json -Compress",
    ];

    execFile(
      "powershell.exe",
      command,
      { timeout: 15000, windowsHide: true },
      (error, stdout) => {
        if (error) {
          return reject(
            new Error("Unable to collect storage information")
          );
        }

        try {
          const output = stdout.trim();

          if (!output) {
            return resolve([]);
          }

          const result = JSON.parse(output);
          const disks = result === null
            ? []
            : Array.isArray(result)
              ? result
              : [result];

          const storage = disks.map((disk) => ({
            name: disk.FriendlyName,
            mediaType: disk.MediaType,
            busType: disk.BusType,
            sizeBytes: Number(disk.Size),
            sizeGB: Number(
              (Number(disk.Size) / 1024 ** 3).toFixed(2)
            ),
            healthStatus: disk.HealthStatus,
            operationalStatus: disk.OperationalStatus,
          }));

          resolve(storage);
        } catch {
          reject(
            new Error("Unable to parse storage information")
          );
        }
      }
    );
  });
}

module.exports = { getStorageInfo };
