const hre = require("hardhat");
const { ethers } = hre;

async function main() {
  /*
  Deploy the Starter contract and print a detailed deployment summary.
  Starter has no constructor arguments.
  */
  const deployer = await ethers.provider.getSigner();

  const starter = await ethers.deployContract("Starter");
  await starter.waitForDeployment();

  const contractAddress = await starter.getAddress();
  const deploymentTx = starter.deploymentTransaction();

  if (!deploymentTx) {
    throw new Error("Deployment transaction not found.");
  }

  const receipt = await deploymentTx.wait();

  console.log("Contract successfully deployed:", contractAddress);
  console.log("\n================ Deployment Summary ================");
  console.log("Network:", hre.network.name);
  console.log("Chain ID:", hre.network.config.chainId || "unknown");
  console.log("Deployer:", deployer.address);
  console.log("Deployment Tx Hash:", deploymentTx.hash);
  console.log("Deployed Block:", receipt ? receipt.blockNumber : "unknown");
  console.log("Contract Address:", contractAddress);

  console.log("\nConstructor Inputs:");
  console.log("None");

  const gasUsed = receipt ? receipt.gasUsed : 0n;
  const gasPriceWei = (receipt && receipt.gasPrice) || deploymentTx.gasPrice || 0n;
  const totalCostWei = gasUsed * gasPriceWei;
  const gasPriceEth = ethers.formatEther(gasPriceWei);
  const totalCostEth = ethers.formatEther(totalCostWei);

  console.log("\nGas and Cost:");
  console.log("Gas Used:", gasUsed.toString());
  console.log("Gas Price (ETH):", gasPriceEth);
  console.log("Total Cost (ETH):", totalCostEth);
  console.log("====================================================\n");

  // Log initial contract state after deployment.
  const count = await starter.count();
  console.log(`Initial count: ${count}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
