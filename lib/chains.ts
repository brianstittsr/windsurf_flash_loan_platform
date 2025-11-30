import { type Address } from "viem";
import { sepolia, bscTestnet, polygonMumbai } from "wagmi/chains";

// Chain configuration type
export interface ChainConfig {
  id: number;
  name: string;
  shortName: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrls: {
    default: { http: string[] };
    public: { http: string[] };
  };
  blockExplorers: {
    default: { name: string; url: string };
  };
  testnet: boolean;
  aavePoolAddress: Address;
  flashLoanExecutorAddress?: Address; // Will be set after deployment
}

// Supported chains configuration
export const SUPPORTED_CHAINS: Record<string, ChainConfig> = {
  sepolia: {
    id: sepolia.id,
    name: "Sepolia",
    shortName: "Sepolia",
    nativeCurrency: {
      name: "Sepolia Ether",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: {
      default: { http: ["https://rpc.sepolia.org"] },
      public: { http: ["https://rpc.sepolia.org"] },
    },
    blockExplorers: {
      default: { name: "Etherscan", url: "https://sepolia.etherscan.io" },
    },
    testnet: true,
    aavePoolAddress: "0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951" as Address,
    flashLoanExecutorAddress: "0x65C8e3300599242CEFaaa62058c0Aecc05c30D73" as Address,
  },
  bscTestnet: {
    id: bscTestnet.id,
    name: "BSC Testnet",
    shortName: "BSC",
    nativeCurrency: {
      name: "Binance Chain Native Token",
      symbol: "tBNB",
      decimals: 18,
    },
    rpcUrls: {
      default: { http: ["https://data-seed-prebsc-1-s1.binance.org:8545"] },
      public: { http: ["https://data-seed-prebsc-1-s1.binance.org:8545"] },
    },
    blockExplorers: {
      default: { name: "BscScan", url: "https://testnet.bscscan.com" },
    },
    testnet: true,
    aavePoolAddress: "0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951" as Address, // Aave V3 BSC Testnet
    // flashLoanExecutorAddress will be set after deployment
  },
  polygonMumbai: {
    id: polygonMumbai.id,
    name: "Polygon Mumbai",
    shortName: "Mumbai",
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18,
    },
    rpcUrls: {
      default: { http: ["https://rpc-mumbai.maticvigil.com"] },
      public: { http: ["https://rpc-mumbai.maticvigil.com"] },
    },
    blockExplorers: {
      default: { name: "PolygonScan", url: "https://mumbai.polygonscan.com" },
    },
    testnet: true,
    aavePoolAddress: "0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B" as Address, // Aave V3 Mumbai
    // flashLoanExecutorAddress will be set after deployment
  },
};

// Token configuration per chain
export interface TokenConfig {
  symbol: string;
  name: string;
  address: Address;
  decimals: number;
  icon: string;
  coingeckoId: string;
}

