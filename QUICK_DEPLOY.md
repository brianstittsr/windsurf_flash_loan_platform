# ⚡ Quick Deployment Guide - BSC & Polygon

**Time Required:** 2-3 hours  
**Cost:** $0 (all testnet faucets)

---

## 🚀 Quick Start

### **Pre-Flight Check:**
- [ ] Node.js installed
- [ ] Hardhat installed (`npm install`)
- [ ] `.env` file has `PRIVATE_KEY`
- [ ] Deployer wallet has some ETH on Sepolia (for testing)

---

## 📋 BSC Testnet Deployment (30-60 min)

### **Step 1: Get tBNB** (5 min)
```
1. Visit: https://testnet.bnbchain.org/faucet-smart
2. Connect your deployer wallet
3. Click "Give me BNB"
4. Wait 30 seconds
5. Verify: Check MetaMask balance
```

**Need:** 0.1 tBNB  
**Get:** 0.5 tBNB (free)

---

### **Step 2: Deploy Contract** (10 min)
```bash
npx hardhat run scripts/deploy.ts --network bscTestnet
```

**Expected Output:**
```
Deploying FlashLoanExecutor...
Aave Pool: 0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951
Deployed to: 0x...
Gas used: ~2,500,000
Cost: ~0.025 tBNB
```

**⚠️ SAVE THE ADDRESS!**

---

### **Step 3: Verify Contract** (5 min)
```bash
npx hardhat verify --network bscTestnet <YOUR_ADDRESS> 0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951
```

**Replace `<YOUR_ADDRESS>` with deployed address**

**Success:**
```
✅ Successfully verified
https://testnet.bscscan.com/address/<YOUR_ADDRESS>#code
```

---

### **Step 4: Update Config** (2 min)

**Edit `lib/chains.ts`:**

Find line ~50 (bscTestnet section):
```typescript
bscTestnet: {
  // ... existing config
  flashLoanExecutorAddress: "0xYOUR_BSC_ADDRESS" as Address, // ADD THIS LINE
},
```

**Save file!**

---

### **Step 5: Test BSC** (10 min)

```bash
# Start dev server
npm run dev

# Open browser
http://localhost:3000

# Test:
1. Connect wallet
2. Switch to BSC Testnet
3. Select USDT token
4. Enter amount: 10
5. Execute flash loan
6. Verify on BscScan
```

**Success Criteria:**
- ✅ Transaction succeeds
- ✅ Gas < $2
- ✅ Visible on BscScan

---

## 📋 Polygon Mumbai Deployment (30-60 min)

### **Step 1: Get MATIC** (5 min)
```
1. Visit: https://faucet.polygon.technology/
2. Select "Mumbai" network
3. Paste your address
4. Click "Submit"
5. Wait 1 minute
6. Verify: Check MetaMask balance
```

**Need:** 0.2 MATIC  
**Get:** 0.5 MATIC (free)

---

### **Step 2: Deploy Contract** (10 min)
```bash
npx hardhat run scripts/deploy.ts --network polygonMumbai
```

**Expected Output:**
```
Deploying FlashLoanExecutor...
Aave Pool: 0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B
Deployed to: 0x...
Gas used: ~2,500,000
Cost: ~0.075 MATIC
```

**⚠️ SAVE THE ADDRESS!**

---

### **Step 3: Verify Contract** (5 min)
```bash
npx hardhat verify --network polygonMumbai <YOUR_ADDRESS> 0x6C9fB0D5bD9429eb9Cd96B85B81d872281771E6B
```

**Replace `<YOUR_ADDRESS>` with deployed address**

**Success:**
```
✅ Successfully verified
https://mumbai.polygonscan.com/address/<YOUR_ADDRESS>#code
```

---

### **Step 4: Update Config** (2 min)

**Edit `lib/chains.ts`:**

Find line ~100 (polygonMumbai section):
```typescript
polygonMumbai: {
  // ... existing config
  flashLoanExecutorAddress: "0xYOUR_POLYGON_ADDRESS" as Address, // ADD THIS LINE
},
```

**Save file!**

---

### **Step 5: Test Polygon** (10 min)

```bash
# Dev server should still be running
# Open browser: http://localhost:3000

# Test:
1. Connect wallet
2. Switch to Polygon Mumbai
3. Select USDC token
4. Enter amount: 10
5. Execute flash loan
6. Verify on PolygonScan
```

**Success Criteria:**
- ✅ Transaction succeeds
- ✅ Gas < $0.05
- ✅ Visible on PolygonScan
- ✅ Ultra-fast confirmation

---

## ✅ Final Verification

### **Test All 3 Chains:**

**Sepolia:**
```
1. Switch to Sepolia
2. Select DAI
3. Execute flash loan
4. Verify on Etherscan
✅ Should work (already deployed)
```

**BSC:**
```
1. Switch to BSC
2. Select USDT
3. Execute flash loan
4. Verify on BscScan
✅ Should work (just deployed)
```

**Polygon:**
```
1. Switch to Polygon
2. Select USDC
3. Execute flash loan
4. Verify on PolygonScan
✅ Should work (just deployed)
```

---

## 🎉 Success!

**You now have:**
- ✅ 3 chains live
- ✅ 15 tokens supported
- ✅ 75-99% lower fees
- ✅ Multi-chain flash loan platform

---

## 🔗 Quick Links

**Faucets:**
- BSC: https://testnet.bnbchain.org/faucet-smart
- Polygon: https://faucet.polygon.technology/

**Block Explorers:**
- BSC: https://testnet.bscscan.com/
- Polygon: https://mumbai.polygonscan.com/

**Your App:**
- Local: http://localhost:3000

---

## 🚨 Troubleshooting

**Issue: "insufficient funds"**
```
Solution: Get more tokens from faucet
```

**Issue: "nonce too high"**
```
Solution: Reset account in MetaMask
Settings → Advanced → Reset Account
```

**Issue: "verification failed"**
```
Solution: Wait 1-2 minutes, try again
```

**Issue: "network not found"**
```
Solution: Add network manually in MetaMask
BSC: Chain ID 97
Polygon: Chain ID 80001
```

---

## 📝 Deployment Log

**Track your deployments:**

```
Ethereum Sepolia:
Address: 0x65C8e3300599242CEFaaa62058c0Aecc05c30D73
Deployed: 2025-11-30
Status: ✅ Verified

BSC Testnet:
Address: _________________
Deployed: _________________
Status: ⬜ Pending

Polygon Mumbai:
Address: _________________
Deployed: _________________
Status: ⬜ Pending
```

---

## ⏱️ Time Breakdown

- BSC faucet: 5 min
- BSC deploy: 10 min
- BSC verify: 5 min
- BSC config: 2 min
- BSC test: 10 min
- **BSC Total: 32 min**

- Polygon faucet: 5 min
- Polygon deploy: 10 min
- Polygon verify: 5 min
- Polygon config: 2 min
- Polygon test: 10 min
- **Polygon Total: 32 min**

- Final testing: 30 min

**Grand Total: ~90 minutes**

---

## 🎯 Next Steps After Deployment

**Immediate:**
1. ✅ Test all features on all chains
2. ✅ Document contract addresses
3. ✅ Update README

**This Week:**
1. Get test tokens from Aave faucets
2. Test with larger amounts
3. Share with friends for feedback

**Next Week:**
1. Plan mainnet deployment
2. Security audit
3. Marketing preparation

---

**Ready to deploy? Start with BSC!** 🚀

**Command to run:**
```bash
npx hardhat run scripts/deploy.ts --network bscTestnet
```
