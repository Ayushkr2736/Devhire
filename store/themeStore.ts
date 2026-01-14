"use client";

import { create } from 'zustand';
import { DEVHIRE_THEME_KEY } from '../lib/storageKeys';

interface ThemeState {
    isDarkMode: boolean;
    toggleTheme: () => void;
    initTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
    isDarkMode: false,
    toggleTheme: () => {
        set((state) => {
            const nextDarkMode = !state.isDarkMode;
            if (typeof window !== 'undefined') {
                localStorage.setItem(DEVHIRE_THEME_KEY, nextDarkMode ? 'dark' : 'light');
                if (nextDarkMode) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
            return { isDarkMode: nextDarkMode };
        });
    },
    initTheme: () => {
        if (typeof window !== 'undefined') {
            const savedTheme = localStorage.getItem(DEVHIRE_THEME_KEY);
            // If no saved theme, check system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;

            if (isDark) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            set({ isDarkMode: isDark });
        }
    },
}));
