#![no_std]

pub mod verification_key;
pub mod contract;

pub use crate::contract::{VerifierContract, VerifierContractClient, VerificationPass, DataKey};

#[cfg(test)]
mod test;
