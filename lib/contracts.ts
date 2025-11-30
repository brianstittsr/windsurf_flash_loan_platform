// Flash Loan Platform - Contract Configuration
import FlashLoanExecutorABI from './FlashLoanExecutor.abi.json';
import { type Address } from 'viem';
import { getChainConfig } from './chains';

export const CONTRACTS = {
  "sepolia": {
    "FlashLoanExecutor": {
      "network": "sepolia",
      "contractAddress": "0x65C8e3300599242CEFaaa62058c0Aecc05c30D73",
      "deployer": "0x8EbD92f05667DC60F55dd66C789F1a28A0a5ff3F",
      "poolAddressProvider": "0x012bAC54348C0E635dCAc9D5FB99f06F24136C9A",
      "deployedAt": "2025-11-30T17:11:24.921Z",
      "blockNumber": 9739958
    }
  }
} as const;

// Legacy constant for backward compatibility
export const FLASH_LOAN_EXECUTOR_ADDRESS = "0x65C8e3300599242CEFaaa62058c0Aecc05c30D73" as const;
export const FLASH_LOAN_EXECUTOR_ABI = FlashLoanExecutorABI;

/**
 * Get the Flash Loan Executor address for a specific chain
 * @param chainId The chain ID
 * @returns The contract address for that chain
 */
export function getFlashLoanExecutorAddress(chainId: number): Address {
  const config = getChainConfig(chainId);
  return config?.flashLoanExecutorAddress || FLASH_LOAN_EXECUTOR_ADDRESS as Address;
}

/**
 * Get the Aave Pool address for a specific chain
 * @param chainId The chain ID
 * @returns The Aave Pool address for that chain
 */
export function getAavePoolAddress(chainId: number): Address {
  const config = getChainConfig(chainId);
  if (!config) {
    throw new Error(`Unsupported chain ID: ${chainId}`);
  }
  return config.aavePoolAddress;
}

export const SEPOLIA_ADDRESSES = {
  POOL_ADDRESS_PROVIDER: "0x012bAC54348C0E635dCAc9D5FB99f06F24136C9A",
  DAI: "0xFF34B3d4Aee8ddCd6F9AFFFB6Fe49bD371b8a357",
  USDC: "0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8",
  USDT: "0xaA8E23Fb1079EA71e0a56F48a2aA51851D8433D0",
  WETH: "0xC558DBdd856501FCd9aaF1E62eae57A9F0629a3c",
  WBTC: "0x29f2D40B0605204364af54EC677bD022dA425d03",
} as const;

// Aave V3 flash loan fee is 0.09% (9 basis points)
export const FLASH_LOAN_FEE_PERCENTAGE = 0.09;
export const FLASH_LOAN_PREMIUM_BPS = 9; // 9 basis points = 0.09%

// Supported tokens for flash loans
export const SUPPORTED_TOKENS = [
  {
    symbol: "DAI",
    name: "Dai Stablecoin",
    address: SEPOLIA_ADDRESSES.DAI,
    decimals: 18,
    coingeckoId: "dai",
    icon: "💵",
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    address: SEPOLIA_ADDRESSES.USDC,
    decimals: 6,
    coingeckoId: "usd-coin",
    icon: "💲",
  },
  {
    symbol: "USDT",
    name: "Tether USD",
    address: SEPOLIA_ADDRESSES.USDT,
    decimals: 6,
    coingeckoId: "tether",
    icon: "💰",
  },
  {
    symbol: "WETH",
    name: "Wrapped Ether",
    address: SEPOLIA_ADDRESSES.WETH,
    decimals: 18,
    coingeckoId: "weth",
    icon: "⟠",
  },
  {
    symbol: "WBTC",
    name: "Wrapped Bitcoin",
    address: SEPOLIA_ADDRESSES.WBTC,
    decimals: 8,
    coingeckoId: "wrapped-bitcoin",
    icon: "₿",
  },
] as const;

/**
 * Calculate the flash loan fee (premium) for a given amount
 * @param amount The loan amount in wei
 * @returns The fee amount in wei
 */
export function calculateFlashLoanFee(amount: bigint): bigint {
  return (amount * BigInt(9)) / BigInt(10000); // 0.09%
}

/**
 * Calculate the total repayment amount (loan + fee)
 * @param amount The loan amount in wei
 * @returns The total repayment amount in wei
 */
export function calculateRepaymentAmount(amount: bigint): bigint {
  return amount + calculateFlashLoanFee(amount);
}
