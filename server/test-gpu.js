
const { getGpuInfo } = require("./src/hardware/gpu");

async function main() {
  try {
    const gpu = await getGpuInfo();

    console.log("GPU Information:");
    console.log(JSON.stringify(gpu, null, 2));
  } catch (error) {
    console.error(error.message);
  }
}

main();
