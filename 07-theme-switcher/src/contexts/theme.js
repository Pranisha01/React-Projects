import { createContext, useContext } from "react";

export const ThemeContext = createContext({
  themeMode: "light",
  darkTheme: () => {},
  lightTheme: () => {},
});

//we can also use themeprovider here instead of using it directly from ThemeContext in App.jsx
export const ThemeProvider = ThemeContext.Provider;

//we can also create a custom hook for using the context
export default function useTheme() {
  return useContext(ThemeContext);
}
