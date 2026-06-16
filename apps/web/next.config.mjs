/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Transpile the ESM-only Noir/Barretenberg WASM packages so webpack produces
  // a browser-compatible module shape (fixes "Object.defineProperty called on
  // non-object" at proof-generation time).
  transpilePackages: [
    '@noir-lang/noir_js',
    '@noir-lang/acvm_js',
    '@noir-lang/noirc_abi',
    '@noir-lang/types',
    '@aztec/bb.js',
  ],
  images: {
    unoptimized: true,
    qualities: [75, 90],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com', pathname: '/**' },
      { protocol: 'https', hostname: 'www.bechtel.com', pathname: '/wp-content/**' },
    ],
  },
  allowedDevOrigins: ['10.251.127.173'],
  async headers() {
    // Permit the WebAssembly + worker machinery the ZK prover needs.
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'wasm-unsafe-eval' 'unsafe-inline' blob: https://esm.sh",
              "worker-src 'self' blob:",
              "connect-src 'self' https: wss: data: blob:",
              "img-src 'self' data: https: blob:",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data: https:",
            ].join('; '),
          },
        ],
      },
    ]
  },
  webpack: (config, { isServer }) => {
    // bb.js ships WebAssembly that must load asynchronously.
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      topLevelAwait: true,
    }
    if (!isServer) {
      // Browser build: stub Node-only builtins the WASM glue may reference.
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
        os: false,
      }

      // sodium-native is a Node.js native addon used by @stellar/stellar-base
      // for signing on the server. The browser uses TweetNaCl instead, so we
      // stub both sodium-native and its loader (require-addon) to silence the
      // "Critical dependency: require function used in a way dependencies
      // cannot be statically extracted" webpack warnings.
      config.resolve.alias = {
        ...config.resolve.alias,
        'sodium-native': false,
        'require-addon': false,
      }
    }
    return config
  },
}

export default nextConfig
