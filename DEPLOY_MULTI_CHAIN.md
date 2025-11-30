# 🚀 Multi-Chain Deployment Instructions

**Date:** November 30, 2025  
**Status:** Ready to Deploy

---

## ✅ Prerequisites Complete

- ✅ Wagmi config updated (BSC & Polygon already included)
- ✅ Hardhat config updated with BSC and Polygon networks
- ✅ Frontend integrated with chain selector
- ✅ Chain configuration files created

---

## 🎯 Deployment Overview

You'll deploy the same `FlashLoanExecutor` contract to:
1. **BSC Testnet** (Chapel)
2. **Polygon Mumbai** (Testnet)

Each deployment takes ~30-60 minutes.

---

## 📋 Step-by-Step Deployment

### **Phase 1: BSC Testnet Deployment**

#### **Step 1: Get tBNB for Gas** (5 min)

**Visit BSC Faucet:**
```
https://testnet.bnbchain.org/faucet-smart
```

**Instructions:**
1. Connect your deployer wallet
2. Request tBNB (you'll get ~0.5 tBNB)
3. Wait for confirmation (~30 seconds)
4. Verify balance in MetaMask

**Required:** ~0.1 tBNB for deployment

---

#### **Step 2: Deploy Contract to BSC** (10 min)

**Run deployment command:**
```bash
npx hardhat run scripts/deploy.ts --network bscTestnet
```

**Expected Output:**
```
Deploying FlashLoanExecutor...
Constructor args:
  Aave Pool Address: 0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951

FlashLoanExecutor deployed to: 0x... [SAVE THIS ADDRESS]
Deployment transaction: 0x...
Gas used: ~2,500,000
Cost: ~0.025 tBNB

Deployment complete!
```

**⚠️ IMPORTANT:** Save the deployed contract address!

---

#### **Step 3: Verify on BscScan** (5 min)

**Run verification command:**
```bash
npx hardhat verify --network bscTestnet <CONTRACT_ADDRESS> 0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951
```

**Replace `<CONTRACT_ADDRESS>` with your deployed address**

**Expected Output:**
```
Successfully verified contract FlashLoanExecutor on BscScan.
https://testnet.bscscan.com/address/<CONTRACT_ADDRESS>#code
```

**Visit the link to confirm verification ✅**

---

#### **Step 4: Update Chain Config** (2 min)

**Edit `lib/chains.ts`:**

Find the `bscTestnet` section and add your deployed address:

```typescript
bscTestnet: {
  // ... existing config
  flashLoanExecutorAddress: "0xYOUR_BSC_CONTRACT_ADDRESS" as Address, // Add this line
},
```

**Save the file!**

---

#### **Step 5: Test BSC Flash Loan** (10 min)

**Get test tokens:**
1. Visit Aave BSC Testnet Faucet (if available)
2. Or use BSC testnet faucets for USDT, BUSD, etc.

**Test flash loan:**
1. Open your app: `http://localhost:3000`
2. Connect wallet
3. Switch to BSC Testnet in chain selector
4. Select a token (USDT recommended)
5. Enter amount (e.g., 10 USDT)
6. Execute flash loan
7. Verify transaction on BscScan

**Success Criteria:**
- ✅ Transaction succeeds
- ✅ Gas cost < $2
- ✅ Visible on BscScan
- ✅ No errors

---

### **Phase 2: Polygon Mumbai Deployment**

#### **Step 1: Get MATIC for Gas** (5 min)

**Visit Polygon Faucet:**
```
https://faucet.polygon.technology/
```

**Instructions:**
1. Connect your deployer wallet
2. Select "Mumbai" network
3. Request MATIC (you'll get ~0.5 MATIC)
4. Wait for confirmation (~1 minute)
5. Verify balance in MetaMask

**Required:** ~0.2 MATIC for deployment

---

#### **Step 2: Deploy Contract to Polygon** (10 min)

**Run deployment command:**
```bash
npx hardhat run scripts/deploy.ts --network polygonMumbai
```

**Expected Output:**
```
Deploying FlashLoanExecutor...
Constructor args:
  Aave Pool Address: 0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B

FlashLoanExecutor deployed to: 0x... [SAVE THIS ADDRESS]
Deployment transaction: 0x...
Gas used: ~2,500,000
Cost: ~0.075 MATIC

Deployment complete!
```

**⚠️ IMPORTANT:** Save the deployed contract address!

---

#### **Step 3: Verify on PolygonScan** (5 min)

**Run verification command:**
```bash
npx hardhat verify --network polygonMumbai <CONTRACT_ADDRESS> 0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B
```

**Replace `<CONTRACT_ADDRESS>` with your deployed address**

**Expected Output:**
```
Successfully verified contract FlashLoanExecutor on PolygonScan.
https://mumbai.polygonscan.com/address/<CONTRACT_ADDRESS>#code
```

**Visit the link to confirm verification ✅**

---

#### **Step 4: Update Chain Config** (2 min)

**Edit `lib/chains.ts`:**

Find the `polygonMumbai` section and add your deployed address:

```typescript
polygonMumbai: {
  // ... existing config
  flashLoanExecutorAddress: "0xYOUR_POLYGON_CONTRACT_ADDRESS" as Address, // Add this line
},
```

**Save the file!**

---

#### **Step 5: Test Polygon Flash Loan** (10 min)

**Get test tokens:**
1. Visit Aave Polygon Faucet: `https://staging.aave.com/faucet/`
2. Request USDT, USDC, WMATIC, etc.

**Test flash loan:**
1. Open your app: `http://localhost:3000`
2. Connect wallet
3. Switch to Polygon Mumbai in chain selector
4. Select a token (USDC recommended)
5. Enter amount (e.g., 10 USDC)
6. Execute flash loan
7. Verify transaction on PolygonScan

**Success Criteria:**
- ✅ Transaction succeeds
- ✅ Gas cost < $0.05
- ✅ Visible on PolygonScan
- ✅ Ultra-fast confirmation

---

## 🎯 Final Verification

### **Test All Chains:**

**1. Ethereum Sepolia:**
- [ ] Switch to Sepolia
- [ ] Token list shows: DAI, USDC, USDT, WETH, WBTC
- [ ] Execute flash loan
- [ ] Verify on Etherscan

**2. BSC Testnet:**
- [ ] Switch to BSC
- [ ] Token list shows: USDT, BUSD, WBNB, BTCB, ETH
- [ ] Execute flash loan
- [ ] Verify on BscScan

**3. Polygon Mumbai:**
- [ ] Switch to Polygon
- [ ] Token list shows: USDT, USDC, WMATIC, WETH, DAI
- [ ] Execute flash loan
- [ ] Verify on PolygonScan

---

## 📊 Deployment Summary

### **Contract Addresses:**

**Ethereum Sepolia:**
```
FlashLoanExecutor: 0x65C8e3300599242CEFaaa62058c0Aecc05c30D73
Aave Pool: 0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951
Explorer: https://sepolia.etherscan.io/address/0x65C8e3300599242CEFaaa62058c0Aecc05c30D73
```

**BSC Testnet:**
```
FlashLoanExecutor: [YOUR_ADDRESS_HERE]
Aave Pool: 0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951
Explorer: https://testnet.bscscan.com/address/[YOUR_ADDRESS_HERE]
```

**Polygon Mumbai:**
```
FlashLoanExecutor: [YOUR_ADDRESS_HERE]
Aave Pool: 0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B
Explorer: https://mumbai.polygonscan.com/address/[YOUR_ADDRESS_HERE]
```

---

## 💰 Deployment Costs

| Chain | Gas Token | Amount Needed | USD Cost |
|-------|-----------|---------------|----------|
| Sepolia | ETH | 0.01 | Free (faucet) |
| BSC | tBNB | 0.1 | Free (faucet) |
| Polygon | MATIC | 0.2 | Free (faucet) |

**Total Cost:** $0 (all from faucets!) 🎉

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
- **Polygon:** https://staging.aave.com/faucet/

### **RPC Endpoints:**
- **BSC:** https://data-seed-prebsc-1-s1.binance.org:8545
- **Polygon:** https://rpc-mumbai.maticvigil.com

---

## 🚨 Troubleshooting

### **Issue: Deployment fails with "insufficient funds"**
**Solution:** Get more gas tokens from faucet

### **Issue: Verification fails**
**Solution:** 
1. Check API key in `.env`
2. Wait 1-2 minutes after deployment
3. Try verification command again

### **Issue: Transaction reverts**
**Solution:**
1. Check Aave pool has liquidity
2. Verify token address is correct
3. Ensure contract is not paused

### **Issue: Chain not showing in wallet**
**Solution:**
1. Add network manually in MetaMask
2. Use chain ID: 97 (BSC) or 80001 (Polygon)
3. Add RPC URL from config

---

## 📝 Environment Variables

**Add to `.env` file:**

```env
# Existing
PRIVATE_KEY=your_private_key_here
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_key
ETHERSCAN_API_KEY=your_etherscan_key

# New (Optional - for verification)
BSCSCAN_API_KEY=your_bscscan_key
POLYGONSCAN_API_KEY=your_polygonscan_key
```

**Get API Keys:**
- **BscScan:** https://bscscan.com/myapikey
- **PolygonScan:** https://polygonscan.com/myapikey

---

## ✅ Completion Checklist

### **Pre-Deployment:**
- [ ] Wagmi config updated
- [ ] Hardhat config updated
- [ ] Environment variables set
- [ ] Gas tokens obtained

### **BSC Deployment:**
- [ ] Contract deployed
- [ ] Contract verified on BscScan
- [ ] Address added to `lib/chains.ts`
- [ ] Flash loan tested successfully

### **Polygon Deployment:**
- [ ] Contract deployed
- [ ] Contract verified on PolygonScan
- [ ] Address added to `lib/chains.ts`
- [ ] Flash loan tested successfully

### **Final Testing:**
- [ ] All 3 chains work
- [ ] Chain switching works
- [ ] Token lists update correctly
- [ ] Balances display correctly
- [ ] Gas estimation works
- [ ] Transactions succeed

---

## 🎉 Success!

**Once complete, you'll have:**
- ✅ 3 chains live (Sepolia, BSC, Polygon)
- ✅ 15 tokens supported (5 per chain)
- ✅ 75-99% lower fees on BSC/Polygon
- ✅ Full multi-chain flash loan platform
- ✅ Professional, production-ready platform

---

## 📞 Need Help?

**Common Commands:**

```bash
# Deploy to BSC
npx hardhat run scripts/deploy.ts --network bscTestnet

# Deploy to Polygon
npx hardhat run scripts/deploy.ts --network polygonMumbai

# Verify BSC
npx hardhat verify --network bscTestnet <ADDRESS> <POOL_ADDRESS>

# Verify Polygon
npx hardhat verify --network polygonMumbai <ADDRESS> <POOL_ADDRESS>

# Check balance
npx hardhat run scripts/checkBalance.ts --network bscTestnet
```

---

**Ready to deploy? Start with BSC Testnet!** 🚀

**Estimated Total Time:** 2-3 hours for both chains
