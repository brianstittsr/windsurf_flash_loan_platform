# 🌍 Epic 3: Multi-Chain Deployment Guide

**Date:** November 30, 2025  
**Status:** 🚧 In Progress

---

## 🎯 Overview

This guide walks you through deploying the Flash Loan Platform to BSC Testnet and Polygon Mumbai, enabling multi-chain flash loan support with lower fees and broader accessibility.

---

## ✅ What's Been Prepared

### **1. Chain Configuration** 🔧
**Created:** `lib/chains.ts`

**Features:**
- Configuration for 3 chains (Sepolia, BSC Testnet, Mumbai)
- Token lists for each chain
- Aave Pool addresses
- Block explorer URLs
- Faucet links
- Helper functions

### **2. Chain Selector Component** 🔄
**Created:** `src/components/ChainSelector/ChainSelector.tsx`

**Features:**
- Visual chain switcher
- Active chain indicator
- Network badges
- Toast notifications
- Disabled state when not connected

---

## 📊 Supported Chains

### **1. Ethereum Sepolia** (Current)
- **Chain ID:** 11155111
- **Native Token:** ETH
- **Aave Pool:** `0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951`
- **Flash Loan Contract:** `0x65C8e3300599242CEFaaa62058c0Aecc05c30D73`
- **Tokens:** DAI, USDC, USDT, WETH, WBTC (5 tokens)
- **Gas:** ~10-30 gwei
- **Cost:** $4-12 per flash loan

### **2. BSC Testnet** (New)
- **Chain ID:** 97
- **Native Token:** tBNB
- **Aave Pool:** `0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951`
- **Flash Loan Contract:** TBD (deploy)
- **Tokens:** USDT, BUSD, WBNB, BTCB, ETH (5 tokens)
- **Gas:** ~5-15 gwei
- **Cost:** $0.50-2 per flash loan

### **3. Polygon Mumbai** (New)
- **Chain ID:** 80001
- **Native Token:** MATIC
- **Aave Pool:** `0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B`
- **Flash Loan Contract:** TBD (deploy)
- **Tokens:** USDT, USDC, WMATIC, WETH, DAI (5 tokens)
- **Gas:** ~30-200 gwei
- **Cost:** $0.004-0.03 per flash loan

---

## 🚀 Deployment Steps

### **Phase 1: BSC Testnet Deployment**

#### **Step 1: Get tBNB for Gas**
```bash
# Visit BSC Testnet Faucet
https://testnet.bnbchain.org/faucet-smart

# Request tBNB to your deployer wallet
# You'll need ~0.1 tBNB for deployment
```

#### **Step 2: Update Hardhat Config**
```typescript
// hardhat.config.ts
networks: {
  // ... existing networks
  bscTestnet: {
    url: "https://data-seed-prebsc-1-s1.binance.org:8545",
    chainId: 97,
    accounts: [process.env.PRIVATE_KEY!],
  },
}
```

#### **Step 3: Deploy Flash Loan Contract**
```bash
# Deploy to BSC Testnet
npx hardhat run scripts/deploy.ts --network bscTestnet

# Expected output:
# FlashLoanExecutor deployed to: 0x...
# Aave Pool Address: 0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951
```

#### **Step 4: Verify on BscScan**
```bash
npx hardhat verify --network bscTestnet <CONTRACT_ADDRESS> <AAVE_POOL_ADDRESS>

# Visit: https://testnet.bscscan.com/address/<CONTRACT_ADDRESS>
```

#### **Step 5: Update Chain Config**
```typescript
// lib/chains.ts
bscTestnet: {
  // ... existing config
  flashLoanExecutorAddress: "0x..." as Address, // Add deployed address
}
```

---

### **Phase 2: Polygon Mumbai Deployment**

#### **Step 1: Get MATIC for Gas**
```bash
# Visit Polygon Faucet
https://faucet.polygon.technology/

# Request MATIC to your deployer wallet
# You'll need ~0.5 MATIC for deployment
```

