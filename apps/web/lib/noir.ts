import { NoirService } from "@/services/noir.service";

export interface ProofGenerationResult {
  proof: string;
  publicInputs: string[];
  durationMs: number;
}

export type ProverLogCallback = (message: string) => void;

/**
 * ZK Proof Generator Service.
 *
 * Thin adapter over {@link NoirService} (real Noir + Barretenberg UltraHonk
 * proving in the browser). Kept for the landing-page workspace which consumes
 * the `{ proof, publicInputs, durationMs }` shape.
 */
export class ZKProverService {
  /**
   * Generates a zero-knowledge proof that age >= minAge without revealing age.
   */
  static async generateAgeProof(
    age: number,
    minAge: number = 18,
    onLog: ProverLogCallback
  ): Promise<ProofGenerationResult> {
    const result = await NoirService.generateProof(age, minAge, (m) =>
      onLog(`[Noir] ${m}`)
    );
    return {
      proof: result.proof,
      publicInputs: result.publicInputs,
      durationMs: result.duration,
    };
  }
}
