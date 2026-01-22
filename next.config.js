/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  webpack: (config, { isServer }) => {
    // Fix for three.js and react-three-fiber
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
    }
    
    // Transpile three.js and related packages
    config.module = {
      ...config.module,
      exprContextCritical: false,
    }
    
    return config
  },
}

module.exports = nextConfig