#### **Step 2: Update Hardhat Config**
```typescript
// hardhat.config.ts
networks: {
  // ... existing networks
  polygonMumbai: {
    url: "https://rpc-mumbai.maticvigil.com",
    chainId: 80001,
    accounts: [process.env.PRIVATE_KEY!],
  },
}
```

#### **Step 3: Deploy Flash Loan Contract**
```bash
# Deploy to Polygon Mumbai
npx hardhat run scripts/deploy.ts --network polygonMumbai

# Expected output:
# FlashLoanExecutor deployed to: 0x...
# Aave Pool Address: 0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B
```

#### **Step 4: Verify on PolygonScan**
```bash
npx hardhat verify --network polygonMumbai <CONTRACT_ADDRESS> <AAVE_POOL_ADDRESS>

# Visit: https://mumbai.polygonscan.com/address/<CONTRACT_ADDRESS>
```

#### **Step 5: Update Chain Config**
```typescript
// lib/chains.ts
polygonMumbai: {
  // ... existing config
  flashLoanExecutorAddress: "0x..." as Address, // Add deployed address
}
```

---

### **Phase 3: Frontend Integration**

#### **Step 1: Update Wagmi Config**
```typescript
// src/wagmi.ts
import { bscTestnet, polygonMumbai } from "wagmi/chains";

export const wagmiConfig = createConfig({
  chains: [
    sepolia,
    bscTestnet,      // Add BSC
    polygonMumbai,   // Add Polygon
    // ... other chains
  ],
  // ... rest of config
});
```

#### **Step 2: Add Chain Selector to UI**
```typescript
// src/components/FlashLoan/FlashLoanForm.tsx
import { ChainSelector } from "../ChainSelector";

// Add before token selection:
<ChainSelector />
```

#### **Step 3: Update Contract Addresses**
```typescript
// lib/contracts.ts
import { getChainConfig } from "./chains";

export function getFlashLoanAddress(chainId: number): Address {
  const config = getChainConfig(chainId);
  return config?.flashLoanExecutorAddress || FLASH_LOAN_EXECUTOR_ADDRESS;
}
```

#### **Step 4: Update Token Lists**
```typescript
// Update FlashLoanForm to use chain-specific tokens
import { getChainTokens } from "../../lib/chains";

const chainId = useChainId();
const tokens = getChainTokens(chainId);
```

---

## 🧪 Testing Checklist

### **BSC Testnet:**
- [ ] Get tBNB from faucet
- [ ] Deploy contract successfully
- [ ] Verify on BscScan
- [ ] Get test tokens (USDT, BUSD, etc.)
- [ ] Execute test flash loan
- [ ] Verify transaction on BscScan
- [ ] Check gas costs (<$2)

### **Polygon Mumbai:**
- [ ] Get MATIC from faucet
- [ ] Deploy contract successfully
- [ ] Verify on PolygonScan
- [ ] Get test tokens (USDT, USDC, etc.)
- [ ] Execute test flash loan
- [ ] Verify transaction on PolygonScan
- [ ] Check gas costs (<$0.05)

### **Frontend:**
- [ ] Chain selector displays all 3 chains
- [ ] Can switch between chains
- [ ] Token list updates per chain
- [ ] Balance checking works per chain
- [ ] Gas estimation works per chain
- [ ] Transactions work on all chains
- [ ] Block explorer links correct per chain

---

## 💰 Cost Comparison

| Chain | Gas Price | Flash Loan Cost | Savings vs Ethereum |
|-------|-----------|-----------------|---------------------|
| Sepolia | 10-30 gwei | $4-12 | Baseline |
| BSC Testnet | 5-15 gwei | $0.50-2 | 75-90% cheaper |
| Polygon Mumbai | 30-200 gwei | $0.004-0.03 | 99% cheaper |

**Polygon is ~400x cheaper than Ethereum!**

---

## 🎯 Token Support Summary

**Total Tokens:** 15 (5 per chain)

**Ethereum Sepolia:**
- 💵 DAI
- 💲 USDC
- 💰 USDT
- ⟠ WETH
- ₿ WBTC

