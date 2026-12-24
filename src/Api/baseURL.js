import axios from "axios";

const baseUrl = axios.create({
//   baseURL: "https://e-shop-api-v1.vercel.app",
  baseURL: "http://localhost:8000",
  withCredentials: true,
});

export default baseUrl;
