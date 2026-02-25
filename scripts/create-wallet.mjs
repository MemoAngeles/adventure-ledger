/**
 * Create Wandering Wex's Solana Wallet
 * Uses Coinbase Developer Platform SDK
 * 
 * Run: node scripts/create-wallet.mjs
 */

import { CdpClient } from "@coinbase/cdp-sdk";
import fs from "fs";
import path from "path";

// Configuration
const CONFIG = {
  projectId: "8155a1fb-0ffc-44dc-8d72-e7a80d95e0d8",
  // The wallet secret - load from file or environment variable
  walletSecretPath: "./wallet-secret.pem",
  accountName: "wandering-wex",
  network: "solana-mainnet" // or "solana-devnet" for testing
};

async function main() {
  console.log("🧥 Creating Wandering Wex's Wallet...\n");

  // Load wallet secret
  let walletSecret;
  try {
    if (fs.existsSync(CONFIG.walletSecretPath)) {
      walletSecret = fs.readFileSync(CONFIG.walletSecretPath, "utf-8").trim();
      console.log("✅ Loaded wallet secret from file");
    } else if (process.env.CDP_WALLET_SECRET) {
      walletSecret = process.env.CDP_WALLET_SECRET;
      console.log("✅ Loaded wallet secret from environment");
    } else {
      console.error("❌ No wallet secret found!");
      console.log("\nPlease either:");
      console.log("  1. Create wallet-secret.pem with your secret");
      console.log("  2. Set CDP_WALLET_SECRET environment variable");
      process.exit(1);
    }
  } catch (err) {
    console.error("❌ Error loading wallet secret:", err.message);
    process.exit(1);
  }

  // Initialize CDP client
  console.log("\n📡 Connecting to Coinbase Developer Platform...");
  
  const client = new CdpClient({
    apiKeyId: CONFIG.projectId,
    apiKeySecret: walletSecret,
  });

  try {
    // Create Solana account
    console.log("\n🔧 Creating Solana account...");
    
    const account = await client.createAccount({
      name: CONFIG.accountName,
      network: CONFIG.network,
    });

    console.log("\n✨ Wallet Created Successfully!\n");
    console.log("================================");
    console.log(`Name:    ${account.name}`);
    console.log(`Address: ${account.address}`);
    console.log(`Network: ${account.network}`);
    console.log("================================\n");

    // Save wallet info
    const walletInfo = {
      name: account.name,
      address: account.address,
      network: account.network,
      createdAt: new Date().toISOString(),
      character: "Wandering Wex",
      purpose: "KillaBears Adventure Ledger merchant transactions"
    };

    const outputPath = "./wex-wallet.json";
    fs.writeFileSync(outputPath, JSON.stringify(walletInfo, null, 2));
    console.log(`📄 Wallet info saved to: ${outputPath}`);

    console.log("\n🦖 Wandering Wex is ready for business!");
    console.log("Fund this wallet with SOL to enable transactions.\n");

  } catch (err) {
    console.error("❌ Error creating account:", err.message);
    
    if (err.message.includes("authentication")) {
      console.log("\n💡 Tip: Make sure your wallet secret is correct");
    }
    
    process.exit(1);
  }
}

main();
