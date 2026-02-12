import React, { useState, useEffect, useCallback } from "react";
import AuthContext from "./AuthContext";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL;

const AuthState = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  //Load user from token
  const loadUser = useCallback(async () => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/v1/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Invalid token");
      }

      const data = await res.json();

      setUser(data.user || data);
    } catch (err) {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  //Login
  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Login failed");
        return false;
      }

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);

      toast.success("Logged in successfully");
      return true;
    } catch (error) {
      toast.error("Login error");
      return false;
    }
  };

  // Register
  const register = async (userName, fullName, email, password) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, fullName, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Sign Up failed");
        return false;
      }

      toast.success("Signed up successfully");
      return true;
    } catch (error) {
      toast.error("Sign up error");
      return false;
    }
  };

  //Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthState;
