const hre = require("hardhat")

async function main() {
	const [deployer] = await hre.ethers.getSigners()

	console.log("Deploying Todo contract...")
	console.log("Deployer:", deployer.address)

	// Get contract factory
	const Todo = await hre.ethers.getContractFactory("Todo")

	// Deploy contract
	const todo = await Todo.deploy()

	// Wait for deployment
	await todo.waitForDeployment()

	const address = await todo.getAddress()

	console.log("✅ Todo deployed at:", address)
}

main().catch((error) => {
	console.error(error)
	process.exit(1)
})
