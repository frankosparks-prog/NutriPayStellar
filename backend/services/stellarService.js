const StellarSdk = require('stellar-sdk');
const { Horizon, Keypair, TransactionBuilder, Operation, Asset, Networks, BASE_FEE } = require('stellar-sdk');
require('dotenv').config();

// Initialize Stellar Server (Testnet)
const server = new Horizon.Server('https://horizon-testnet.stellar.org');

// 1 KES = 0.05 XLM for demonstration purposes
const XLM_PER_KES = 0.05;

const convertKES_to_XLM = (kesAmount) => {
  return (Number(kesAmount) * XLM_PER_KES).toFixed(7); // Stellar uses 7 decimals
};

const convertXLM_to_KES = (xlmAmount) => {
  return (Number(xlmAmount) / XLM_PER_KES).toFixed(2);
};

// Platform Key (Admin)
const platformKey = process.env.PLATFORM_SECRET_KEY
  ? Keypair.fromSecret(process.env.PLATFORM_SECRET_KEY)
  : null;

if (!platformKey) {
  console.error("❌ CRITICAL: PLATFORM_SECRET_KEY is missing from .env");
}

/**
 * Creates a restricted Student Wallet
 * Returns keys to be stored in Wallet model
 */
async function createWallet() {
  try {
    const pair = Keypair.random();

    // In testnet, we can fund with friendbot
    // In mainnet, this would need a funding transaction from the platform wallet
    try {
      const response = await fetch(`https://friendbot.stellar.org?addr=${pair.publicKey()}`);
      if (!response.ok) {
        throw new Error(`Friendbot failed: ${response.statusText}`);
      }
      // Wait for ledger to close successfully
      await response.json();
    } catch (e) {
      console.warn("Friendbot funding failed or timed out", e.message);
    }

    // Set options to assign platform as signer (multisig / custodial control)
    // For now, we return the pair, the controller will handle DB storage
    return {
      publicKey: pair.publicKey(),
      secret: pair.secret()
    };
  } catch (error) {
    console.error("Error creating wallet:", error);
    throw error;
  }
}

/**
 * Fund a wallet (e.g. Sponsor -> Student)
 * Currently just a payment, but semantically distinct
 * amount is in KES
 */
async function fundWallet(sourceSecret, destinationPublicKey, amountInKES) {
  return makePayment(sourceSecret, destinationPublicKey, amountInKES);
}

/**
 * Generic Payment
 * amount is in KES
 */
async function makePayment(sourceSecret, destinationPublicKey, amountInKES) {
  try {
    const xlmAmount = convertKES_to_XLM(amountInKES);
    const sourceKey = Keypair.fromSecret(sourceSecret);
    const account = await server.loadAccount(sourceKey.publicKey());

    const transaction = new TransactionBuilder(account, {
      fee: BASE_FEE,
      networkPassphrase: Networks.TESTNET
    })
      .addOperation(Operation.payment({
        destination: destinationPublicKey,
        asset: Asset.native(),
        amount: xlmAmount
      }))
      .setTimeout(30)
      .build();

    transaction.sign(sourceKey);
    // If multisig is set up, platformKey might also need to sign
    // transaction.sign(platformKey);

    const result = await server.submitTransaction(transaction);
    return result;
  } catch (error) {
    console.error("Payment failed:", error);
    throw error;
  }
}

/**
 * Returns balance in KES
 */
async function getBalance(publicKey) {
  try {
    const account = await server.loadAccount(publicKey);
    const native = account.balances.find(b => b.asset_type === 'native');
    if (native) {
      return convertXLM_to_KES(native.balance);
    }
    return '0.00';
  } catch (error) {
    console.error("Error fetching balance:", error);
    return '0.00';
  }
}

module.exports = {
  createWallet,
  fundWallet,
  makePayment,
  getBalance,
  platformKey,
  convertKES_to_XLM,
  convertXLM_to_KES
};
