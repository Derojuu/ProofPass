import { useState } from "react";
import { ZKProverService } from "@/lib/noir";

export interface VerificationPassData {
  owner: string;
  isVerified: boolean;
  minAge: number;
  timestamp: number;
  proofHash: string;
  txHash: string;
}

export function useProofPass(
  addProverLog: (msg: string) => void,
  addBlockchainLog: (msg: string) => void
) {
  const [isProving, setIsProving] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [zkProof, setZkProof] = useState<string | null>(null);
  const [publicInputs, setPublicInputs] = useState<string[]>([]);
  const [proofHash, setProofHash] = useState<string | null>(null);
  const [passData, setPassData] = useState<VerificationPassData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateProof = async (age: number, minAge: number = 18) => {
    setIsProving(true);
    setError(null);
    setZkProof(null);
    setProofHash(null);
    setPassData(null);

    try {
      const result = await ZKProverService.generateAgeProof(age, minAge, addProverLog);
      setZkProof(result.proof);
      setPublicInputs(result.publicInputs);

      // Compute a SHA-256 style mock hash for the badge
      const mockHash = result.proof.substring(0, 10) + "..." + result.proof.substring(result.proof.length - 8);
      setProofHash(mockHash);
    } catch (err: any) {
      setError(err.message || "Prover failed to generate proof");
      addProverLog(`❌ [Noir] Proving error: ${err.message || err}`);
    } finally {
      setIsProving(false);
    }
  };

  const verifyProofOnChain = async (userAddress: string, minAge: number = 18) => {
    if (!zkProof) {
      setError("No ZK proof available. Please generate a proof first.");
      return;
    }

    setIsVerifying(true);
    setError(null);

    try {
      const { StellarService } = await import("@/services/stellar.service");
      const result = await StellarService.verifyProof(
        {
          userAddress,
          proofHex: zkProof,
          publicInputs,
        },
        addBlockchainLog
      );

      if (result.success && result.txHash) {
        setPassData({
          owner: userAddress,
          isVerified: true,
          minAge,
          timestamp: result.timestamp || Math.floor(Date.now() / 1000),
          proofHash: proofHash || "unknown",
          txHash: result.txHash,
        });
      } else {
        throw new Error(result.errorMessage || "Verification failed");
      }
    } catch (err: any) {
      setError(err.message || "Soroban contract execution failed");
      addBlockchainLog(`❌ [Soroban] Contract execution error: ${err.message || err}`);
    } finally {
      setIsVerifying(false);
    }
  };

  const reset = () => {
    setZkProof(null);
    setPublicInputs([]);
    setProofHash(null);
    setPassData(null);
    setError(null);
  };

  return {
    isProving,
    isVerifying,
    zkProof,
    proofHash,
    passData,
    error,
    generateProof,
    verifyProofOnChain,
    reset,
  };
}
