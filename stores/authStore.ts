// src/stores/authStore.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type AuthUser = {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
};

type SignUpPayload = {
    name: string;
    email: string;
    password: string;
};

type AuthState = {
    user: AuthUser | null;
    isLoading: boolean;          // hidratação inicial (root _layout usa)
    isAuthenticating: boolean;   // loading de login/cadastro
    error: string | null;

    // actions
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (data: SignUpPayload) => Promise<void>;
    signOut: () => Promise<void>;
    setUser: (user: AuthUser | null) => void;
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isLoading: false,
            isAuthenticating: false,
            error: null,

            setUser: (user) => set({ user }),

            // MOCK de login – depois você troca pela chamada real de API/Firebase
            signIn: async (email: string, _password: string) => {
                try {
                    set({ isAuthenticating: true, error: null, });

                    // simula delay de requisição
                    await new Promise((resolve) => setTimeout(resolve, 700));

                    // aqui entraria a resposta real do backend
                    const loggedUser: AuthUser = {
                        id: 'mock-user-id',
                        name: 'Odyssea Traveler',
                        email,
                        avatarUrl:
                            'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80',
                    };

                    set({
                        user: loggedUser,
                        isAuthenticating: false,
                        error: null,
                        isLoading: false,
                    });
                } catch (err) {
                    console.error('signIn error', err);
                    set({
                        isAuthenticating: false,
                        error: 'Unable to sign in. Please try again.',
                        isLoading: false,
                    });
                    throw err;
                }
            },

            // MOCK de cadastro – depois troca pela API real
            signUp: async ({ name, email, password }: SignUpPayload) => {
                try {
                    set({ isAuthenticating: true, error: null });

                    // simula delay
                    await new Promise((resolve) => setTimeout(resolve, 800));

                    // backend criaria o usuário aqui, retornaria id/token/etc
                    const newUser: AuthUser = {
                        id: 'mock-user-created',
                        name,
                        email,
                        avatarUrl:
                            'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80',
                    };

                    set({
                        user: newUser,
                        isAuthenticating: false,
                        error: null,
                        isLoading: false,
                    });
                } catch (err) {
                    console.error('signUp error', err);
                    set({
                        isAuthenticating: false,
                        error: 'Unable to sign up. Please try again.',
                        isLoading: false,
                    });
                    throw err;
                }
            },

            signOut: async () => {
                try {
                    set({ isAuthenticating: true });

                    // se tiver token/session no backend, revoga aqui
                    await new Promise((resolve) => setTimeout(resolve, 400));

                    set({
                        user: null,
                        isAuthenticating: false,
                        error: null,
                        isLoading: false,
                    });
                } catch (err) {
                    console.error('signOut error', err);
                    set({ isAuthenticating: false, isLoading: false, });
                }
            },
        }),
        {
            name: 'odyssea-auth',
            storage: createJSONStorage(() => AsyncStorage),
            // quando terminar de reidratar do AsyncStorage, marca isLoading = false
            onRehydrateStorage: () => (state, error) => {
                if (error) {
                    console.error('Failed to rehydrate auth store', error);
                }

            },
        }
    )
);
