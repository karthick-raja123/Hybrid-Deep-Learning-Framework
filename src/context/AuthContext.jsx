import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, googleProvider, signInWithPopup, signOut } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Sign in using Google popup
    const login = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.error("Error signing in with Google:", error);
            // Local Development Fallback Bypass
            console.log("Using Local Development Mock Auth...");
            const mockUser = {
                uid: "local-dev-user-123",
                displayName: "Local Developer",
                email: "dev@localhost.test",
                photoURL: "https://ui-avatars.com/api/?name=Local+Developer&background=0D8ABC&color=fff",
                getIdToken: async () => "mock-token-for-local-dev-12345678901234567890"
            };
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            setCurrentUser(mockUser);
        }
    };

    // Sign out
    const logout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Error signing out:", error);
        } finally {
            localStorage.removeItem('mock_user');
            setCurrentUser(null);
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setCurrentUser(user);
            } else {
                // Check local storage for mock user session
                const savedMockUser = localStorage.getItem('mock_user');
                if (savedMockUser) {
                    const parsed = JSON.parse(savedMockUser);
                    // Re-bind the mock token function since JSON stringify loses it
                    setCurrentUser({
                        ...parsed,
                        getIdToken: async () => "mock-token-for-local-dev-12345678901234567890"
                    });
                } else {
                    setCurrentUser(null);
                }
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
