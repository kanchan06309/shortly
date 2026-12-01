import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("shortly_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post("/api/auth/register", data),
  login: (data) => api.post("/api/auth/login", data)
};

export const urlAPI = {
  shorten: (original_url) => api.post("/api/urls/shorten", { original_url }),
  list: () => api.get("/api/urls"),
  remove: (code) => api.delete(`/api/urls/${code}`),
  analytics: (code) => api.get(`/api/analytics/${code}`)
};

export function getErrorMessage(error) {
  const detail = error?.response?.data?.detail;
  if (Array.isArray(detail)) return detail.map((item) => item.msg).join(", ");
  return detail || error?.response?.data?.message || error.message || "Something went wrong.";
}

export default api;
