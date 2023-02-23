//Change this to false when working with the localhost api and to true before pushing your modifications


const env = process.env.NODE_ENV || 'local';

let API_URL = "http://localhost:5931/";

if (env === 'production') {
  API_URL = "https://givereceivesyria.onrender.com/"
} else if (env === 'testing') {
  API_URL = "https://syrgiveapi-test.onrender.com/"
}

// const API_URL = ONLINE ? ONLINE_API_URL : Offline_api;

module.exports = {
  reactStrictMode: true,
  env: {
    abc: env
  },
  async rewrites() {
    return [
      {
        source: '/give',
        destination: API_URL + 'give',
      },
      {
        source: '/receive',
        destination: API_URL + 'receive',
      },
      {
        source: '/lost',
        destination: API_URL + 'lost',
      },
      {
        source: '/found',
        destination: API_URL + 'found',
      },
      {
        source: '/reclaim',
        destination: API_URL + 'reclaim',
      },
    ]
  },
}

