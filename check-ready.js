// Check if environment is ready for deployment
require('dotenv').config();

console.log('\n🔍 Checking Deployment Readiness...\n');

const checks = {
  walletConnect: !!process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID && 
                 process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID !== 'your_project_id_here',
  alchemy: !!process.env.NEXT_PUBLIC_ALCHEMY_API_KEY && 
           process.env.NEXT_PUBLIC_ALCHEMY_API_KEY !== 'your_alchemy_key_here',
  privateKey: !!process.env.PRIVATE_KEY && 
              process.env.PRIVATE_KEY !== 'your_testnet_private_key_here' &&
              process.env.PRIVATE_KEY.length >= 64,
};

console.log('Environment Variables:');
console.log(`  WalletConnect Project ID: ${checks.walletConnect ? '✅ Configured' : '❌ Missing'}`);
console.log(`  Alchemy API Key: ${checks.alchemy ? '✅ Configured' : '❌ Missing'}`);
console.log(`  Private Key: ${checks.privateKey ? '✅ Configured' : '❌ Missing'}`);

const allReady = checks.walletConnect && checks.alchemy && checks.privateKey;

console.log('\n' + '='.repeat(50));
if (allReady) {
  console.log('✅ READY TO DEPLOY!');
  console.log('\nNext step: Run deployment');
  console.log('  npx hardhat run scripts/deploy.js --network sepolia');
} else {
  console.log('❌ NOT READY - Missing configuration');
  console.log('\nWhat you need to do:');
  if (!checks.walletConnect) {
    console.log('  1. Get WalletConnect Project ID from https://cloud.walletconnect.com/');
  }
  if (!checks.alchemy) {
    console.log('  2. Get Alchemy API Key from https://dashboard.alchemy.com/');
  }
  if (!checks.privateKey) {
    console.log('  3. Add your testnet wallet private key (64+ characters)');
  }
  console.log('\nThen edit .env file and add your keys');
  console.log('See DEPLOYMENT_CHECKLIST.md for detailed instructions');
}
console.log('='.repeat(50) + '\n');

process.exit(allReady ? 0 : 1);
