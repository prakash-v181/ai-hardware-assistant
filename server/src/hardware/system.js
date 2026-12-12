
const os = require("os");
const { execFile } = require("child_process");
const { promisify } = require("util");

const execFileAsync = promisify(execFile);

async function getSystemInfo() {
  const { stdout } = await execFileAsync(
    "powershell.exe",
    [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      "Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, OSArchitecture, LastBootUpTime | ConvertTo-Json -Compress",
    ],
    { windowsHide: true, timeout: 10000 }
  );

  const windows = JSON.parse(stdout);

  return {
    platform: os.platform(),
    hostname: os.hostname(),
    architecture: os.arch(),
    operatingSystem: windows.Caption,
    version: windows.Version,
    osArchitecture: windows.OSArchitecture,
    uptimeHours: Number((os.uptime() / 3600).toFixed(2)),
  };
}

module.exports = { getSystemInfo };
