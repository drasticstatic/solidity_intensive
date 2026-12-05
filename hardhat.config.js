import { defineConfig } from "hardhat/config";
import hardhatToolboxMochaEthers from "@nomicfoundation/hardhat-toolbox-mocha-ethers";

// Hardhat 3: plugins are imported and listed here (Hardhat 2 loaded them with a bare require).
export default defineConfig({
  plugins: [hardhatToolboxMochaEthers],
  solidity: "0.8.9",
});
