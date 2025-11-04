import { createContext, useContext } from "react";

// Stores Context Data
export const ThemeContext = createContext({ 
    themeMode: "light",
    toggleTheme: () => {}
});

// Provides Access to Context Data to Child Components
export const ThemeContextProvider = ThemeContext.Provider;

// Allows Components to Use Context Data
export default function useTheme() {
    return useContext(ThemeContext);
}