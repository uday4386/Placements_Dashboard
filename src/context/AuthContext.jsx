
import React, { createContext, useState, useContext } from 'react';
import { useData } from './DataContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const { plctData, headCountData } = useData();
    const [user, setUser] = useState(null); // { name, roll, role: 'student' | 'admin' }
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const loginStudent = (rollNumber) => {
        // Normalize input
        const cleanRoll = String(rollNumber).trim().toUpperCase();

        // Check in PLCT Data first (most complete)
        const student = plctData.find(s =>
            String(s['Roll Number']).trim().toUpperCase() === cleanRoll
        ) || headCountData.find(s =>
            String(s['Roll Number']).trim().toUpperCase() === cleanRoll
        );

        if (student) {
            setUser({
                name: student['Full Name'] || student['Name'],
                roll: student['Roll Number'],
                role: 'student'
            });
            setIsAuthenticated(true);
            return true;
        }
        return false;
    };

    const loginAdmin = (username, password) => {
        // Hardcoded for demo
        if (username === 'admin' && password === 'TPO_2026') {
            setUser({
                name: 'Administrator',
                role: 'admin'
            });
            setIsAuthenticated(true);
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, loginStudent, loginAdmin, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
