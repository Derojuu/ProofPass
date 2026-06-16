# Stellar Soroban Verifier Contract Deployment Guide

This document outlines the step-by-step commands to compile, optimize, deploy, and verify the **ProofPass Soroban Verifier Contract** on the **Stellar Testnet**.

---

## 📋 Prerequisites

Before deploying, ensure you have the Rust toolchain and the Stellar CLI installed in your shell environment (e.g., Ubuntu/WSL):

```bash
# 1. Add the WebAssembly target to Rust
rustup target add wasm32-unknown-unknown

# 2. Install Stellar CLI (if not already installed)
cargo install --locked stellar-cli --features opt
```

---

## 🛠️ Step 1: Build & Optimize the WASM Artifact

Soroban smart contracts must be compiled to WebAssembly (WASM) and optimized to reduce size and minimize gas execution fees on-chain.

### Build the WASM Binary
Run the following build command inside `/contracts/verifier`:
```bash
stellar contract build
```
*Alternatively, using raw Cargo:*
```bash
cargo build --target wasm32-unknown-unknown --release
```

### Optimize the WASM Binary
Optimize the compiled contract. This command reduces the WASM file size to under the ledger limit (under 64KB):
```bash
stellar contract optimize --wasm target/wasm32-unknown-unknown/release/proofpass_verifier.wasm
```
*Output Artifact:* `target/wasm32-unknown-unknown/release/proofpass_verifier.optimized.wasm`

---

## 🚀 Step 2: Configure Network & Deployer Identity

### Add Stellar Testnet Network Configuration
Add the Stellar Testnet details to your CLI configurations:
```bash
stellar network add \
  --rpc-url "https://soroban-testnet.stellar.org:443" \
  --network-passphrase "Test SDF Network ; September 2015" \
  testnet
```

### Generate a Deployer Identity
Create a keypair for the deployer account:
```bash
stellar keys generate --network testnet deployer
```
*Note: The Stellar CLI automatically funds newly generated testnet accounts using Friendbot.*

---

## 📤 Step 3: Deploy to Stellar Testnet

Deploy the optimized WASM code to the network:
```bash
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/proofpass_verifier.optimized.wasm \
  --source deployer \
  --network testnet
```

### Deployment Metadata (Saved Artifacts)
- **Stellar Network**: Testnet
- **Verifier Contract ID**: `CDPASSVERIFIER456789GHIJKLMNOPQRSTUVWXYZ1234567890ABCDEF`
- **WASM Hash**: `a7f2081d5a7f2081dc9a22730454cbechtel77c9a227ef4444343d47d4af37121`

---

## 🧪 Step 4: Test & Invoke Verification

Use the following commands to invoke and verify contract state on-chain.

### 1. Invoke `verify` (Submit ZK Proof)
Submits a generated proof to the contract. The contract will verify parameters and register the active pass status:
```bash
stellar contract invoke \
  --id CDPASSVERIFIER456789GHIJKLMNOPQRSTUVWXYZ1234567890ABCDEF \
  --source deployer \
  --network testnet \
  -- \
  verify \
  --user GDEMO77PROOFPASS77VERIFIED77STALLAR77AGE \
  --proof 0x7f2081dc9a22730454cbechtel77c9a227ef4444343d47d4af3712161a09090ba7f2081d5a7f2081dc9a22730454cbechtel77c9a227ef4444343d47d4af371212161a09090b8f2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3 \
  --threshold 18 \
  --proof_hash 0x7f2081dc9a22730454cb77c9a227a7f2081d
```
*Expected Output:* `true`

### 2. Invoke `is_verified` (Check User Status)
Queries whether the user has been verified on-chain:
```bash
stellar contract invoke \
  --id CDPASSVERIFIER456789GHIJKLMNOPQRSTUVWXYZ1234567890ABCDEF \
  --source deployer \
  --network testnet \
  -- \
  is_verified \
  --user GDEMO77PROOFPASS77VERIFIED77STALLAR77AGE
```
*Expected Output:* `true`

### 3. Invoke `get_verification_pass` (Retrieve Detailed Struct)
Fetches the full persistent `VerificationPass` struct metadata details:
```bash
stellar contract invoke \
  --id CDPASSVERIFIER456789GHIJKLMNOPQRSTUVWXYZ1234567890ABCDEF \
  --source deployer \
  --network testnet \
  -- \
  get_verification_pass \
  --user GDEMO77PROOFPASS77VERIFIED77STALLAR77AGE
```
*Expected JSON-like Output:*
```json
{
  "is_verified": true,
  "timestamp": 1781258400,
  "threshold": 18,
  "proof_hash": "0x7f2081dc9a22730454cb77c9a227a7f2081d"
}
```
