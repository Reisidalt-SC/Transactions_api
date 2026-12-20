import axios from "axios";
import { demoAdapter } from "./demoAdapter.js";

const API_URL = import.meta.env.VITE_API_URL || "/api";
export const IS_DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  ...(IS_DEMO_MODE ? { adapter: demoAdapter } : {}),
});

export default api;
