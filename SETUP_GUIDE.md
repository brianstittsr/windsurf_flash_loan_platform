# Flash Loan Platform - Setup Guide

## ⚠️ Important: Project Structure Issue

There's a Hardhat configuration conflict between the parent directory and the FLASH_LOAN directory. To resolve this:

### Option 1: Work in FLASH_LOAN Directory Only (Recommended)

The FLASH_LOAN directory is a standalone project. Move it to a separate location:

```bash
# Move FLASH_LOAN to a new location
mv FLASH_LOAN ~/FlashLoanPlatform

# Or on Windows
move FLASH_LOAN C:\Projects\FlashLoanPlatform
```

Then proceed with setup in the new location.

### Option 2: Temporarily Rename Parent Config

```bash
# In the parent Crypto directory
mv hardhat.config.ts hardhat.config.ts.backup

# Now compile in FLASH_LOAN
cd FLASH_LOAN
npx hardhat compile

# Restore parent config when done
cd ..
mv hardhat.config.ts.backup hardhat.config.ts
```

---

## 🚀 Quick Start (After Resolving Conflict)

### 1. Install Dependencies

```bash
cd FLASH_LOAN
npm install --legacy-peer-deps
```

### 2. Configure Environment

Create `.env` file:

```bash
# Copy example
cp .env.example .env

# Edit .env and add:
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_id
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_key
PRIVATE_KEY=your_testnet_private_key
ETHERSCAN_API_KEY=your_etherscan_key  # Optional, for verification
```

### 3. Get Testnet Resources

**Sepolia ETH:**
- https://sepoliafaucet.com/
- https://www.infura.io/faucet/sepolia
- Need ~0.5 ETH for deployment

**Sepolia DAI:**
- https://staging.aave.com/faucet/
- Select Sepolia network
- Mint DAI tokens

### 4. Compile Contracts

```bash
npx hardhat compile
```

Expected output:
```
Compiled 15 Solidity files successfully
```

### 5. Run Tests

```bash
npx hardhat test
```

Expected: 15+ tests passing

### 6. Deploy to Sepolia

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

This will:
- Deploy FlashLoanExecutor contract
- Verify on Etherscan
- Save address to `lib/contracts.ts`
- Save deployment info to `lib/contracts.json`

### 7. Start Frontend

```bash
npm run dev
```

Visit: http://localhost:3000

---

## 📁 Project Structure

```
FLASH_LOAN/
├── contracts/
│   ├── FlashLoanExecutor.sol      # Main contract
│   └── mocks/
│       └── MockERC20.sol           # Test token
├── test/
│   └── FlashLoanExecutor.test.js  # Test suite
├── scripts/
│   └── deploy.js                   # Deployment script
├── lib/
│   └── contracts.ts                # Contract config (generated)
├── src/
│   ├── app/                        # Next.js pages
│   ├── components/
│   │   └── FlashLoan/              # Flash loan components
│   ├── hooks/
│   │   └── useFlashLoan.ts         # Custom hooks
│   └── wagmi.ts                    # Wagmi configuration
├── hardhat.config.cjs              # Hardhat config
├── package.json
├── .env.example
├── DEPLOYMENT.md                   # Deployment guide
└── PROGRESS.md                     # Development progress
```

---

## 🔧 Troubleshooting

### "Cannot find module hardhat/config"

**Cause:** Hardhat is looking at parent directory's config file

**Solution:** 
- Move FLASH_LOAN to standalone directory, OR
- Temporarily rename parent hardhat.config.ts

### "ERESOLVE could not resolve"

**Cause:** Dependency conflicts

**Solution:**
```bash
npm install --legacy-peer-deps
```

### "Insufficient funds for gas"

**Cause:** Not enough Sepolia ETH

**Solution:** Get more from faucets listed above

### "Network connection failed"

**Cause:** Invalid or missing Alchemy API key

**Solution:** Check `.env` file has correct `NEXT_PUBLIC_ALCHEMY_API_KEY`

---

## ✅ Verification Checklist

Before deploying:

- [ ] Dependencies installed (`npm install --legacy-peer-deps`)
- [ ] `.env` file configured with all keys
- [ ] Sepolia ETH in wallet (~0.5 ETH)
- [ ] Contracts compile successfully
- [ ] Tests pass
- [ ] Alchemy API key valid
- [ ] WalletConnect project ID valid

After deploying:

- [ ] Contract deployed to Sepolia
- [ ] Contract verified on Etherscan
- [ ] Contract address saved to `lib/contracts.ts`
- [ ] Frontend connects to Sepolia
- [ ] Can execute test flash loan
- [ ] Transaction appears on Etherscan

---

## 📚 Resources

**Aave V3 Documentation:**
- https://docs.aave.com/developers/

**Hardhat Documentation:**
- https://hardhat.org/docs

**Sepolia Faucets:**
- https://sepoliafaucet.com/
- https://www.infura.io/faucet/sepolia

**Aave Faucet:**
- https://staging.aave.com/faucet/

**Etherscan Sepolia:**
- https://sepolia.etherscan.io/

**Alchemy Dashboard:**
- https://dashboard.alchemy.com/

---

## 🎯 Next Steps After Setup

1. **Test Flash Loan Execution**
   - Connect wallet to Sepolia
   - Select DAI token
   - Enter amount (e.g., 100 DAI)
   - Execute flash loan
   - Verify on Etherscan

2. **Monitor Statistics**
   - Check user flash loan count
   - Check total volume
   - View transaction history

3. **Proceed to Epic 2**
   - Add more tokens (USDC, USDT, WETH, LINK)
   - Integrate CoinGecko API for prices
   - Add price charts

---

## 💡 Tips

- **Start Small:** Test with 10-100 DAI first
- **Check Gas:** Sepolia gas prices can vary
- **Monitor Limits:** Aave has liquidity limits on testnet
- **Save Addresses:** Keep track of deployed contract addresses
- **Test Thoroughly:** Try different amounts and tokens

---

**Need Help?**

Check the following files:
- `DEPLOYMENT.md` - Detailed deployment instructions
- `PROGRESS.md` - Current development status
- `README.md` - Project overview

---

**Last Updated:** 2025-11-30  
**Status:** Ready for deployment (after resolving config conflict)
