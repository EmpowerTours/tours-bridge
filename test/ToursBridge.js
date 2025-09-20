const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ToursBridge", function () {
  let deployer, toursToken, monadContract, kaiaContract;

  beforeEach(async function () {
    [deployer] = await ethers.getSigners();

    // Deploy ToursBridgeContract on Monad
    const ToursBridge = await ethers.getContractFactory("ToursBridgeContract");
    monadContract = await ToursBridge.deploy(
      "0x6C7Ab2202C98C4227C5c46f1417D81144DA716Ff", // Monad endpoint
      deployer.address,
      "0x2Da15A8B55BE310A7AB8EB0010506AB30CD6CBcf" // $TOURS address
    );
    await monadContract.waitForDeployment();

    // Deploy wToursContract on Kaia (simulated locally for testing)
    const WTours = await ethers.getContractFactory("wToursContract");
    kaiaContract = await WTours.deploy(
      "0x6EDCE65403992e310A62460808c4b910D972f10f", // Kaia endpoint
      deployer.address
    );
    await kaiaContract.waitForDeployment();

    toursToken = await ethers.getContractAt(
      "IERC20",
      "0x2Da15A8B55BE310A7AB8EB0010506AB30CD6CBcf"
    );
  });

  it("Should deploy ToursBridgeContract and initialize correctly", async function () {
    expect(await monadContract.toursToken()).to.equal("0x2Da15A8B55BE310A7AB8EB0010506AB30CD6CBcf");
  });

  it("Should deploy wToursContract and initialize correctly", async function () {
    expect(await kaiaContract.name()).to.equal("Wrapped Tours");
    expect(await kaiaContract.symbol()).to.equal("wTOURS");
  });

  it("Should bridge $TOURS to wTOURS", async function () {
    // Set peers
    await monadContract.setPeer(40150, ethers.utils.hexZeroPad(kaiaContract.address, 32));
    await kaiaContract.setPeer(40204, ethers.utils.hexZeroPad(monadContract.address, 32));

    const amount = ethers.parseEther("100");
    await toursToken.approve(monadContract.address, amount);
    const initialBalance = await kaiaContract.balanceOf(deployer.address);

    await monadContract.send(40150, amount, { value: ethers.parseEther("0.01") });
    const finalBalance = await kaiaContract.balanceOf(deployer.address);

    expect(finalBalance.sub(initialBalance)).to.equal(amount);
  });
});
