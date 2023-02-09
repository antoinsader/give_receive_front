//Change this to false when working with the localhost api and to true before pushing your modifications

const ONLINE =true;

const ONLINE_API_URL  = "https://givereceive-api-testing.onrender.com"
const Offline_api = "http://localhost:5931/";

const API_URL = ONLINE ? ONLINE_API_URL : Offline_api;

module.exports = {
  reactStrictMode: true,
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
      

    ]
  },
}

