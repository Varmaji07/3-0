import { createContext, useContext, useState, useEffect } from "react";
import { loginUser as apiLogin, registerUser as apiRegister } from "../services/api";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Rehydrate from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem("kanteen_user");
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { /* ignore corrupt data */ }
        }
        setLoading(false);
    }, []);

    const persist = (userData) => {
        setUser(userData);
        localStorage.setItem("kanteen_user", JSON.stringify(userData));
    };

    const login = async (email, password) => {
        const { data } = await apiLogin({ email, password });
        persist(data);
        return data;
    };

    const register = async (username, email, password, role = "student") => {
        const { data } = await apiRegister({ username, email, password, role });
        persist(data);
        return data;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("kanteen_user");
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
