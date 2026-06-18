# ProofPass: Privacy-Preserving Compliance Verification on Stellar


<img width="1536" height="1024" alt="banner" src="https://github.com/user-attachments/assets/41819ff0-edaa-4db2-89d8-012e6f53d289" />

**Track:** Real-World ZK on Stellar

**Stellar Network:** Testnet

**Tagline:** *Prove you qualify. Reveal nothing.*

---

## Project Resources

**Quick Access Links:**

- **Live verifier contract (HashScan-equivalent):** https://stellar.expert/explorer/testnet/contract/CBGC3STW2NLLZCSN6JUB5HQNKHPU5XDN7FRAOGU6WQX2NZBI2R3ONFK5
- **Example on-chain verification transaction:** https://stellar.expert/explorer/testnet/tx/dd3a7229976800b31565b9e37221cb89a0c07f1066182645d179049ab1e956fc
- **Local prove flow (after `pnpm dev`):** http://localhost:3000/prove
- **Demo Video:** https://youtu.be/cTpXPXBmAlg
- **Live URL:** https://proofpass-alpha.vercel.app/

---

## Project Overview

**ProofPass** tackles a problem at the heart of Africa's digital-finance boom: how do you satisfy **KYC and compliance** requirements — proving someone is over 18, a resident, or not on a sanctions list — **without forcing them to hand over and store sensitive personal data** in systems that are frequently breached and weakly regulated?

ProofPass answers this with **zero-knowledge cryptography on Stellar**. A user proves a claim about themselves (e.g. *age ≥ 18*) using a **Noir zero-knowledge circuit that runs entirely in their browser**. The resulting **UltraHonk proof** is then **cryptographically verified by a Soroban smart contract on Stellar** — the chain mathematically confirms the claim is true while the underlying data (the actual birthdate) never leaves the user's device and never touches the network.

The result is **compliance without surveillance**: regulators and providers get a verifiable, on-chain attestation; users keep custody of their personal data.

---

## At a Glance

| Item | Clear statement |
|---|---|
| **What we are doing** | ProofPass is building a privacy-preserving compliance flow where a user proves they meet an age requirement without revealing their actual age or uploading raw identity data. |
| **What is implemented today** | The current working flow proves `age >= threshold` and verifies that proof on Stellar Testnet. |
| **What problem we are solving** | Traditional KYC usually asks users to overshare sensitive data, and it forces providers to store data they do not actually need to keep. |
| **How we are solving it** | We generate a zero-knowledge proof in the browser with Noir + UltraHonk, then send only the proof and public inputs to a Soroban smart contract on Stellar for cryptographic verification. |
| **Why this is real** | There is a deployed verifier contract on Stellar Testnet, a real verification transaction on-chain, and a live `/prove` flow that reproduces the process end to end. |

## What ZK Is Doing In ProofPass

Zero-knowledge is the core trust mechanism in this project. It is not cosmetic, and it is not just used for branding.

- The Noir circuit proves the statement `age >= threshold`.
- The user's `age` is the private input, so it stays on the user's device during witness generation and proof creation.
- The proof shows that the claim is true without exposing the actual age value.
- The Soroban verifier contract checks whether that proof is mathematically valid.
- If the proof is tampered with or does not match the claim, the on-chain verification fails.

That makes the ZK layer load-bearing: without it, ProofPass would have to either collect raw personal data or fall back to a normal trust-me compliance check.

## How ZK And Stellar Work Together

ProofPass uses both technologies in a meaningful way, and each one has a distinct job:

1. **ZK handles privacy-preserving proof generation.** The browser runs the Noir circuit and generates an UltraHonk proof locally.
2. **Stellar handles public verification and settlement of trust.** The proof is submitted to a Soroban contract on Stellar Testnet.
3. **Freighter handles user-controlled signing.** The user signs the verification transaction from their own wallet.
4. **Soroban handles the actual verifier execution.** The contract runs `verify_proof` against the circuit verification key stored at deploy time.
5. **Stellar provides the audit trail.** The outcome is anchored in a real transaction that can be inspected on Stellar Expert.

This is why the ZK is load-bearing in ProofPass: the system's privacy claim depends on the proof, and the system's shared verifiability depends on Stellar.

## What We Are Solving And How We Solve It

### The problem

