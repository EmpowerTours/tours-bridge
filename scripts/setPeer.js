const { ethers } = require("hardhat");

async function main() {
  const network = await ethers.provider.getNetwork();
  const chainId = network.chainId;
  let contractName, contractAddress, peerEid, peerAddress;

  if (chainId === 10143) { // Monad Testnet
    contractName = "ToursBridgeContract";
    contractAddress = "MONAD_CONTRACT_ADDRESS"; // Replace with deployed address
    peerEid = 40150; // Kaia Kairos Testnet
    peerAddress = "KAIA_CONTRACT_ADDRESS"; // Replace with deployed address
  } else if (chainId === 1001) { // Kaia Kairos Testnet
    contractName = "wToursContract";
    contractAddress = "KAIA_CONTRACT_ADDRESS"; // Replace with deployed address
    peerEid = 40204; // Monad Testnet
    peerAddress = "MONAD_CONTRACT_ADDRESS"; // Replace with deployed address
  } else {
    throw new Error("Unsupported network");
  }

  const contract = await ethers.getContractAt(contractName, contractAddress);
  const tx = await contract.setPeer(peerEid, ethers.utils.hexZeroPad(peerAddress, 32));
  await tx.wait();
  console.log(`Peer set for ${contractName} on chain ${chainId} to EID ${peerEid}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1);
});
