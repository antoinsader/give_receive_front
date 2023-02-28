module.exports = {
  assetPrefix: `${process.env.ASSET_PREFIX}?v=${Date.now()}`,

  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  env: {
    API_URL: process.env.API_URL,
  },
};
