// Compiles the Noir `age_verifier` circuit from source using @noir-lang/noir_wasm
// (beta.9), producing an ACIR artifact compatible with @noir-lang/noir_js@1.0.0-beta.9
// and @aztec/bb.js@0.87.0. Run: `node scripts/compile-circuit.mjs`.
//
// Note: we feed sources into the FileManager manually (as forward-slash paths)
// rather than letting it auto-read from disk — the disk reader mismatches path
// separators on Windows and panics.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const circuitsDir = resolve(__dirname, '../../../circuits')
const outFile = resolve(__dirname, '../public/age_verifier.json')

// Import the WEB build of noir_wasm directly: its in-memory FileManager uses
// forward-slash paths consistently, sidestepping the Node build's Windows
// path-separator bug. (The package `exports` map hides this subpath, so we
// resolve it by absolute file URL.)
const webEntry = resolve(
  __dirname,
  '../node_modules/@noir-lang/noir_wasm/dist/web/main.mjs'
)
const { compile, createFileManager } = await import(pathToFileURL(webEntry).href)

const mainNr = readFileSync(resolve(circuitsDir, 'src/main.nr'), 'utf8')
const nargoToml = readFileSync(resolve(circuitsDir, 'Nargo.toml'), 'utf8')

// FileManager.writeFile expects a Web ReadableStream.
const webStream = (text) =>
  new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(text))
      controller.close()
    },
  })

console.log('Compiling Noir circuit (web build, in-memory FS)...')

const fm = createFileManager('/')
await fm.writeFile('./src/main.nr', webStream(mainNr))
await fm.writeFile('./Nargo.toml', webStream(nargoToml))

const compiled = await compile(fm)

if (!compiled || !compiled.program) {
  console.error('Compilation produced no program:', compiled)
  process.exit(1)
}

const program = compiled.program
mkdirSync(dirname(outFile), { recursive: true })
writeFileSync(outFile, JSON.stringify(program))

console.log('✅ Wrote', outFile)
console.log('   noir_version:', program.noir_version)
console.log(
  '   abi params:',
  program.abi?.parameters?.map((p) => `${p.name}:${p.visibility}`).join(', ')
)
console.log('   bytecode length:', program.bytecode?.length)
