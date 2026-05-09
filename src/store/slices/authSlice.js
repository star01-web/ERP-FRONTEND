import { createSlice } from "@reduxjs/toolkit";

const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

// Check karo ki token abhi valid hai ya expire ho gaya
const isTokenValid = () => {
  const token = localStorage.getItem("token");
  const expiresAt = localStorage.getItem("tokenExpiresAt");
  if (!token || !expiresAt) return false;
  return Date.now() < parseInt(expiresAt, 10);
};

// Agar token expire ho gaya ho toh localStorage saaf karo
const clearExpiredSession = () => {
  if (localStorage.getItem("token") && !isTokenValid()) {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("tokenExpiresAt");
  }
};

// App load hote hi expired session clear karo
clearExpiredSession();

const initialState = {
  user: isTokenValid() ? JSON.parse(localStorage.getItem("user")) : null,
  token: isTokenValid() ? localStorage.getItem("token") : null,
  isAuthenticated: isTokenValid(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      const expiresAt = Date.now() + SESSION_DURATION_MS; // 24 hours from now

      state.user = user;
      state.token = token;
      state.isAuthenticated = true;

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      localStorage.setItem("tokenExpiresAt", expiresAt.toString());
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("tokenExpiresAt");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
