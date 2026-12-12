
require("dotenv").config();

const {
  getHardwareRecommendations,
} = require("./src/ai/recommendations");

async function testRecommendations() {
  try {
    const hardware = {
      ram: {
        totalGB: 7.79,
        availableGB: 0.77,
      },
      cpu: {
        cores: 2,
      },
      storage: [
        {
          mediaType: "SSD",
        },
      ],
    };

    const recommendations =
      await getHardwareRecommendations(hardware);

    console.log("\nAI Hardware Recommendations:\n");
    console.log(recommendations);
  } catch (error) {
    console.error("Recommendation Error:", error.message);
  }
}

testRecommendations();
