import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../api/axios.js";

const AuthContext = createContext(null);

const getStoredUser = () => {
  try {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const clearError = useCallback(() => setError(null), []);

  const checkAuthStatus = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      await api.post("/api/v1/users/refresh-token");
      setLoading(false);
    } catch {
      setUser(null);
      localStorage.removeItem("user");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post("/api/v1/users/register", userData);
      setLoading(false);
      return { success: true, data: response.data };
    } catch (err) {
      const message = err.response?.data?.message || "Registration failed";
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post("/api/v1/users/login", credentials);
      const userData = response.data?.data?.user;
      if (userData) {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
      }
      setLoading(false);
      return { success: true, data: response.data };
    } catch (err) {
      const message = err.response?.data?.message || "Login failed";
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);
    try {
      await api.post("/api/v1/users/logout");
      setUser(null);
      localStorage.removeItem("user");
      setLoading(false);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Logout failed";
      setUser(null);
      localStorage.removeItem("user");
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const changePassword = async (passwordData) => {
    setError(null);
    try {
      await api.post("/api/v1/users/change-password", passwordData);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Password change failed";
      setError(message);
      return { success: false, message };
    }
  };

  const updateAvatar = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("avatar", file);

      const response = await api.patch("/api/v1/users/avatar", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      const updatedUser = response.data?.data;
      if (updatedUser) {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }
      setLoading(false);
      return { success: true, data: updatedUser };
    } catch (err) {
      const message = err.response?.data?.message || "Avatar update failed";
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const updateCoverImage = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("coverImage", file);

      const response = await api.patch("/api/v1/users/cover-image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      const updatedUser = response.data?.data;
      if (updatedUser) {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }
      setLoading(false);
      return { success: true, data: updatedUser };
    } catch (err) {
      const message = err.response?.data?.message || "Cover image update failed";
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const resetCoverImage = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.delete("/api/v1/users/cover-image");
      
      const updatedUser = response.data?.data;
      if (updatedUser) {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }
      setLoading(false);
      return { success: true, data: updatedUser };
    } catch (err) {
      const message = err.response?.data?.message || "Cover image reset failed";
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    changePassword,
    updateAvatar,
    updateCoverImage,
    resetCoverImage,
    clearError,
    setUser,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
