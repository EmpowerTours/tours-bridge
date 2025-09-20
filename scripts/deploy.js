const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const network = await ethers.provider.getNetwork();
  const chainId = network.chainId;
  let endpointAddress, contractName, toursToken;

  if (chainId === 10143) { // Monad Testnet
    endpointAddress = "0x6C7Ab2202C98C4227C5c46f1417D81144DA716Ff";
    contractName = "ToursBridgeContract";
    toursToken = "0x2Da15A8B55BE310A7AB8EB0010506AB30CD6CBcf"; // $TOURS address
  } else if (chainId === 1001) { // Kaia Kairos Testnet
    endpointAddress = "0x6EDCE65403992e310A62460808c4b910D972f10f";
    contractName = "wToursContract";
    toursToken = ethers.ZeroAddress; // Not needed for wTOURS
  } else {
    throw new Error("Unsupported network");
  }

  const Contract = await ethers.getContractFactory(contractName);
  const contract = await Contract.deploy(endpointAddress, deployer.address, toursToken);
  await contract.waitForDeployment();

  console.log(`${contractName} deployed to:`, await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
