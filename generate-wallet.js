// Generate a test wallet for deployment
const { ethers } = require('ethers');

console.log('\n🔑 Generating Test Wallet...\n');

const wallet = ethers.Wallet.createRandom();

console.log('✅ Test Wallet Generated!\n');
console.log('Address:', wallet.address);
console.log('Private Key:', wallet.privateKey);
console.log('\n⚠️  IMPORTANT:');
console.log('1. This is a TEST wallet - use for Sepolia testnet ONLY');
console.log('2. Save this address:', wallet.address);
console.log('3. You\'ll need Sepolia ETH at this address');
console.log('4. Get ETH from: https://sepoliafaucet.com/');
console.log('\n📝 Add this to your .env file:');
console.log(`PRIVATE_KEY=${wallet.privateKey}`);
console.log('\n');
