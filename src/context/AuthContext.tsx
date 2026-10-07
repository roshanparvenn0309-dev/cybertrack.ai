import React, { createContext, useContext, useState } from 'react';

export interface UserProfile {
    name: string;
    email: string;
    role: string;
}

interface AuthContextValue {
    user: UserProfile | null;
    signIn: (profile: UserProfile, remember?: boolean) => void;
    signOut: () => void;
}

const AUTH_STORAGE_KEY = 'cybertrace-user';
const demoProfile: UserProfile = {
    name: 'Vishali Patel',
    email: 'vishali.patel@northstar.example',
    role: 'Security analyst',
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const readStoredProfile = (): UserProfile | null => {
    try {
        const storedProfile =
            window.localStorage.getItem(AUTH_STORAGE_KEY) ??
            window.sessionStorage.getItem(AUTH_STORAGE_KEY);
        if (!storedProfile) return null;

        const profile: unknown = JSON.parse(storedProfile);
        if (
            typeof profile === 'object' &&
            profile !== null &&
            'name' in profile &&
            'email' in profile &&
            'role' in profile &&
            typeof profile.name === 'string' &&
            typeof profile.email === 'string' &&
            typeof profile.role === 'string'
        ) {
            return { name: profile.name, email: profile.email, role: profile.role };
        }
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
        window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
        return null;
    } catch (error) {
        console.error('Unable to read the saved user profile.', error);
        return null;
    }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserProfile | null>(readStoredProfile);

    const signIn = (profile: UserProfile, remember = true) => {
        const validProfile = {
            name: profile.name.trim(),
            email: profile.email.trim(),
            role: profile.role.trim(),
        };
        if (!validProfile.name || !validProfile.email || !validProfile.role) {
            throw new Error('A name, email, and role are required to sign in.');
        }
        const storage = remember ? window.localStorage : window.sessionStorage;
        storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(validProfile));
        (remember ? window.sessionStorage : window.localStorage).removeItem(AUTH_STORAGE_KEY);
        setUser(validProfile);
    };

    const signOut = () => {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
        window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
        setUser(null);
    };

    return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export { demoProfile };