Compliance teams often need a binary answer such as "is this user over 18?" but current onboarding flows usually collect far more than that: full IDs, birthdates, addresses, and other sensitive records. That creates unnecessary data custody, breach exposure, and repeated resubmission across services.

### Our approach

ProofPass reduces the question to the minimum claim that must be proven.

1. The user enters their age locally in the app.
2. The Noir circuit encodes the policy rule `age >= threshold`.
3. `@noir-lang/noir_js` generates the witness and `@aztec/bb.js` produces an UltraHonk proof in the browser.
4. Only the proof bytes and public inputs are sent to Stellar.
5. The Soroban contract verifies the proof on-chain.
6. The app returns a verifiable result instead of exposing personal data.

### What makes this better than a normal KYC upload flow

- **Less data exposure:** the provider does not need the raw age or birthdate to check eligibility.
- **Lower storage risk:** there is less sensitive data sitting in centralized databases.
- **Verifiable compliance:** the result is backed by cryptographic proof, not a screenshot or unchecked claim.
- **Auditable verification:** the proof check is tied to a real Stellar transaction.
- **Better user trust:** users keep control of their private inputs.

## Target Audience

ProofPass is designed for:

- fintech apps that must enforce age or eligibility rules during onboarding
- remittance and payment products serving users across multiple jurisdictions
- wallets, stablecoin issuers, and tokenized finance products that need lightweight compliance checks
- compliance teams that need a yes/no eligibility result without taking custody of raw documents
- privacy-conscious users who want to prove qualification without oversharing

## Why This Approach Has An Advantage

- It gives providers a compliance signal without forcing full identity disclosure.
- It reduces the amount of personal data that can be leaked, sold, or mishandled.
- It uses Stellar Testnet today, so the verifier flow is inspectable and demonstrable rather than theoretical.
- It fits low-cost, high-volume verification better than expensive on-chain verification environments.
- It provides a base pattern that can later expand from age checks to other compliance claims.

## How To See The Project Working

- Open the **live verifier contract** and **example verification transaction** in the links above to see that the verifier is deployed and used on Stellar Testnet.
- Run `pnpm dev`, open `http://localhost:3000/prove`, and generate a proof with an age above the threshold.
- Connect Freighter, sign the transaction, and submit the proof to the Soroban verifier contract.
- Confirm the success state in the app and inspect the resulting transaction on Stellar Expert.
- Review the negative-test section later in this README to see that tampered proofs are rejected.

---

## The Problem

Across African markets, hundreds of millions of people are onboarding to mobile money, cross-border remittances, and tokenized financial products. Every one of those onboardings triggers **KYC/AML obligations**. Today that means:

- Users **upload full ID documents** and hand over birthdate, address, and ID number.
- That data is **stored in centralized databases** that are routinely breached.
- The **same data is re-shared** with every new provider, multiplying exposure.
- Data-protection enforcement is often **thin**, so leaked data has real-world consequences.

The core issue: traditional KYC conflates **proving eligibility** with **revealing identity**. Zero-knowledge proofs break that link — and Stellar's recent protocol upgrades make verifying those proofs on-chain cheap enough to do at population scale.

---

## How ProofPass Works (Zero-Knowledge + Stellar)

ProofPass is built on a two-part trust system: **off-chain proof generation** and **on-chain proof verification**, bridged by the user's Stellar wallet.

### The zero-knowledge layer is load-bearing

The ZK is not decorative — it is the entire mechanism by which privacy and compliance coexist:

1. **Circuit** — A Noir circuit (`circuits/src/main.nr`) encodes the rule `assert(age >= threshold)`. `age` is a **private** input; `threshold` is a **public** input. The circuit proves the inequality holds without exposing `age`.

2. **Proof generation (client-side)** — The browser executes the circuit against the user's real age using **`@noir-lang/noir_js`** (witness generation) and **`@aztec/bb.js`** (Barretenberg **UltraHonk**, keccak oracle). It produces a **14,592-byte cryptographic proof**. The private input never leaves the device.

3. **On-chain verification** — The proof and its public inputs are submitted to a **Soroban smart contract** on Stellar that runs **full UltraHonk verification** against the circuit's verification key (baked into the contract at deploy time). A valid proof returns `Ok`; a tampered proof is rejected with `VerificationFailed`.

### Why this is meaningful

