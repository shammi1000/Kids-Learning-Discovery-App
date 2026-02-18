import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthState } from '@/types';

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    signup: (email: string, password: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
    updateUser: (user: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = '@kids_learning_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
    });

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const userJson = await AsyncStorage.getItem(STORAGE_KEY);
            if (userJson) {
                const user = JSON.parse(userJson);
                setAuthState({
                    user,
                    isAuthenticated: true,
                    isLoading: false,
                });
            } else {
                setAuthState(prev => ({ ...prev, isLoading: false }));
            }
        } catch (error) {
            console.error('Error loading user:', error);
            setAuthState(prev => ({ ...prev, isLoading: false }));
        }
    };

    const login = async (email: string, password: string) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock user data
            const user: User = {
                id: Math.random().toString(36).substr(2, 9),
                email,
                name: email.split('@')[0],
                subscriptionTier: 'free',
                createdAt: new Date(),
            };

            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user));
            setAuthState({
                user,
                isAuthenticated: true,
                isLoading: false,
            });
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    };

    const signup = async (email: string, password: string, name: string) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            const user: User = {
                id: Math.random().toString(36).substr(2, 9),
                email,
                name,
                subscriptionTier: 'free',
                createdAt: new Date(),
            };

            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user));
            setAuthState({
                user,
                isAuthenticated: true,
                isLoading: false,
            });
        } catch (error) {
            console.error('Signup error:', error);
            throw error;
        }
    };

    const logout = async () => {
        try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            setAuthState({
                user: null,
                isAuthenticated: false,
                isLoading: false,
            });
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    };

    const updateUser = async (updates: Partial<User>) => {
        try {
            if (!authState.user) return;

            const updatedUser = { ...authState.user, ...updates };
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
            setAuthState(prev => ({
                ...prev,
                user: updatedUser,
            }));
        } catch (error) {
            console.error('Update user error:', error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                ...authState,
                login,
                signup,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
