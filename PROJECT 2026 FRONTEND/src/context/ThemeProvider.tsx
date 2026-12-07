import React, { useContext, createContext, useState, useEffect} from "react";
import type {ThemeContextType, ThemeProviderProps, ThemeType} from "../types/themeContextTypes";

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<ThemeProviderProps> = ({children}) => {
    const [colorTheme, setColorTheme] = useState<ThemeType>(localStorage.getItem("theme") as ThemeType ?? "system");

    useEffect(() => {
        let currentTheme = colorTheme;
        if (colorTheme === "system") {
            currentTheme = window.matchMedia("(prefers-color-schema: dark)").matches ? "luxury" : "retro" ;
        }
        document.documentElement.setAttribute("data-theme", currentTheme);
        localStorage.setItem("theme", currentTheme);
        console.log(colorTheme);
    }, [colorTheme]);

    function toggleTheme(){
        // console.log("toggle")
        setColorTheme(prev => prev === "luxury" ? "retro" : "luxury");
    }
    

  return (
    <ThemeContext value={{colorTheme, toggleTheme}}>
        {children}
    </ThemeContext>
  )
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("Missing Provider");
    return context
};

