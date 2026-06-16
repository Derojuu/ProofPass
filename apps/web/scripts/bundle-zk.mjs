// Assemble a self-contained /public/zk directory with the BROWSER builds of
// noir_js + its wasm deps + bb.js, with bare imports rewritten to relative
// URLs. Loaded at runtime via a plain URL import so the bundler never touches
// these wasm packages (which break under webpack/esbuild/esm.sh).
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '../../..')           // repo root
const P = resolve(root, 'node_modules/.pnpm')
const out = resolve(__dirname, '../public/zk')

const pkg = (name, ver, sub) =>
  resolve(P, `${name.replace('/', '+')}@${ver}/node_modules/${name}/${sub}`)

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

// 1. Copy wasm-dep web builds (acvm_js, noirc_abi) flat into /public/zk
for (const [name, file] of [
  ['@noir-lang/acvm_js', 'acvm_js'],
  ['@noir-lang/noirc_abi', 'noirc_abi_wasm'],
]) {
  const dir = pkg(name, '1.0.0-beta.9', 'web')
  cpSync(resolve(dir, `${file}.js`), resolve(out, `${file}.js`))
  cpSync(resolve(dir, `${file}_bg.wasm`), resolve(out, `${file}_bg.wasm`))
}

// 2. bb.js browser dist (index.js + workers + barretenberg glue) into /public/zk/bb
const bbDir = pkg('@aztec/bb.js', '0.87.0', 'dest/browser')
mkdirSync(resolve(out, 'bb'), { recursive: true })
for (const f of ['index.js', 'barretenberg.js', 'barretenberg-threads.js', 'main.worker.js', 'thread.worker.js']) {
  cpSync(resolve(bbDir, f), resolve(out, 'bb', f))
}
// bb wasm (gzipped) — copy the whole barretenberg_wasm folder bb fetches at runtime
const bbWasmSrc = pkg('@aztec/bb.js', '0.87.0', 'dest/node/barretenberg_wasm')
if (existsSync(bbWasmSrc)) cpSync(bbWasmSrc, resolve(out, 'bb', 'barretenberg_wasm'), { recursive: true })

// 3. noir_js: copy ALL .mjs lib files, rewriting bare imports → relative
//    served wasm builds (acvm_js / noirc_abi) and the served pako ESM build.
const noirLib = pkg('@noir-lang/noir_js', '1.0.0-beta.9', 'lib')
const rewrite = (s) =>
  s
    .replaceAll("'@noir-lang/acvm_js'", "'./acvm_js.js'")
    .replaceAll('"@noir-lang/acvm_js"', '"./acvm_js.js"')
    .replaceAll("'@noir-lang/noirc_abi'", "'./noirc_abi_wasm.js'")
    .replaceAll('"@noir-lang/noirc_abi"', '"./noirc_abi_wasm.js"')
    .replaceAll("'pako'", "'./pako.esm.mjs'")
    .replaceAll('"pako"', '"./pako.esm.mjs"')
for (const f of readdirSync(noirLib).filter((f) => f.endsWith('.mjs'))) {
  writeFileSync(resolve(out, f), rewrite(readFileSync(resolve(noirLib, f), 'utf8')))
}

// pako (used by noir_js debug.mjs) — copy its self-contained ESM build.
cpSync(
  pkg('pako', '2.1.0', 'dist/pako.esm.mjs'),
  resolve(out, 'pako.esm.mjs')
)

// Also rewrite pako in the acvm/noirc web builds if present.
for (const f of ['acvm_js.js', 'noirc_abi_wasm.js']) {
  const p = resolve(out, f)
  if (existsSync(p)) writeFileSync(p, rewrite(readFileSync(p, 'utf8')))
}

// 4. Barrel entry re-exporting both classes
writeFileSync(
  resolve(out, 'index.js'),
  `export { Noir } from './index.mjs';\nexport { UltraHonkBackend } from './bb/index.js';\n`
)

console.log('✅ /public/zk assembled')