The contract is not doing a sanity check or an honour-system lookup — it performs the **actual elliptic-curve pairing and sumcheck verification** of the SNARK on-chain. This is made affordable by Stellar's **Protocol 25 ("X-Ray")** and **Protocol 26 ("Yardstick")** upgrades, which added native **BN254 host functions** and **Poseidon hashing**, moving heavy ZK math into the host layer.

---

## Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js 15)                          │
│                       http://localhost:3000                            │
│  ┌────────────┐  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐   │
│  │  Landing   │  │  Prove Flow  │  │   Wallet     │  │ Verification│   │
│  │  (ZK story)│  │  (/prove)    │  │  (Freighter) │  │   Result UI │   │
│  └─────┬──────┘  └──────┬───────┘  └──────┬───────┘  └──────┬──────┘   │
└────────┼────────────────┼─────────────────┼─────────────────┼─────────┘
         │                │                 │                 │
         │        ┌───────▼─────────────────▼───────┐         │
         │        │   CLIENT-SIDE ZK ENGINE (WASM)   │         │
         │        │  ┌───────────────────────────┐   │         │
         │        │  │ @noir-lang/noir_js        │   │         │
         │        │  │  → witness generation     │   │         │
         │        │  ├───────────────────────────┤   │         │
         │        │  │ @aztec/bb.js (UltraHonk)   │   │         │
         │        │  │  → keccak proof (14.5 KB)  │   │         │
         │        │  └───────────────────────────┘   │         │
         │        │   Private input NEVER leaves     │         │
         │        │   the browser.                   │         │
         │        └──────────────┬───────────────────┘         │
         │                       │ proof + public inputs       │
         │            ┌──────────▼──────────────┐              │
         │            │  services/stellar.service │             │
         │            │  build → simulate → sign  │◄────────────┘
         │            │  (Freighter) → submit     │
         │            └──────────┬────────────────┘
         │                       │ verify_proof(public_inputs, proof)
         │            ┌──────────▼─────────────────────────────┐
         │            │       STELLAR SOROBAN (Testnet)        │
         │            │  ┌──────────────────────────────────┐  │
         │            │  │  UltraHonk Verifier Contract     │  │
         │            │  │  - VK baked in at deploy         │  │
         │            │  │  - verify_proof() runs full      │  │
         │            │  │    UltraHonk verification        │  │
         │            │  │  - Ok | VerificationFailed       │  │
         │            │  └──────────────────────────────────┘  │
         │            │  ┌──────────────────────────────────┐  │
         │            │  │  Soroban RPC + Stellar Expert     │  │
         │            │  │  (explorer / receipt)            │  │
         │            │  └──────────────────────────────────┘  │
         │            └────────────────────────────────────────┘
         │                       │ Ok + tx hash
         └───────────────────────┘  → ✓ Verified result screen
```

### Data Flow

```
1. User enters their age (private) and the public threshold (18).
2. Browser runs the Noir circuit → witness (noir_js).
3. Browser generates an UltraHonk proof with keccak oracle (bb.js).
       → Private age is consumed locally; only the proof + public input leave.
4. User connects Freighter; their Stellar address becomes the signer.
5. stellar.service builds a verify_proof(public_inputs, proof) transaction.
6. Soroban RPC simulates it → the contract verifies the proof cryptographically.
7. Freighter signs the transaction; it is submitted to Stellar Testnet.
8. The contract returns Ok (valid) or VerificationFailed (invalid/tampered).
9. The app confirms the transaction and shows ✓ Verified + the on-chain receipt
   (contract ID, transaction hash, timestamp, Stellar Expert link).
