const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Configuring peers with:", deployer.address);

  const monadContractAddress = "0xYourMonadContractAddress"; // Replace
  const kaiaContractAddress = "0xYourKaiaContractAddress"; // Replace
  const toursBridge = await hre.ethers.getContractAt("ToursBridgeContract", monadContractAddress);
  await toursBridge.setPeer(40150, hre.ethers.utils.hexZeroPad(kaiaContractAddress, 32));
  console.log("Set Kaia peer on Monad contract");

  const wTours = await hre.ethers.getContractAt("wToursContract", kaiaContractAddress);
  await wTours.setPeer(40204, hre.ethers.utils.hexZeroPad(monadContractAddress, 32));
  console.log("Set Monad peer on Kaia contract");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
