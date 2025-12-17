import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark';
export type ThemeCompact = 'default' | 'compact';

export interface ThemeState {
    mode: ThemeMode;
    compact: ThemeCompact;
    borderRadius: number;
    motion: boolean;
    setMode: (mode: ThemeMode) => void;
    setCompact: (compact: ThemeCompact) => void;
    setBorderRadius: (radius: number) => void;
    setMotion: (motion: boolean) => void;
    toggleMode: () => void;
    toggleCompact: () => void;
}

export const useThemeStore = create<ThemeState>()(
    devtools(
        persist(
            (set) => ({
                mode: 'dark',
                compact: 'compact',
                borderRadius: 0,
                motion: false,
                setMode: (mode) => set({ mode }),
                setCompact: (compact) => set({ compact }),
                setBorderRadius: (borderRadius) => set({ borderRadius }),
                setMotion: (motion) => set({ motion }),
                toggleMode: () => set((state) => ({ mode: state.mode === 'dark' ? 'light' : 'dark' })),
                toggleCompact: () => set((state) => ({ compact: state.compact === 'compact' ? 'default' : 'compact' }))
            }),
            {
                name: 'theme-storage'
            }
        ),
        { name: 'ThemeStore' }
    )
);

export const useThemeMode = () => useThemeStore((state) => state.mode);
export const useThemeCompact = () => useThemeStore((state) => state.compact);
export const useThemeBorderRadius = () => useThemeStore((state) => state.borderRadius);
export const useThemeMotion = () => useThemeStore((state) => state.motion);
export const setThemeMode = (mode: ThemeMode) => useThemeStore.setState({ mode });
export const setThemeCompact = (compact: ThemeCompact) => useThemeStore.setState({ compact });
export const toggleThemeMode = () => useThemeStore.getState().toggleMode();
export const toggleThemeCompact = () => useThemeStore.getState().toggleCompact();
