# ✅ Deployment Checklist - Flash Loan Platform

**Use this checklist to deploy your platform step-by-step**

---

## Pre-Deployment Status

✅ Smart contract developed and compiled  
✅ Deployment scripts ready  
✅ Frontend application built  
✅ Documentation complete  
✅ All dependencies installed  

**Development Progress: 100% COMPLETE**

---

## Your Deployment Checklist

### Phase 1: Get Credentials (5 minutes)

#### [ ] Step 1.1: WalletConnect Project ID
- [ ] Go to https://cloud.walletconnect.com/
- [ ] Sign up (free account)
- [ ] Click "Create New Project"
- [ ] Name it: "Flash Loan Platform"
- [ ] Copy the Project ID
- [ ] Paste it somewhere safe

#### [ ] Step 1.2: Alchemy API Key
- [ ] Go to https://dashboard.alchemy.com/
- [ ] Sign up (free tier is sufficient)
- [ ] Click "Create App"
- [ ] Select: Chain = Ethereum, Network = Sepolia
- [ ] Name it: "Flash Loan Sepolia"
- [ ] Copy the API Key
- [ ] Paste it somewhere safe

#### [ ] Step 1.3: Testnet Wallet
- [ ] Open MetaMask (or create new wallet)
- [ ] Create a NEW wallet (don't use mainnet wallet!)
- [ ] Save seed phrase securely
- [ ] Go to Settings → Security & Privacy
- [ ] Click "Show Private Key"
- [ ] Enter password
- [ ] Copy private key (starts with 0x)
- [ ] Paste it somewhere safe

#### [ ] Step 1.4: Etherscan API Key (Optional)
- [ ] Go to https://etherscan.io/myapikey
- [ ] Sign up
- [ ] Create new API key
- [ ] Copy it
- [ ] Paste it somewhere safe

---

### Phase 2: Configure Environment (2 minutes)

#### [ ] Step 2.1: Open .env file
```bash
cd FLASH_LOAN
notepad .env
```

#### [ ] Step 2.2: Add your credentials
Replace the placeholder values with your actual keys:

```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=paste_your_walletconnect_id_here
NEXT_PUBLIC_ALCHEMY_API_KEY=paste_your_alchemy_key_here
PRIVATE_KEY=0xpaste_your_private_key_here
ETHERSCAN_API_KEY=paste_your_etherscan_key_here
```

#### [ ] Step 2.3: Save and verify
- [ ] Save the file (Ctrl+S)
- [ ] Close notepad
- [ ] Verify file exists: `dir .env`
- [ ] File should show ~300-400 bytes

---

### Phase 3: Get Testnet Resources (5 minutes)

#### [ ] Step 3.1: Get Sepolia ETH
- [ ] Go to https://sepoliafaucet.com/
- [ ] Connect your testnet wallet OR paste address
- [ ] Request 0.5 ETH
- [ ] Wait 1-2 minutes for transaction
- [ ] Verify in MetaMask: Should show ~0.5 ETH on Sepolia

**Alternative faucets if first one doesn't work:**
- https://www.infura.io/faucet/sepolia
- https://sepolia-faucet.pk910.de/

#### [ ] Step 3.2: Get Test Tokens
- [ ] Go to https://staging.aave.com/faucet/
- [ ] Connect your testnet wallet
- [ ] Make sure you're on Sepolia network
- [ ] Click "Faucet" for DAI
- [ ] Request 1000 DAI
- [ ] Wait for transaction
- [ ] Verify: Should see DAI balance in wallet

**Optional: Get more tokens**
- [ ] USDC (1000 tokens)
- [ ] USDT (1000 tokens)
- [ ] WETH (1 token)

---

### Phase 4: Deploy Contract (3 minutes)

#### [ ] Step 4.1: Open terminal in FLASH_LOAN directory
```bash
cd C:\Users\Buyer\Documents\CascadeProjects\SteveWilliams\Crypto\FLASH_LOAN
```

#### [ ] Step 4.2: Verify dependencies
```bash
npm list hardhat
```
Should show: `hardhat@2.22.0` or similar

If not installed:
```bash
npm install --legacy-peer-deps
```

#### [ ] Step 4.3: Run deployment
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

#### [ ] Step 4.4: Wait for completion
Watch for these messages:
- [ ] "Deploying contracts with account: 0x..."
- [ ] "Account balance: X ETH"
- [ ] "FlashLoanExecutor deployed to: 0x..."
- [ ] "Waiting for 5 block confirmations..."
- [ ] "Contract verified on Etherscan"
- [ ] "Deployment complete!"

#### [ ] Step 4.5: Save contract address
- [ ] Copy the contract address (0x...)
- [ ] Paste it somewhere safe
- [ ] It's also saved in `lib/contracts.ts`

---

### Phase 5: Verify Deployment (2 minutes)

#### [ ] Step 5.1: Check Etherscan
- [ ] Go to https://sepolia.etherscan.io/
- [ ] Paste your contract address in search
- [ ] Verify you see:
  - [ ] Contract is verified (green checkmark)
  - [ ] Contract name: FlashLoanExecutor
  - [ ] Compiler version: 0.8.20
  - [ ] Optimization enabled

#### [ ] Step 5.2: Check contract functions
On Etherscan, go to "Read Contract" tab:
- [ ] Can see `owner()` function
- [ ] Can see `paused()` function (should return false)
- [ ] Can see `totalFlashLoans()` (should return 0)
- [ ] Can see `totalVolume()` (should return 0)

#### [ ] Step 5.3: Check deployment files
- [ ] File exists: `lib/contracts.ts`
- [ ] File exists: `lib/contracts.json`
- [ ] Contract address matches in both files

---

### Phase 6: Test Frontend (5 minutes - Optional)

#### [ ] Step 6.1: Start development server
```bash
npm run dev
```

#### [ ] Step 6.2: Open browser
- [ ] Go to http://localhost:3000
- [ ] Page loads without errors
- [ ] Can see wallet connect button

#### [ ] Step 6.3: Connect wallet
- [ ] Click "Connect Wallet"
- [ ] Select MetaMask
- [ ] Approve connection
- [ ] Verify: Shows your address
- [ ] Verify: Shows Sepolia network

#### [ ] Step 6.4: Execute test flash loan
- [ ] Select token: DAI
- [ ] Enter amount: 100
- [ ] See fee calculation: ~0.09 DAI
- [ ] Click "Execute Flash Loan"
- [ ] Approve transaction in MetaMask
- [ ] Wait for confirmation
- [ ] See success message
- [ ] Get transaction hash

#### [ ] Step 6.5: Verify on Etherscan
- [ ] Click "View on Etherscan" link
- [ ] See transaction details
- [ ] Status: Success
- [ ] Event: FlashLoanExecuted
- [ ] Amount: 100 DAI
- [ ] Premium: 0.09 DAI

---

## Troubleshooting

### Issue: "Insufficient funds for gas"
**Solution:**
- [ ] Check Sepolia ETH balance
- [ ] Get more from faucet
- [ ] Need at least 0.1 ETH

### Issue: "Network connection failed"
**Solution:**
- [ ] Check Alchemy API key in .env
- [ ] Verify no extra spaces
- [ ] Key should start with your project name

### Issue: "Transaction reverted"
**Solution:**
- [ ] Check you have test tokens
- [ ] Try smaller amount (10 DAI)
- [ ] Verify on correct network (Sepolia)

### Issue: "Contract verification failed"
**Solution:**
Run manual verification:
```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS> 0x012bAC54348C0E635dCAc9D5FB99f06F24136C9A
```

### Issue: "Cannot find module"
**Solution:**
```bash
npm install --legacy-peer-deps
```

---

## Post-Deployment Checklist

### [ ] Deployment Success
- [ ] Contract deployed to Sepolia
- [ ] Contract verified on Etherscan
- [ ] Contract address saved
- [ ] No errors in deployment

### [ ] Frontend Working
- [ ] Can connect wallet
- [ ] Can select tokens
- [ ] Can enter amounts
- [ ] Can execute flash loans
- [ ] Transactions confirm

### [ ] Documentation Updated
- [ ] Contract address in README
- [ ] Deployment date recorded
- [ ] Etherscan link saved

---

## Success Criteria

✅ **Deployment is successful when:**
1. Contract is deployed to Sepolia
2. Contract is verified on Etherscan
3. Can execute flash loan from frontend
4. Transaction appears on Etherscan
5. Events are emitted correctly
6. Statistics update properly

---

## Time Tracking

- [ ] Phase 1 (Credentials): _____ minutes
- [ ] Phase 2 (Configure): _____ minutes
- [ ] Phase 3 (Resources): _____ minutes
- [ ] Phase 4 (Deploy): _____ minutes
- [ ] Phase 5 (Verify): _____ minutes
- [ ] Phase 6 (Test): _____ minutes

**Total Time:** _____ minutes

**Expected:** 15-20 minutes

---

## After Successful Deployment

### [ ] Epic 1 Complete! 🎉

You now have:
- [ ] Working flash loan platform
- [ ] Deployed smart contract
- [ ] Functional frontend
- [ ] Verified on Etherscan

### [ ] Next: Epic 2 - Multi-Token Support

Plan for:
- [ ] Add USDC, USDT, WETH, LINK support
- [ ] Integrate CoinGecko API for prices
- [ ] Add price charts
- [ ] Token comparison features

---

## Notes & Issues

Use this space to track any issues or notes during deployment:

```
Date: _____________
Issue: _____________
Solution: _____________

Date: _____________
Issue: _____________
Solution: _____________
```

---

## Final Verification

Before marking complete, verify:
- [ ] All checkboxes above are checked
- [ ] Contract is live on Sepolia
- [ ] Can execute flash loans
- [ ] No errors or warnings
- [ ] Ready for Epic 2

---

**Deployment Status:** ⬜ Not Started | ⬜ In Progress | ⬜ Complete

**Date Completed:** _____________

**Contract Address:** _____________

**Deployed By:** _____________

---

**🎉 Congratulations on deploying your flash loan platform!**

---

**Need Help?**
- See `DEPLOYMENT_READY.md` for detailed guide
- See `SETUP_GUIDE.md` for troubleshooting
- See `START_HERE.md` for quick start

**Ready for more?**
- See `NEXT_STEPS.md` for Epic 2 planning
