import type { ReactNode } from "react";

export interface ThemeProviderProps{
    children: ReactNode;
}

export type ThemeType = "system" | "retro" | "luxury";

export interface ThemeContextType {
    colorTheme: ThemeType;
    toggleTheme: () => void;
}