**BSC Testnet:**
- 💰 USDT
- 💵 BUSD
- 🔶 WBNB
- ₿ BTCB
- ⟠ ETH

**Polygon Mumbai:**
- 💰 USDT
- 💲 USDC
- 🔷 WMATIC
- ⟠ WETH
- 💵 DAI

---

## 🔗 Important Links

### **Faucets:**
- **Sepolia ETH:** https://sepoliafaucet.com/
- **BSC tBNB:** https://testnet.bnbchain.org/faucet-smart
- **Polygon MATIC:** https://faucet.polygon.technology/

### **Block Explorers:**
- **Sepolia:** https://sepolia.etherscan.io/
- **BSC Testnet:** https://testnet.bscscan.com/
- **Polygon Mumbai:** https://mumbai.polygonscan.com/

### **Aave Faucets:**
- **Sepolia:** https://staging.aave.com/faucet/
- **BSC:** TBD
- **Polygon:** https://staging.aave.com/faucet/

### **Documentation:**
- **Aave V3:** https://docs.aave.com/developers/
- **BSC:** https://docs.bnbchain.org/
- **Polygon:** https://wiki.polygon.technology/

---

## 🚨 Important Notes

### **Gas Tokens:**
- **Sepolia:** Need ETH for gas
- **BSC:** Need tBNB for gas
- **Polygon:** Need MATIC for gas

### **Aave Pools:**
- Each chain has its own Aave V3 pool
- Pool addresses are different per chain
- Tokens must be available in the pool

### **Contract Deployment:**
- Deploy same FlashLoanExecutor contract to each chain
- Constructor takes Aave Pool address as parameter
- Verify contracts on each block explorer

### **Frontend Updates:**
- Chain selector must be added to UI
- Token lists must be chain-specific
- Contract addresses must be chain-aware
- Block explorer links must be dynamic

---

## 📋 Deployment Checklist

### **Pre-Deployment:**
- [ ] Review chain configurations
- [ ] Get gas tokens for all chains
- [ ] Test deployment script locally
- [ ] Backup deployer private key
- [ ] Document all addresses

### **BSC Deployment:**
- [ ] Update hardhat config
- [ ] Deploy contract
- [ ] Verify on BscScan
- [ ] Update chain config
- [ ] Test flash loan
- [ ] Document contract address

### **Polygon Deployment:**
- [ ] Update hardhat config
- [ ] Deploy contract
- [ ] Verify on PolygonScan
- [ ] Update chain config
- [ ] Test flash loan
- [ ] Document contract address

### **Frontend Integration:**
- [ ] Update wagmi config
- [ ] Add chain selector component
- [ ] Update contract address logic
- [ ] Update token lists
- [ ] Test chain switching
- [ ] Test flash loans on all chains

### **Testing:**
- [ ] Get test tokens on all chains
- [ ] Execute flash loans on all chains
- [ ] Verify all transactions
- [ ] Check gas costs
- [ ] Test error handling
- [ ] Test chain switching

### **Documentation:**
- [ ] Update README with multi-chain info
- [ ] Document contract addresses
- [ ] Create user guide for chain switching
- [ ] Update deployment checklist
- [ ] Create troubleshooting guide

---

## 🎉 Success Criteria

**Epic 3 is complete when:**
- ✅ Contracts deployed to BSC and Polygon
- ✅ All contracts verified on block explorers
- ✅ Chain selector working in UI
- ✅ Flash loans work on all 3 chains
- ✅ Gas costs significantly lower on BSC/Polygon
- ✅ All 15 tokens supported
- ✅ Documentation updated
- ✅ Testing complete

---

## 🚀 Next Steps After Epic 3

**Option 1: Mainnet Deployment**
- Security audit
- Deploy to Ethereum, BSC, Polygon mainnets
- Real user testing
- Marketing launch

**Option 2: Advanced Features**
- Arbitrage calculator
- Liquidation finder
- Strategy builder
- Analytics dashboard

**Option 3: More Chains**
- Arbitrum
- Optimism
- Avalanche
- Base

---

**Let's deploy to BSC and Polygon!** 🌍🚀
