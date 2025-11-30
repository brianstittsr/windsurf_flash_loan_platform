// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {FlashLoanSimpleReceiverBase} from "@aave/core-v3/contracts/flashloan/base/FlashLoanSimpleReceiverBase.sol";
import {IPoolAddressesProvider} from "@aave/core-v3/contracts/interfaces/IPoolAddressesProvider.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title FlashLoanExecutor
 * @notice Executes flash loans from Aave V3 for educational and testing purposes
 * @dev Inherits from Aave's FlashLoanSimpleReceiverBase and OpenZeppelin security contracts
 */
contract FlashLoanExecutor is 
    FlashLoanSimpleReceiverBase, 
    ReentrancyGuard, 
    Pausable, 
    Ownable 
{
    // Events
    event FlashLoanExecuted(
        address indexed user,
        address indexed asset,
        uint256 amount,
        uint256 premium,
        uint256 timestamp
    );

    event FlashLoanFailed(
        address indexed user,
        address indexed asset,
        uint256 amount,
        string reason,
        uint256 timestamp
    );

    // State variables
    mapping(address => uint256) public userFlashLoanCount;
    mapping(address => uint256) public totalBorrowedByUser;
    
    uint256 public totalFlashLoans;
    uint256 public totalVolume;

    /**
     * @notice Constructor
     * @param _addressProvider Address of Aave V3 PoolAddressesProvider
     */
    constructor(
        IPoolAddressesProvider _addressProvider
    ) 
        FlashLoanSimpleReceiverBase(_addressProvider)
        Ownable(msg.sender)
    {}

    /**
     * @notice Execute a flash loan
     * @param asset The address of the asset to borrow
     * @param amount The amount to borrow
     * @dev This function initiates the flash loan from Aave V3 Pool
     */
    function executeFlashLoan(
        address asset,
        uint256 amount
    ) external nonReentrant whenNotPaused {
        require(asset != address(0), "Invalid asset address");
        require(amount > 0, "Amount must be greater than 0");

        // Get the Pool contract
        address receiverAddress = address(this);

        // Encode user address in params to track who initiated the loan
        bytes memory params = abi.encode(msg.sender);

        // Request the flash loan from Aave V3
        POOL.flashLoanSimple(
            receiverAddress,
            asset,
            amount,
            params,
            0 // referralCode
        );
    }

    /**
     * @notice Aave V3 callback function - called after receiving the flash loan
     * @param asset The address of the flash-borrowed asset
     * @param amount The amount of the flash-borrowed asset
     * @param premium The fee for the flash loan
     * @param initiator The address that initiated the flash loan
     * @param params Additional parameters (contains user address)
     * @return bool True if the operation was successful
     */
    function executeOperation(
        address asset,
        uint256 amount,
        uint256 premium,
        address initiator,
        bytes calldata params
    ) external override returns (bool) {
        // Ensure the caller is the Aave Pool
        require(
            msg.sender == address(POOL),
            "Caller must be Aave Pool"
        );

        // Ensure this contract initiated the flash loan
        require(
            initiator == address(this),
            "Initiator must be this contract"
        );

        // Decode the user address from params
        address user = abi.decode(params, (address));

        // At this point, the contract has received the borrowed amount
        // In a real use case, you would perform arbitrage, liquidation, etc. here
        
        // For this educational platform, we just verify we have the funds
        uint256 balance = IERC20(asset).balanceOf(address(this));
        require(balance >= amount, "Did not receive borrowed amount");

        // Calculate total amount to repay (borrowed amount + premium)
        uint256 amountOwed = amount + premium;

        // Approve the Pool to pull the owed amount
        IERC20(asset).approve(address(POOL), amountOwed);

        // Update statistics
        userFlashLoanCount[user]++;
        totalBorrowedByUser[user] += amount;
        totalFlashLoans++;
        totalVolume += amount;

        // Emit success event
        emit FlashLoanExecuted(
            user,
            asset,
            amount,
            premium,
            block.timestamp
        );

        return true;
    }

    /**
     * @notice Pause the contract (emergency stop)
     * @dev Only owner can pause
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @notice Unpause the contract
     * @dev Only owner can unpause
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @notice Withdraw any ERC20 tokens accidentally sent to this contract
     * @param token The token address to withdraw
     * @param amount The amount to withdraw
     * @dev Only owner can withdraw
     */
    function withdrawToken(
        address token,
        uint256 amount
    ) external onlyOwner {
        require(token != address(0), "Invalid token address");
        require(amount > 0, "Amount must be greater than 0");
        
        IERC20(token).transfer(owner(), amount);
    }

    /**
     * @notice Withdraw ETH accidentally sent to this contract
     * @dev Only owner can withdraw
     */
    function withdrawETH() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No ETH to withdraw");
        
        (bool success, ) = owner().call{value: balance}("");
        require(success, "ETH transfer failed");
    }

    /**
     * @notice Get user statistics
     * @param user The user address
     * @return count Number of flash loans executed by user
     * @return totalBorrowed Total amount borrowed by user across all flash loans
     */
    function getUserStats(address user) 
        external 
        view 
        returns (uint256 count, uint256 totalBorrowed) 
    {
        return (userFlashLoanCount[user], totalBorrowedByUser[user]);
    }

    /**
     * @notice Get global statistics
     * @return loans Total number of flash loans executed
     * @return volume Total volume borrowed across all flash loans
     */
    function getGlobalStats() 
        external 
        view 
        returns (uint256 loans, uint256 volume) 
    {
        return (totalFlashLoans, totalVolume);
    }

    /**
     * @notice Receive function to accept ETH
     */
    receive() external payable {}
}