```

---

## Deployed IDs (Stellar Testnet)

**Critical infrastructure:**

| Resource | ID |
|---|---|
| **UltraHonk Verifier Contract** | `CBGC3STW2NLLZCSN6JUB5HQNKHPU5XDN7FRAOGU6WQX2NZBI2R3ONFK5` |
| **Deployer / Operator Account** | `GCITUHFQXLCN54LOYXQ3NL3K7AB2XDKSVQJQY7X3BHMTYXYKCUI637XC` |
| **Example verification tx (valid proof → `Ok`)** | `dd3a7229976800b31565b9e37221cb89a0c07f1066182645d179049ab1e956fc` |
| **Network** | Stellar Testnet |

> All activity is visible on **Stellar Expert Testnet Explorer**:
> https://stellar.expert/explorer/testnet/contract/CBGC3STW2NLLZCSN6JUB5HQNKHPU5XDN7FRAOGU6WQX2NZBI2R3ONFK5

A previous **sanity-check** contract (`CC7WZW7MDZYMN5DPRUV65CGYTYTPIPED3ERMCQ7G7ZYBPMKBJRZMIIV7`) is retained as a fallback; the live application uses the **real UltraHonk verifier** above.

---

## Tech Stack

| Component | Technology | Purpose |
|---|---|---|
| Frontend / Backend | Next.js 15 (App Router) + React 19 | Full-stack React framework |
| Styling | Tailwind CSS v4 + DM Sans + Framer Motion | Responsive, animated UI |
| ZK Circuit | Noir `1.0.0-beta.9` | Express the `age ≥ threshold` constraint |
| Proving (client) | `@aztec/bb.js` `0.87.0` (UltraHonk, keccak) | Generate the zero-knowledge proof in-browser |
| Circuit compile | `@noir-lang/noir_wasm` `1.0.0-beta.9` | Compile `.nr` → ACIR artifact |
| Wallet | `@stellar/freighter-api` `6.0.1` | Sign transactions with the user's keys |
| Chain SDK | `@stellar/stellar-sdk` `12.3.0` | Build / simulate / submit Soroban txs |
| On-chain verifier | Soroban (Rust, soroban-sdk 26) | Cryptographically verify the UltraHonk proof |
| Verifier source | [`rs-soroban-ultrahonk`](https://github.com/yugocabrio/rs-soroban-ultrahonk) | UltraHonk verifier deployed with our VK |

---

## The ZK Pipeline in Detail

### 1. The Circuit (`circuits/src/main.nr`)

```rust
fn main(age: u32, threshold: pub u32) {
    assert(age >= threshold);
}
```

- `age` — **private** witness (the secret)
- `threshold` — **public** input (e.g. 18)
- Compiled with `noir_wasm` beta.9 to `apps/web/public/age_verifier.json` (ACIR bytecode).

### 2. Proof Generation (`apps/web/services/noir.service.ts`)

- Loads the compiled circuit, generates the witness with `noir_js`, then produces an **UltraHonk proof with the keccak oracle** (`generateProof(witness, { keccak: true })`).
- **Proof size:** 14,592 bytes — exactly `456 × 32` field elements, matching the on-chain verifier's expected `PROOF_BYTES`.
- **Public inputs:** 1 field (the threshold), 32 bytes.
- The heavy WASM libraries are dynamically imported so they stay out of the server bundle and only load in the browser.

### 3. On-Chain Verification (`apps/web/services/stellar.service.ts` → Soroban)

The contract interface:

```rust
pub fn verify_proof(env: Env, public_inputs: Bytes, proof_bytes: Bytes) -> Result<(), Error>;
```

- `public_inputs` — concatenated 32-byte big-endian field elements
- `proof_bytes` — the raw 14,592-byte UltraHonk proof
- The **verification key** for our circuit is immutably stored in the contract at deploy time.
- **Valid proof → `Ok`. Tampered proof → `Error::VerificationFailed`** (verified end-to-end; see *Transaction Flow Examples*).

---

## Deployment & Setup Instructions

### Prerequisites

- **Node.js ≥ 18.x** (developed on v25)
- **pnpm** (workspace uses pnpm)
- **Freighter** browser extension (https://www.freighter.app) on **Testnet**, with a funded account
- *(Only to rebuild the contract/circuit:)* Rust + `wasm32v1-none` target, Stellar CLI ≥ 26

### Expected Running State

- Frontend: `http://localhost:3000`
- Live demo / prove flow: `http://localhost:3000/prove`
- Stellar Network: **Testnet** (no local node required)

### Step-by-Step Setup (< 5 minutes)

**1. Clone the repository**

```bash
git clone <your-repo-url> ProofPass
cd ProofPass
```

**2. Install dependencies**

```bash
pnpm install
```

**3. Configure environment variables**

The verifier contract and RPC are already configured in `apps/web/.env.local`. To point at your own deployment, edit it (see **Environment Variables** below).

**4. Fund a Freighter Testnet account**

In Freighter: switch to **Testnet**, copy your address, then fund it at
https://lab.stellar.org/account/fund

**5. Run the development server**

