import axios from "axios";
import {apiurl} from "./config.tsx";
const getToken = () => localStorage.getItem("cityclean_token");

const apiClient = axios.create({
  baseURL: apiurl,
  // timeout: 100000,
});

// Request interceptor - inject token
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default apiClient;
