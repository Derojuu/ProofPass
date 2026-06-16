#![cfg(test)]

use crate::contract::{VerifierContract, VerifierContractClient};
use crate::verification_key::VERIFICATION_KEY_BYTES;
use soroban_sdk::{testutils::Address as _, Address, Env, Bytes};

#[test]
fn test_verify_flow() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(VerifierContract, ());
    let client = VerifierContractClient::new(&env, &contract_id);

    let user = Address::generate(&env);
    let mock_proof = Bytes::from_slice(&env, &[1, 2, 3, 4]);
    let mock_proof_hash = Bytes::from_slice(&env, &[5, 6, 7, 8]);

    // Initially not verified
    assert!(!client.is_verified(&user));
    assert_eq!(client.get_verification_pass(&user), None);

    // Verify proof successfully (threshold 18)
    let success = client.verify(&user, &mock_proof, &18, &mock_proof_hash);
    assert!(success);

    // Verify state updated
    assert!(client.is_verified(&user));
    let pass = client.get_verification_pass(&user).unwrap();
    assert!(pass.is_verified);
    assert_eq!(pass.threshold, 18);
    assert_eq!(pass.proof_hash, mock_proof_hash);
}

#[test]
fn test_verify_failures() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(VerifierContract, ());
    let client = VerifierContractClient::new(&env, &contract_id);

    let user = Address::generate(&env);
    let mock_proof = Bytes::from_slice(&env, &[1, 2, 3, 4]);
    const EMPTY_PROOF: &[u8] = &[];
    let empty_proof = Bytes::from_slice(&env, EMPTY_PROOF);
    let mock_proof_hash = Bytes::from_slice(&env, &[5, 6, 7, 8]);

    // Failure Case 1: Empty proof payload
    let fail_1 = client.verify(&user, &empty_proof, &18, &mock_proof_hash);
    assert!(!fail_1);
    assert!(!client.is_verified(&user));

    // Failure Case 2: Underage threshold parameter
    let fail_2 = client.verify(&user, &mock_proof, &17, &mock_proof_hash);
    assert!(!fail_2);
    assert!(!client.is_verified(&user));
}