```bash
pnpm dev
```

Visit **http://localhost:3000** for the landing page, or **http://localhost:3000/prove** for the verification flow.

**6. (Optional) Verify the ZK pipeline locally**

```bash
cd apps/web
pnpm circuit:compile   # recompile the circuit → public/age_verifier.json
pnpm circuit:test      # generate + verify a real UltraHonk proof in Node
```

---

## Environment Variables

Create / edit `apps/web/.env.local`:

```bash
# ===============================================
# STELLAR NETWORK CONFIGURATION (Testnet)
# ===============================================
NEXT_PUBLIC_SOROBAN_NETWORK=TESTNET

# Soroban RPC endpoint
NEXT_PUBLIC_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org

# ===============================================
# VERIFIER CONTRACT
# ===============================================
# Real UltraHonk verifier (cryptographic on-chain verification).
# The verification key for the age_verifier circuit is baked in at deploy.
NEXT_PUBLIC_CONTRACT_ID=CBGC3STW2NLLZCSN6JUB5HQNKHPU5XDN7FRAOGU6WQX2NZBI2R3ONFK5
NEXT_PUBLIC_VERIFIER_CONTRACT_ID=CBGC3STW2NLLZCSN6JUB5HQNKHPU5XDN7FRAOGU6WQX2NZBI2R3ONFK5
```

> **No private keys are committed.** Transaction signing is delegated to the user's
> **Freighter** wallet extension — the application never holds secret keys.

---

## Rebuilding & Redeploying

### Recompile the circuit

```bash
cd apps/web
pnpm circuit:compile     # → public/age_verifier.json
```

### Generate the verification key + proof (in Node, via bb.js — no `bb` CLI needed)

The keccak VK (1,760 bytes) and proofs (14,592 bytes) are produced directly from `@aztec/bb.js` with `{ keccak: true }`, which is what the on-chain verifier expects.

### Build & deploy the verifier contract

```bash
# Build the UltraHonk verifier contract (soroban-sdk 26, wasm32v1-none)
stellar contract build

# Deploy with your circuit's verification key as the constructor argument
stellar contract deploy \
  --wasm target/wasm32v1-none/release/rs_soroban_ultrahonk.wasm \
  --source <your-identity> --network testnet \
  -- --vk_bytes <hex-encoded-vk>
```

---

## Transaction Flow Examples

### Valid Proof (Consumer Verification)

1. User enters age `21`, threshold `18` in the browser.
2. `noir_js` solves the witness; `bb.js` generates a 14,592-byte keccak UltraHonk proof.
3. `stellar.service` builds `verify_proof(public_inputs, proof_bytes)`.
4. Soroban RPC simulates → the contract runs full UltraHonk verification → **passes**.
5. Freighter signs; the transaction is submitted to Testnet.
6. Contract returns **`Ok`** → the UI shows **✓ Verified — User is over 18** with the on-chain receipt.

