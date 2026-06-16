// Smoke test: generate + verify a REAL UltraHonk proof for the age circuit
// using @noir-lang/noir_js@1.0.0-beta.9 + @aztec/bb.js@0.87.0.
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Noir } from '@noir-lang/noir_js'
import { UltraHonkBackend } from '@aztec/bb.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const circuit = JSON.parse(
  readFileSync(resolve(__dirname, '../public/age_verifier.json'), 'utf8')
)

console.log('Executing circuit (age=21, threshold=18)...')
const noir = new Noir(circuit)
const { witness, returnValue } = await noir.execute({ age: 21, threshold: 18 })
console.log('  witness generated, return:', returnValue)

console.log('Generating UltraHonk proof...')
const backend = new UltraHonkBackend(circuit.bytecode)
const start = Date.now()
const proof = await backend.generateProof(witness)
console.log(`  proof generated in ${Date.now() - start}ms`)
console.log('  proof bytes:', proof.proof.length)
console.log('  public inputs:', proof.publicInputs)

console.log('Verifying proof...')
const ok = await backend.verifyProof(proof)
console.log('  ✅ verified:', ok)

process.exit(ok ? 0 : 1)

// Also emit the proof hex for on-chain size testing.
import { writeFileSync as _wf } from 'node:fs'
const hex = Buffer.from(proof.proof).toString('hex')
_wf(resolve(__dirname, 'proof.hex'), hex)
console.log('  wrote proof.hex:', hex.length, 'hex chars')
