"use client"

import * as React from "react"

export type Theme = "light" | "dark" | "system"

interface ThemeContextValue {
    theme: Theme
    resolvedTheme: "light" | "dark"
    setTheme: (theme: Theme) => void
}

export const ThemeContext = React.createContext<ThemeContextValue>({
    theme: "system",
    resolvedTheme: "light",
    setTheme: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = React.useState<Theme>("system")
    const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">("light")

    React.useEffect(() => {
        const stored = localStorage.getItem("theme") as Theme | null
        if (stored && ["light", "dark", "system"].includes(stored)) {
            setThemeState(stored)
        }
    }, [])

    React.useEffect(() => {
        const applyTheme = () => {
            const isDark =
                theme === "dark" ||
                (theme === "system" &&
                    window.matchMedia("(prefers-color-scheme: dark)").matches)
            document.documentElement.classList.toggle("dark", isDark)
            setResolvedTheme(isDark ? "dark" : "light")
        }
        applyTheme()

        if (theme === "system") {
            const mq = window.matchMedia("(prefers-color-scheme: dark)")
            mq.addEventListener("change", applyTheme)
            return () => mq.removeEventListener("change", applyTheme)
        }
    }, [theme])

    const setTheme = React.useCallback((t: Theme) => {
        localStorage.setItem("theme", t)
        setThemeState(t)
    }, [])

    return (
        <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}
