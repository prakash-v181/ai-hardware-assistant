
const { getRamInfo } = require("./src/hardware/ram");

async function main() {
  try {
    const ram = await getRamInfo();

    console.log("RAM Information:");
    console.log(ram);
  } catch (error) {
    console.error(error.message);
  }
}

main();
