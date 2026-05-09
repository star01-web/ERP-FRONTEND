import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Store ko lazily import karo — circular dependency avoid karne ke liye
// Direct import se Vite module loop mein fas jaata hai (white screen)
const getStore = () => import("../store").then((m) => m.store);

const forceLogout = async () => {
  const store = await getStore();
  const { logout } = await import("../store/slices/authSlice");
  store.dispatch(logout());
  // NOTE: window.location.href hata diya — React Router ka Navigate use hoga
  // Hard redirect React ke render cycle ko tod deta tha → white screen
};

// Request Interceptor: Token attach karo, aur expire check karo
api.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("token");
    const expiresAt = localStorage.getItem("tokenExpiresAt");

    // Token expire ho gaya hai toh request cancel karo aur logout karo
    if (token && expiresAt && Date.now() >= parseInt(expiresAt, 10)) {
      await forceLogout();
      return Promise.reject(new Error("Session expired. Please login again."));
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: Server 401 aaye toh logout karo
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      console.warn("Unauthorized — session expired or invalid token.");
      await forceLogout();
    }
    return Promise.reject(error);
  },
);

export default api;
