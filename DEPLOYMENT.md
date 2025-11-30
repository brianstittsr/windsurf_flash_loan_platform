# FlashLoanExecutor Contract Deployment Guide

## Prerequisites

Before deploying, ensure you have:

1. **Node.js & npm** installed
2. **Alchemy Account** with API key for Sepolia
3. **Wallet with Sepolia ETH** (get from faucet)
4. **Private Key** of deployment wallet

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in:

```bash
# Required for deployment
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_api_key_here
PRIVATE_KEY=your_wallet_private_key_here

# Required for frontend
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```

**⚠️ SECURITY WARNING:**
- Never commit `.env` file to git
- Use a testnet wallet, not your mainnet wallet
- Keep private keys secure

### 3. Get Testnet Resources

#### Sepolia ETH (for gas)
- Alchemy Faucet: https://sepoliafaucet.com/
- Infura Faucet: https://www.infura.io/faucet/sepolia
- Need ~0.5 ETH for deployment + testing

#### Sepolia DAI (for flash loans)
- Aave Faucet: https://staging.aave.com/faucet/
- Select Sepolia network
- Mint DAI tokens to your wallet

## Deployment

### 1. Compile Contracts

```bash
npm run compile
```

Expected output:
```
Compiled 15 Solidity files successfully
```

### 2. Run Tests

```bash
npm run test
```

All tests should pass:
```
  FlashLoanExecutor
    Deployment
      ✓ Should deploy with correct owner
      ✓ Should not be paused initially
      ✓ Should have zero initial statistics
    Access Control
      ✓ Should allow owner to pause
      ... (more tests)

  15 passing (2s)
```

### 3. Deploy to Sepolia

```bash
npm run deploy:sepolia
```

Expected output:
```
🚀 Starting FlashLoanExecutor deployment...

📝 Deploying contracts with account: 0x1234...5678
💰 Account balance: 0.5 ETH

📦 Deploying FlashLoanExecutor...
✅ FlashLoanExecutor deployed to: 0xABCD...EF01
🔗 View on Etherscan: https://sepolia.etherscan.io/address/0xABCD...EF01

💾 Deployment info saved to lib/contracts.json
💾 TypeScript constants saved to lib/contracts.ts

⏳ Waiting for 5 block confirmations...
✅ Confirmations received

🔍 Verifying contract on Etherscan...
✅ Contract verified on Etherscan

🎉 Deployment complete!
```

### 4. Verify Contract (if auto-verification failed)

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS> 0x012bAC54348C0E635dCAc9D5FB99f06F24136C9A
```

## Post-Deployment

### 1. Update Frontend Configuration

The deployment script automatically creates `lib/contracts.ts` with:
- Contract address
- ABI (from compilation)
- Network configuration

### 2. Test the Contract

Visit Etherscan and interact with the contract:
1. Go to contract address on Sepolia Etherscan
2. Navigate to "Write Contract" tab
3. Connect your wallet
4. Try `executeFlashLoan` with:
   - asset: `0xFF34B3d4Aee8ddCd6F9AFFFB6Fe49bD371b8a357` (Sepolia DAI)
   - amount: `100000000000000000000` (100 DAI with 18 decimals)

### 3. Monitor Events

Check "Events" tab on Etherscan to see:
- `FlashLoanExecuted` events
- User statistics
- Transaction details

## Troubleshooting

### Deployment Fails

**Error: Insufficient funds**
- Solution: Get more Sepolia ETH from faucet

**Error: Invalid API key**
- Solution: Check your Alchemy API key in `.env`

**Error: Network connection failed**
- Solution: Check internet connection and Alchemy service status

### Verification Fails

**Error: Already verified**
- This is fine! Contract is already verified

**Error: Invalid constructor arguments**
- Use the correct Pool Address Provider: `0x012bAC54348C0E635dCAc9D5FB99f06F24136C9A`

### Flash Loan Fails

**Error: Insufficient liquidity**
- Solution: Try a smaller amount (Sepolia has limited liquidity)

**Error: ERC20: insufficient allowance**
- Solution: Approve the contract to spend your DAI first

## Contract Addresses

### Sepolia Testnet

**Aave V3 Pool Address Provider:**
`0x012bAC54348C0E635dCAc9D5FB99f06F24136C9A`

**Supported Assets:**
- DAI: `0xFF34B3d4Aee8ddCd6F9AFFFB6Fe49bD371b8a357`
- USDC: `0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8`
- USDT: `0xaA8E23Fb1079EA71e0a56F48a2aA51851D8433D0`

## Next Steps

After successful deployment:

1. ✅ Update `.env` with contract address
2. ✅ Configure frontend to use deployed contract
3. ✅ Test flash loan execution from UI
4. ✅ Monitor gas costs and optimize if needed
5. ✅ Proceed to Epic 1, Story 1.5 (Flash Loan UI)

## Resources

- [Aave V3 Documentation](https://docs.aave.com/developers/getting-started/readme)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Sepolia Etherscan](https://sepolia.etherscan.io/)
- [Alchemy Dashboard](https://dashboard.alchemy.com/)

## Support

If you encounter issues:
1. Check Hardhat console output for errors
2. Verify all environment variables are set
3. Ensure you have sufficient Sepolia ETH
4. Check Alchemy API usage limits
5. Review contract events on Etherscan
