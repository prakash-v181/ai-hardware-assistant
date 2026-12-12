
const { getCpuInfo } = require("./src/hardware/cpu");

async function main() {
  try {
    const cpu = await getCpuInfo();
    console.log("CPU Information:");
    console.log(cpu);
  } catch (error) {
    console.error(error.message);
  }
}

main();
