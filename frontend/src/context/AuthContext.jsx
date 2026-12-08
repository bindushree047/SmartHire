import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("accounts/profile/")
      .then((response) => setUser(response.data))
      .catch(() => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(username, password) {
  const response = await api.post("accounts/login/", {
    username,
    password,
  });

    localStorage.setItem("access", response.data.access);
    localStorage.setItem("refresh", response.data.refresh);

    const profile = await api.get("accounts/profile/");
    setUser(profile.data);

    return profile.data;
  }

  async function register(formData) {
    await api.post("accounts/register/", formData);
    return login(formData.email, formData.password);
  }

  async function logout() {
    const refresh = localStorage.getItem("refresh");

    try {
      if (refresh) {
        await api.post("accounts/logout/", { refresh });
      }
    } finally {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}