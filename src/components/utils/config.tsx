export const ENV = {
  apiUrl: import.meta.env.VITE_API_URL,
  featureFlag: import.meta.env.VITE_FEATURE_FLAG === "true",
  mode: import.meta.env.MODE,
};