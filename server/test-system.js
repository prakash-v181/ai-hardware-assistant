
const { getSystemInfo } = require("./src/hardware/system");

async function testSystem() {
  try {
    const system = await getSystemInfo();

    console.log("System Information:");
    console.log(JSON.stringify(system, null, 2));
  } catch (error) {
    console.error("System information error:", error.message);
  }
}

testSystem();
