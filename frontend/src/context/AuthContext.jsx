
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem('trekvista-user')) || null
    );

    const login = (userData, token) => {
        localStorage.setItem('trekvista-user', JSON.stringify(userData));
        localStorage.setItem('trekvista-token', token);

        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('trekvista-user');
        localStorage.removeItem('trekvista-token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
