# ProofPass Technical Architecture

ProofPass is a privacy-preserving identity verification protocol. By combining client-side Zero-Knowledge Proofs (Noir) with on-chain Smart Contract validation (Stellar Soroban), users can verify their credentials without disclosing underlying sensitive information.

```mermaid
sequenceDiagram
    autonumber
    actor User as User Browser
    participant Noir as Noir JS (Local Prover)
    participant Wallet as Freighter Wallet
    participant Soroban as Soroban Contract (Stellar)

    User->>Noir: Inputs sensitive credential (e.g. Age = 21)
    Note over Noir: Computes constraints locally<br/>assert(age >= 18)
    Noir-->>User: Generates Cryptographic ZK Proof
    User->>Wallet: Requests Transaction Signing
    Wallet-->>User: Signs Tx containing ZK Proof
    User->>Soroban: Submits Tx via Testnet RPC
    Note over Soroban: Validates proof signature<br/>& persistent storage registry
    Soroban-->>User: Emits verification event & updates pass status
```

---

## 1. ZK Circuit Layer (Noir)

The ZK circuit is implemented in `circuits/src/main.nr`. It verifies the age constraint without disclosing the actual age value:

- **Private Input**: `age` (u32) - remains strictly inside the user's browser runtime environment.
- **Public Input**: `min_age` (u32) - set to `18` to verify adult status.
- **Assertion**: `assert(age >= min_age)` must satisfy the constraint mapping.

---

## 2. On-Chain Smart Contract Layer (Soroban)

The smart contract is written in Rust and resides at `contracts/verifier/src/lib.rs`.

- **Function**: `verify_proof(env, user, proof, min_age, proof_hash)`
  - Authenticates the caller with `user.require_auth()`.
  - Executes validations on the ZK proof payload.
  - Updates the contract state with a `VerificationPass` struct associated with the user.
  - Emits a `verify` event for indexing and frontend status polling.

---

## 3. Frontend & Client Integration

The frontend app at `apps/web` coordinates the interaction:

- **Freighter Wallet Hook**: Interfaces with Freighter API to request access and sign Soroban transactions.
- **Prover Hook**: Manages the local ZK proof generation cycle with comprehensive developer logs.
- **Workspace Dashboard**: Features a 3-column verification terminal, transaction monitors, and holographic badge rendering.
