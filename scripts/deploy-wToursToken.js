const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying wTOURS from account:", deployer.address);

  // Existing TOURS token on Kaia Testnet
  const TOURS_ADDRESS = "0x2Da15A8B55BE310A7AB8EB0010506AB30CD6CBcf";

  // Deploy wTOURS
  const wToursFactory = await hre.ethers.getContractFactory("ToursBridgeContract");
  const wTours = await wToursFactory.deploy(
    "Wrapped TOURS",     // Token Name
    "wTOURS",            // Token Symbol
    18,                  // Decimals
    "0x6EDCE65403992e310A62460808c4b910D972f10f", // LayerZero Endpoint for Kaia Testnet
    deployer.address     // Owner
  );
  await wTours.deployed();
  console.log("wTOURS deployed at:", wTours.address);

  // Set peer in the original TOURS contract
  const toursAbi = ["function setTrustedRemote(uint16 _chainId, bytes calldata _remote) external"];
  const tours = new hre.ethers.Contract(TOURS_ADDRESS, toursAbi, deployer);

  const kaiaChainId = 1001; // Kaia Testnet Chain ID
  const peerAddress = hre.ethers.utils.defaultAbiCoder.encode(["address"], [wTours.address]);

  const tx = await tours.setTrustedRemote(kaiaChainId, peerAddress);
  await tx.wait();
  console.log("Peer set successfully for bridging TOURS ↔ wTOURS");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

