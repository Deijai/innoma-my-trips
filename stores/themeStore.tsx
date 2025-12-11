// store/themeStore.ts
import { darkTheme, lightTheme, Theme, ThemeMode } from '@/constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface ThemeState {
    mode: ThemeMode;
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (mode: ThemeMode) => void;
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            mode: 'light',
            theme: lightTheme,

            toggleTheme: () =>
                set((state) => {
                    const newMode = state.mode === 'light' ? 'dark' : 'light';
                    return {
                        mode: newMode,
                        theme: newMode === 'light' ? lightTheme : darkTheme,
                    } as Partial<ThemeState>;
                }),

            setTheme: (mode: ThemeMode) =>
                set({
                    mode,
                    theme: mode === 'light' ? lightTheme : darkTheme,
                } as Partial<ThemeState>),
        }),
        {
            name: 'theme-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);