const API_URL = import.meta.env.DEV
  ? "http://localhost:5000/api"
  : "https://falcon-shop-i96s.vercel.app/api";

export default API_URL;