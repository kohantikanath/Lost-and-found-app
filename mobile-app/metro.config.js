const { getDefaultConfig } = require("expo/metro-config");
console.log("Loading Expo Metro Config...");
const config = getDefaultConfig(__dirname);
console.log("Loaded Expo Metro Config");

try {
  console.log("Requiring nativewind/metro...");
  const { withNativeWind } = require("nativewind/metro");
  console.log("Required nativewind/metro");

  console.log("Executing withNativeWind...");
  module.exports = withNativeWind(config, { 
    input: "./global.css",
    configPath: "tailwind.config.cjs"
  });
  console.log("Executed withNativeWind");
} catch (error) {
  console.error("Error setting up NativeWind:", error);
  module.exports = config;
}
