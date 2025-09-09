import axios from "axios";

const getToken = () => localStorage.getItem("cityclean_token");

const apiClient = axios.create({
  baseURL: "https://city-clean-production.up.railway.app/api",
  // timeout: 8000,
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
