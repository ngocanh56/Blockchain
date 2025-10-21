const { ethers } = require("hardhat");

async function main() {
  const [deployer, acc1, acc2] = await ethers.getSigners();

  // 1 triệu token với 18 decimals
  const initialSupply = ethers.parseUnits("1000000", 18);

  const MyToken = await ethers.getContractFactory("MyToken");
  const token = await MyToken.deploy(initialSupply);
  await token.waitForDeployment();

  console.log("Deployer:", deployer.address);
  console.log("Acc1    :", acc1.address);
  console.log("Acc2    :", acc2.address);
  console.log("Token   :", await token.getAddress());
  console.log("Balance deployer:", (await token.balanceOf(deployer.address)).toString());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
