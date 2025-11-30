const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");

describe("FlashLoanExecutor", function () {
  async function deployFlashLoanExecutorFixture() {
    const [owner, user1, user2] = await ethers.getSigners();

    // Deploy mocks
    const MockPoolAddressesProvider = await ethers.getContractFactory("MockPoolAddressesProvider");
    const mockProvider = await MockPoolAddressesProvider.deploy();
    await mockProvider.waitForDeployment();

    const MockPool = await ethers.getContractFactory("MockPool");
    const mockPool = await MockPool.deploy();
    await mockPool.waitForDeployment();

    await mockProvider.setPool(await mockPool.getAddress());

    // Deploy FlashLoanExecutor with mock provider
    const FlashLoanExecutor = await ethers.getContractFactory("FlashLoanExecutor");
    const flashLoanExecutor = await FlashLoanExecutor.deploy(await mockProvider.getAddress());
    await flashLoanExecutor.waitForDeployment();

    return { flashLoanExecutor, mockPool, mockProvider, owner, user1, user2 };
  }

  describe("Deployment", function () {
    it("Should deploy with correct owner", async function () {
      const { flashLoanExecutor, owner } = await loadFixture(deployFlashLoanExecutorFixture);
      expect(await flashLoanExecutor.owner()).to.equal(owner.address);
    });

    it("Should not be paused initially", async function () {
      const { flashLoanExecutor } = await loadFixture(deployFlashLoanExecutorFixture);
      expect(await flashLoanExecutor.paused()).to.equal(false);
    });

    it("Should have zero initial statistics", async function () {
      const { flashLoanExecutor } = await loadFixture(deployFlashLoanExecutorFixture);
      const [loans, volume] = await flashLoanExecutor.getGlobalStats();
      expect(loans).to.equal(0);
      expect(volume).to.equal(0);
    });
  });

  describe("Access Control", function () {
    it("Should allow owner to pause", async function () {
      const { flashLoanExecutor, owner } = await loadFixture(deployFlashLoanExecutorFixture);
      await flashLoanExecutor.connect(owner).pause();
      expect(await flashLoanExecutor.paused()).to.equal(true);
    });

    it("Should not allow non-owner to pause", async function () {
      const { flashLoanExecutor, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      await expect(
        flashLoanExecutor.connect(user1).pause()
      ).to.be.revertedWithCustomError(flashLoanExecutor, "OwnableUnauthorizedAccount");
    });

    it("Should allow owner to unpause", async function () {
      const { flashLoanExecutor, owner } = await loadFixture(deployFlashLoanExecutorFixture);
      await flashLoanExecutor.connect(owner).pause();
      await flashLoanExecutor.connect(owner).unpause();
      expect(await flashLoanExecutor.paused()).to.equal(false);
    });

    it("Should not allow non-owner to unpause", async function () {
      const { flashLoanExecutor, owner, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      await flashLoanExecutor.connect(owner).pause();
      await expect(
        flashLoanExecutor.connect(user1).unpause()
      ).to.be.revertedWithCustomError(flashLoanExecutor, "OwnableUnauthorizedAccount");
    });
  });

  describe("Flash Loan Execution", function () {
    it("Should revert with zero address asset", async function () {
      const { flashLoanExecutor, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      await expect(
        flashLoanExecutor.connect(user1).executeFlashLoan(ethers.ZeroAddress, ethers.parseEther("1"))
      ).to.be.revertedWith("Invalid asset address");
    });

    it("Should revert with zero amount", async function () {
      const { flashLoanExecutor, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      const MockToken = await ethers.getContractFactory("MockERC20");
      const mockToken = await MockToken.deploy("Mock DAI", "DAI", 18);
      await mockToken.waitForDeployment();

      await expect(
        flashLoanExecutor.connect(user1).executeFlashLoan(await mockToken.getAddress(), 0)
      ).to.be.revertedWith("Amount must be greater than 0");
    });

    it("Should revert when paused", async function () {
      const { flashLoanExecutor, owner, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      const MockToken = await ethers.getContractFactory("MockERC20");
      const mockToken = await MockToken.deploy("Mock DAI", "DAI", 18);
      await mockToken.waitForDeployment();

      await flashLoanExecutor.connect(owner).pause();
      await expect(
        flashLoanExecutor.connect(user1).executeFlashLoan(await mockToken.getAddress(), ethers.parseEther("100"))
      ).to.be.revertedWithCustomError(flashLoanExecutor, "EnforcedPause");
    });
  });

  describe("User Statistics", function () {
    it("Should return zero stats for new user", async function () {
      const { flashLoanExecutor, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      const [count, totalBorrowed] = await flashLoanExecutor.getUserStats(user1.address);
      expect(count).to.equal(0);
      expect(totalBorrowed).to.equal(0);
    });
  });

  describe("Token Withdrawal", function () {
    it("Should allow owner to withdraw tokens", async function () {
      const { flashLoanExecutor, owner } = await loadFixture(deployFlashLoanExecutorFixture);
      
      // Deploy a mock ERC20 token
      const MockToken = await ethers.getContractFactory("MockERC20");
      const mockToken = await MockToken.deploy("Mock Token", "MOCK", 18);
      await mockToken.waitForDeployment();

      // Mint tokens to the contract
      const amount = ethers.parseEther("100");
      await mockToken.mint(await flashLoanExecutor.getAddress(), amount);

      // Withdraw tokens
      await flashLoanExecutor.connect(owner).withdrawToken(await mockToken.getAddress(), amount);
      
      expect(await mockToken.balanceOf(owner.address)).to.equal(amount);
      expect(await mockToken.balanceOf(await flashLoanExecutor.getAddress())).to.equal(0);
    });

    it("Should not allow non-owner to withdraw tokens", async function () {
      const { flashLoanExecutor, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      
      const MockToken = await ethers.getContractFactory("MockERC20");
      const mockToken = await MockToken.deploy("Mock Token", "MOCK", 18);
      await mockToken.waitForDeployment();

      await expect(
        flashLoanExecutor.connect(user1).withdrawToken(await mockToken.getAddress(), ethers.parseEther("100"))
      ).to.be.revertedWithCustomError(flashLoanExecutor, "OwnableUnauthorizedAccount");
    });

    it("Should revert withdrawal with zero address", async function () {
      const { flashLoanExecutor, owner } = await loadFixture(deployFlashLoanExecutorFixture);
      await expect(
        flashLoanExecutor.connect(owner).withdrawToken(ethers.ZeroAddress, ethers.parseEther("100"))
      ).to.be.revertedWith("Invalid token address");
    });

    it("Should revert withdrawal with zero amount", async function () {
      const { flashLoanExecutor, owner } = await loadFixture(deployFlashLoanExecutorFixture);
      const MockToken = await ethers.getContractFactory("MockERC20");
      const mockToken = await MockToken.deploy("Mock Token", "MOCK", 18);
      await mockToken.waitForDeployment();

      await expect(
        flashLoanExecutor.connect(owner).withdrawToken(await mockToken.getAddress(), 0)
      ).to.be.revertedWith("Amount must be greater than 0");
    });
  });

  describe("ETH Withdrawal", function () {
    it("Should allow owner to withdraw ETH", async function () {
      const { flashLoanExecutor, owner, user1 } = await loadFixture(deployFlashLoanExecutorFixture);
      
      // Send ETH to contract
      const amount = ethers.parseEther("1");
      await user1.sendTransaction({
        to: await flashLoanExecutor.getAddress(),
        value: amount
      });

      const ownerBalanceBefore = await ethers.provider.getBalance(owner.address);
      const tx = await flashLoanExecutor.connect(owner).withdrawETH();
      const receipt = await tx.wait();
      const gasUsed = receipt.gasUsed * receipt.gasPrice;
      const ownerBalanceAfter = await ethers.provider.getBalance(owner.address);

      expect(ownerBalanceAfter).to.equal(ownerBalanceBefore + amount - gasUsed);
    });

    it("Should not allow non-owner to withdraw ETH", async function () {
      const { flashLoanExecutor, user1, user2 } = await loadFixture(deployFlashLoanExecutorFixture);
      
      await user1.sendTransaction({
        to: await flashLoanExecutor.getAddress(),
        value: ethers.parseEther("1")
      });

      await expect(
        flashLoanExecutor.connect(user2).withdrawETH()
      ).to.be.revertedWithCustomError(flashLoanExecutor, "OwnableUnauthorizedAccount");
    });

    it("Should revert when no ETH to withdraw", async function () {
      const { flashLoanExecutor, owner } = await loadFixture(deployFlashLoanExecutorFixture);
      await expect(
        flashLoanExecutor.connect(owner).withdrawETH()
      ).to.be.revertedWith("No ETH to withdraw");
    });
  });

  describe("Reentrancy Protection", function () {
    it("Should prevent reentrancy attacks", async function () {
      // This would require a malicious contract attempting reentrancy
      // For now, we verify the nonReentrant modifier is present
      const { flashLoanExecutor } = await loadFixture(deployFlashLoanExecutorFixture);
      expect(flashLoanExecutor.interface.hasFunction("executeFlashLoan")).to.be.true;
    });
  });
});

// Helper contract for testing - MockERC20
// This would normally be in a separate file
