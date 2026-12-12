
const { getStorageInfo } = require("./src/hardware/storage");

async function main() {
  try {
    const storage = await getStorageInfo();

    console.log("Storage Information:");
    console.log(JSON.stringify(storage, null, 2));
  } catch (error) {
    console.error(error.message);
  }
}

main();
