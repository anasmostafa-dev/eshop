import axios from "axios";

const rawBase = import.meta.env.VITE_BASE_URL ?? "";
const normalizedBase = rawBase.replace(/\/+$/, "");

const baseUrl = axios.create({
  baseURL: normalizedBase,
  withCredentials: true,
});

export default baseUrl;
