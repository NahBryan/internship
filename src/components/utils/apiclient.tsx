import axios from "axios";
import {ENV} from "./config.tsx";
import Cookies from "js-cookie";

const getToken = () => Cookies.get('cityclean_token');

const apiClient = axios.create({
  baseURL: ENV.apiUrl,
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
