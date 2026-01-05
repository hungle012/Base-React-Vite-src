import axios from "axios";
import { useAppStore } from "@src/stores/useAppStores";

export const http = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 15000
});

// gắn token vào header
http.interceptors.request.use((config) => {
  const token = useAppStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
