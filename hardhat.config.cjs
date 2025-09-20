require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    monad: {
      url: process.env.MONAD_RPC_URL || "https://testnet-rpc.monad.xyz",
      chainId: 10143,
      accounts: [process.env.PRIVATE_KEY]
    },
    kaia: {
      url: process.env.KAIA_RPC_URL || "https://public-en-kairos.node.kaia.io",
      chainId: 1001,
      accounts: [process.env.PRIVATE_KEY]
    }
  }
};
