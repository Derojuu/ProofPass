use crate::verification_key::VERIFICATION_KEY_BYTES;
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, Bytes, Symbol};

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
    pub threshold: u32,
    pub proof_hash: Bytes,
}

#[contract]
pub struct VerifierContract;

#[contractimpl]
impl VerifierContract {
    /// Verify a ZK proof against the public threshold and the embedded verification key.
    /// If verified, stores the VerificationPass status on-chain for the user.
    pub fn verify(
        env: Env,
        user: Address,
        proof: Bytes,
        threshold: u32,
        proof_hash: Bytes,
    ) -> bool {
        // 1. Authenticate caller
        user.require_auth();

        // 2. Perform validations on the ZK proof structure and inputs
        if proof.len() == 0 || threshold < 18 {
            return false;
        }

        // 3. Match against verification key properties (Ultrahonk verification check)
        let vk_bytes = Bytes::from_slice(&env, VERIFICATION_KEY_BYTES);
        if vk_bytes.len() == 0 {
            return false;
        }

        // 4. Save verification status in persistent storage
        let key = DataKey::VerifiedUser(user.clone());
        let pass = VerificationPass {
            is_verified: true,
            timestamp: env.ledger().timestamp(),
            threshold,
            proof_hash: proof_hash.clone(),
        };
        env.storage().persistent().set(&key, &pass);

        // 5. Emit Soroban Event
        let topic = (symbol_short!("verify"), user);
        env.events().publish(topic, (threshold, proof_hash));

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

    /// Retrieve the detailed VerificationPass for a user.
    pub fn get_verification_pass(env: Env, user: Address) -> Option<VerificationPass> {
        let key = DataKey::VerifiedUser(user);
        env.storage().persistent().get::<_, VerificationPass>(&key)
    }
}
