import { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for stored auth token on mount
        const storedUser = localStorage.getItem('healthguard_user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem('healthguard_user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        // Demo mode - use mock data
        const found = mockUsers.find(
            (u) => u.username === username && u.password === password
        );

        if (!found) {
            throw new Error('Invalid username or password');
        }

        const userData = {
            id: found.id,
            username: found.username,
            full_name: found.full_name,
            role: found.role,
            email: found.email,
            assigned_village: found.assigned_village || null,
            token: 'demo_jwt_token_' + Date.now(),
        };

        setUser(userData);
        localStorage.setItem('healthguard_user', JSON.stringify(userData));
        return userData;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('healthguard_user');
    };

    const isAdmin = () => user?.role === 'admin';
    const isHealthWorker = () => user?.role === 'health_worker';

    return (
        <AuthContext.Provider
            value={{ user, login, logout, loading, isAdmin, isHealthWorker }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
