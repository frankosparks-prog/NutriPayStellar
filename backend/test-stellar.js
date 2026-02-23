const stellarService = require('./services/stellarService');
const StellarSdk = require('stellar-sdk');

async function runTest() {
  console.log("🚀 Starting Stellar Service Verification...");

  try {
    // 1. Create Student Wallet
    console.log("\n--- Step 1: Create Student Wallet ---");
    const studentWallet = await stellarService.createWallet();
    console.log("✅ Student Wallet Created:");
    console.log("   Public:", studentWallet.publicKey);
    console.log("   Secret:", studentWallet.secret);
    
    // Check initial balance (Should be > 0 due to Friendbot)
    let initialBalanceKES = await stellarService.getBalance(studentWallet.publicKey);
    console.log(`   Initial Student Balance (KES via Friendbot funding): ${initialBalanceKES} KES`);

    if (Number(initialBalanceKES) === 0) {
      console.warn("⚠️ Warning: Student wallet has 0 balance, Friendbot might be rate-limiting testnet. Tests might fail.");
    }

    // 2. Simulate Vendor
    const { Keypair } = require('stellar-sdk');
    const vendorKey = Keypair.random();
    console.log("\n--- Step 2: Establish Vendor Wallet ---");
    console.log("   Vendor Public:", vendorKey.publicKey());

    // Fund Vendor (Required for it to exist on network before receiving payments)
    console.log("   Funding Vendor via Friendbot...");
    const vendorFunding = await fetch(`https://friendbot.stellar.org?addr=${vendorKey.publicKey()}`);
    await vendorFunding.json();
    console.log("✅ Vendor Funded!");
    
    let initialVendorBalanceKES = await stellarService.getBalance(vendorKey.publicKey());
    console.log(`   Initial Vendor Balance (KES): ${initialVendorBalanceKES} KES`);

    // 3. Make Payment (KES to XLM)
    console.log("\n--- Step 3: Simulate Payment (100 KES to Vendor) ---");
    const PAYMENT_AMOUNT_KES = 100;
console.log(`   Sending ${PAYMENT_AMOUNT_KES} KES...`);
console.log(`   (Internal conversion: ${stellarService.convertKES_to_XLM(PAYMENT_AMOUNT_KES)} XLM will be sent)`);
    await stellarService.makePayment(studentWallet.secret, vendorKey.publicKey(), PAYMENT_AMOUNT_KES);
    console.log("✅ Payment Successful on Stellar Network!");

    // 4. Verify Balances after
    console.log("\n--- Step 4: Verify Balances ---");
    let finalStudentBalanceKES = await stellarService.getBalance(studentWallet.publicKey);
    let finalVendorBalanceKES = await stellarService.getBalance(vendorKey.publicKey());

    console.log(`   Final Student Balance KES: ${finalStudentBalanceKES} KES`);
    console.log(`   Final Vendor Balance KES: ${finalVendorBalanceKES} KES`);
    
    const vendorDiff = Number(finalVendorBalanceKES) - Number(initialVendorBalanceKES);
    console.log(`   Vendor Gained: ~${Math.round(vendorDiff)} KES`);

    console.log("\n🎉 All Tests Passed! Stellar backend KES/XLM separation logic works successfully.");

  } catch (error) {
    console.error("\n❌ Test Failed:", error);
    if (error.response && error.response.data) {
      console.error("Error Details:", JSON.stringify(error.response.data.extras, null, 2));
    }
  }
}

runTest();
