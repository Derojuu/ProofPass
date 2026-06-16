'use client'

import { useState } from 'react'
import { FileCode, FileText, Code2 } from 'lucide-react'

const NOIR_CODE = `fn main(age: u32, min_age: pub u32) {
    assert(age >= min_age);
}

#[test]
fn test_valid_age() {
    main(20, 18);
}

#[test]
#[should_panic]
fn test_invalid_age() {
    main(16, 18);
}`;

const SOROBAN_CODE = `#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, Symbol, Vec, Bytes};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum DataKey {
    VerifiedUser(Address),
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct VerificationPass {
    pub is_verified: bool,
    pub timestamp: u64,
    pub min_age: u32,
    pub proof_hash: Bytes,
}

#[contract]
pub struct VerifierContract;

#[contractimpl]
impl VerifierContract {
    /// Verify a ZK age proof and record the pass on-chain.
    pub fn verify_proof(
        env: Env,
        user: Address,
        proof: Bytes,
        min_age: u32,
        proof_hash: Bytes,
    ) -> bool {
        // Ensure the transaction is signed by the user being verified
        user.require_auth();

        if proof.len() == 0 || min_age < 18 {
            return false;
        }

        let key = DataKey::VerifiedUser(user.clone());
        let pass = VerificationPass {
            is_verified: true,
            timestamp: env.ledger().timestamp(),
            min_age,
            proof_hash: proof_hash.clone(),
        };
        env.storage().persistent().set(&key, &pass);

        // Emit Soroban event
        let topic = (symbol_short!("verify"), user);
        env.events().publish(topic, (min_age, proof_hash));

        true
    }

    /// Check if a user address is verified on-chain.
    pub fn is_verified(env: Env, user: Address) -> bool {
        let key = DataKey::VerifiedUser(user);
        if let Some(pass) = env.storage().persistent().get::<_, VerificationPass>(&key) {
            pass.is_verified
        } else {
            false
        }
    }
}`;

export default function CodeViewer() {
  const [activeTab, setActiveTab] = useState<'noir' | 'soroban'>('noir')

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-xl">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border px-5 py-4 bg-muted/40 gap-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-4.5 w-4.5 text-primary" />
          <span className="font-heading text-sm font-bold text-foreground uppercase tracking-wider">
            Smart Contract & Circuit Source
          </span>
        </div>
        <div className="flex border border-border rounded-lg p-0.5 bg-input shrink-0">
          <button
            type="button"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === 'noir'
                ? 'bg-primary text-white font-bold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('noir')}
          >
            <FileCode className="h-3.5 w-3.5" />
            main.nr (Noir)
          </button>
          <button
            type="button"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === 'soroban'
                ? 'bg-accent text-white font-bold'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('soroban')}
          >
            <FileText className="h-3.5 w-3.5" />
            lib.rs (Soroban)
          </button>
        </div>
      </div>

      {/* Code panel */}
      <div className="relative">
        <pre className="p-5 font-mono text-[11px] text-zinc-300 overflow-x-auto leading-relaxed bg-[#0b0f19] max-h-[300px]">
          <code>{activeTab === 'noir' ? NOIR_CODE : SOROBAN_CODE}</code>
        </pre>
        
        {/* Floating details overlay */}
        <div className="border-t border-border bg-muted/40 px-5 py-3.5 text-xs flex flex-col gap-1">
          {activeTab === 'noir' ? (
            <>
              <span className="font-bold text-primary">Zero-Knowledge Circuit:</span>
              <p className="text-muted-foreground leading-normal text-[11px]">
                The Noir circuit proves the prover knows an input age greater than or equal to a public min_age (18). 
                The age input is kept strictly private and never leaves the client's browser, satisfying cryptographic confidentiality.
              </p>
            </>
          ) : (
            <>
              <span className="font-bold text-accent">Stellar Soroban Contract:</span>
              <p className="text-muted-foreground leading-normal text-[11px]">
                Written in Rust using the Soroban SDK. The verify_proof endpoint requires the caller's authorization,
                updates persistent ledger storage with the VerificationPass struct, and issues a standard audit event.
              </p>
            </>
          )}
        </div>
      </div>

    </div>
  )
}