// Tokens available on each chain
export const CHAIN_TOKENS: Record<string, TokenConfig[]> = {
  sepolia: [
    {
      symbol: "DAI",
      name: "Dai Stablecoin",
      address: "0xFF34B3d4Aee8ddCd6F9AFFFB6Fe49bD371b8a357" as Address,
      decimals: 18,
      icon: "💵",
      coingeckoId: "dai",
    },
    {
      symbol: "USDC",
      name: "USD Coin",
      address: "0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8" as Address,
      decimals: 6,
      icon: "💲",
      coingeckoId: "usd-coin",
    },
    {
      symbol: "USDT",
      name: "Tether USD",
      address: "0xaA8E23Fb1079EA71e0a56F48a2aA51851D8433D0" as Address,
      decimals: 6,
      icon: "💰",
      coingeckoId: "tether",
    },
    {
      symbol: "WETH",
      name: "Wrapped Ether",
      address: "0xC558DBdd856501FCd9aaF1E62eae57A9F0629a3c" as Address,
      decimals: 18,
      icon: "⟠",
      coingeckoId: "weth",
    },
    {
      symbol: "WBTC",
      name: "Wrapped Bitcoin",
      address: "0x29f2D40B0605204364af54EC677bD022dA425d03" as Address,
      decimals: 8,
      icon: "₿",
      coingeckoId: "wrapped-bitcoin",
    },
  ],
  bscTestnet: [
    {
      symbol: "USDT",
      name: "Tether USD",
      address: "0x337610d27c682E347C9cD60BD4b3b107C9d34dDd" as Address,
      decimals: 18,
      icon: "💰",
      coingeckoId: "tether",
    },
    {
      symbol: "BUSD",
      name: "Binance USD",
      address: "0xeD24FC36d5Ee211Ea25A80239Fb8C4Cfd80f12Ee" as Address,
      decimals: 18,
      icon: "💵",
      coingeckoId: "binance-usd",
    },
    {
      symbol: "WBNB",
      name: "Wrapped BNB",
      address: "0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd" as Address,
      decimals: 18,
      icon: "🔶",
      coingeckoId: "wbnb",
    },
    {
      symbol: "BTCB",
      name: "Bitcoin BEP2",
      address: "0x6ce8dA28E2f864420840cF74474eFf5fD80E65B8" as Address,
      decimals: 18,
      icon: "₿",
      coingeckoId: "bitcoin-bep2",
    },
    {
      symbol: "ETH",
      name: "Ethereum Token",
      address: "0x8BaBbB98678facC7342735486C851ABD7A0d17Ca" as Address,
      decimals: 18,
      icon: "⟠",
      coingeckoId: "ethereum",
    },
  ],
  polygonMumbai: [
    {
      symbol: "USDT",
      name: "Tether USD",
      address: "0xA02f6adc7926efeBBd59Fd43A84f4E0c0c91e832" as Address,
      decimals: 6,
      icon: "💰",
      coingeckoId: "tether",
    },
    {
      symbol: "USDC",
      name: "USD Coin",
      address: "0x9999f7Fea5938fD3b1E26A12c3f2fb024e194f97" as Address,
      decimals: 6,
      icon: "💲",
      coingeckoId: "usd-coin",
    },
    {
      symbol: "WMATIC",
      name: "Wrapped Matic",
      address: "0x9c3C9283D3e44854697Cd22D3Faa240Cfb032889" as Address,
      decimals: 18,
      icon: "🔷",
      coingeckoId: "wmatic",
    },
    {
      symbol: "WETH",
      name: "Wrapped Ether",
      address: "0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa" as Address,
      decimals: 18,
      icon: "⟠",
      coingeckoId: "weth",
    },
    {
      symbol: "DAI",
      name: "Dai Stablecoin",
      address: "0x001B3B4d0F3714Ca98ba10F6042DaEbF0B1B7b6F" as Address,
      decimals: 18,
      icon: "💵",
      coingeckoId: "dai",
    },
  ],
};

// Helper functions
export function getChainConfig(chainId: number): ChainConfig | undefined {
  return Object.values(SUPPORTED_CHAINS).find((chain) => chain.id === chainId);
}

export function getChainTokens(chainId: number): TokenConfig[] {
  const chainKey = Object.keys(SUPPORTED_CHAINS).find(
    (key) => SUPPORTED_CHAINS[key].id === chainId
  );
  return chainKey ? CHAIN_TOKENS[chainKey] || [] : [];
}

export function getChainName(chainId: number): string {
  const config = getChainConfig(chainId);
  return config?.name || "Unknown Chain";
}

export function getBlockExplorerUrl(chainId: number): string {
  const config = getChainConfig(chainId);
  return config?.blockExplorers.default.url || "";
}

export function getBlockExplorerTxUrl(chainId: number, txHash: string): string {
  const baseUrl = getBlockExplorerUrl(chainId);
  return `${baseUrl}/tx/${txHash}`;
}

export function getBlockExplorerAddressUrl(chainId: number, address: string): string {
  const baseUrl = getBlockExplorerUrl(chainId);
  return `${baseUrl}/address/${address}`;
}

// Chain logos/icons
export const CHAIN_ICONS: Record<number, string> = {
  [sepolia.id]: "⟠", // Ethereum logo
  [bscTestnet.id]: "🔶", // BSC logo
  [polygonMumbai.id]: "🔷", // Polygon logo
};

// Faucet URLs for each chain
export const CHAIN_FAUCETS: Record<number, string[]> = {
  [sepolia.id]: [
    "https://sepoliafaucet.com/",
    "https://www.alchemy.com/faucets/ethereum-sepolia",
  ],
  [bscTestnet.id]: [
    "https://testnet.bnbchain.org/faucet-smart",
  ],
  [polygonMumbai.id]: [
    "https://faucet.polygon.technology/",
  ],
};

export default SUPPORTED_CHAINS;