**Proven on-chain:** [tx `dd3a7229…`](https://stellar.expert/explorer/testnet/tx/dd3a7229976800b31565b9e37221cb89a0c07f1066182645d179049ab1e956fc)

### Tampered Proof (Negative Test)

1. A single byte of a valid proof is flipped.
2. `verify_proof` is invoked with the corrupted bytes.
3. The contract's UltraHonk verification **fails** and returns **`Error(Contract, #4)` = `VerificationFailed`**.

**Result:** Two-sided proof that the contract performs *real* cryptographic verification — it accepts only genuine proofs and rejects tampered ones.

---



### ✅ Real

- **Noir circuit** — compiled with `noir_wasm` 1.0.0-beta.9 to ACIR. Reproducible via `pnpm circuit:test`.
- **Proof generation** — genuine UltraHonk proofs (keccak oracle) via `noir_js` + `bb.js`, **in-browser, client-side**. The private input stays local.
- **On-chain UltraHonk verification** — the deployed Soroban contract **cryptographically verifies** the proof against the circuit's VK. Valid → `Ok`; tampered → `VerificationFailed`.
- **On-chain submission** — `stellar.service.ts` builds, simulates, **signs with Freighter**, submits, and confirms a real Testnet transaction.
- **Wallet** — real Freighter integration (connect, auto-reconnect, account-change watching).

### ⚠️ Honest notes

- The dashboard's animated terminal logs are presentational.
- An earlier sanity-check contract (`contracts/verifier`) is kept in the repo for reference; the live app uses the real UltraHonk verifier.
- The first in-browser proof takes ~10–15s while the bb.js WASM warms up (subsequent proofs are faster).
- The current prototype proves the rule against the age value entered in the browser. It does not yet prove that the age came from a trusted issuer. The incoming production step is to bind the private input to an issuer-signed credential, such as a bank, government ID provider, or KYC provider, so a user cannot simply type a fake age and generate a valid compliance proof.

---

## Code Quality & Auditability

**Clean code practices:**

- **TypeScript** throughout, with typed service layers and discrete error codes.
- Clear, single-responsibility services (`noir.service`, `stellar.service`, `freighter.service`).
- Inline comments on the non-obvious cryptographic and Windows-specific build steps.

**Core logic files (for judge review):**

| File | Responsibility |
|---|---|
| `circuits/src/main.nr` | The Noir zero-knowledge circuit (`age ≥ threshold`) |
| `apps/web/services/noir.service.ts` | Client-side proving (noir_js + bb.js, keccak UltraHonk) |
| `apps/web/services/stellar.service.ts` | Build → simulate → sign (Freighter) → submit → confirm `verify_proof` |
| `apps/web/services/freighter.service.ts` | Freighter wallet wrapper (typed error modes) |
| `apps/web/hooks/useWallet.ts` | Shared wallet state (connect / auto-reconnect / watch) |
| `apps/web/hooks/use-proofpass.ts` | Prove → verify orchestration |
| `apps/web/components/verification/*` | Success / Failure / Summary result UI with explorer links |
| `apps/web/scripts/compile-circuit.mjs` | Compile the circuit to ACIR (works around a Windows path bug in noir_wasm) |
| `apps/web/scripts/test-prove.mjs` | Generate + verify a real proof in Node (smoke test) |

---

## Security & Secrets

**Critical security notice:**

- **No private keys** are committed to this repository. Transaction signing is delegated to the user's **Freighter** wallet — the app never holds secret keys.
- `.env.local` contains only **public** configuration (RPC URL, public contract ID).
- The verifier contract has **no admin key** and the verification key is **immutable** after deployment; anyone can audit the stored VK via `vk_bytes`.

---

## Why Stellar? (Economic Justification)

**Cost efficiency:**

- **Stellar Soroban:** sub-cent fees → on-chain verification of one user's compliance proof costs a fraction of a cent (the example verify tx cost ≈ 0.014 XLM).
- **Ethereum alternative:** on-chain SNARK verification can cost dollars per call — prohibitive at population scale.
- **Centralized DB:** free, but provides no cryptographic guarantee and re-creates the data-custody risk ProofPass eliminates.

**Performance:**

- ~5-second finality enables real-time verification at a sign-up counter.
- Native BN254 / Poseidon host functions (Protocol 25/26) make SNARK verification efficient on-chain.

**Africa-specific impact:**

- Low, predictable fees make per-user verification sustainable for underfunded systems.
- Users only click "verify" — **no crypto literacy required**, essential for mass adoption.
- An immutable, auditable verification trail builds trust where regulatory enforcement is weak.

---

## Roadmap

- [x] Real Noir circuit + in-browser UltraHonk proving (keccak oracle)-- done
- [x] Verifier contract deployed live on Stellar Testnet -- done
- [x] End-to-end: real proof → Freighter-signed tx → on-chain result -- done
- [x] **On-chain UltraHonk verification** — the contract cryptographically checks the proof (valid → `Ok`, tampered → `VerificationFailed`) -- done
- [ ] Additional credentials beyond age (residency, sanctions status)-- not done
- [ ] Bind the private age input to a trusted issuer-signed credential so fake typed ages cannot pass production verification -- incoming
- [ ] Bind verification to the user's address / issue a reusable on-chain pass -- not done

---

## Summary

ProofPass demonstrates a complete, real **zero-knowledge compliance flow on Stellar**: a private claim is proven in the browser with Noir + UltraHonk, and that proof is **cryptographically verified by a Soroban smart contract** — privacy and compliance, together, with the data never leaving the user's device.

**The result:** a trust architecture where the **proof guarantees privacy** and **Stellar guarantees verification** — built for the way Africa moves money.

Thank you for reviewing ProofPass.

## License

MIT.
