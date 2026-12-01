import { useEffect, useState } from "react";

type Theme = "dark" | "light" | "system";

function getStoredTheme(): Theme {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme === "dark" || storedTheme === "light" || storedTheme === "system"
        ? storedTheme
        : "light";
}

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(getStoredTheme);

    useEffect(() => {
        const root = window.document.documentElement;

        root.classList.remove("light", "dark");

        if (theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
                .matches
                ? "dark"
                : "light";

            root.classList.add(systemTheme);
            return;
        }

        root.classList.add(theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => {
            const next = prev === "dark" ? "light" : "dark";
            localStorage.setItem("theme", next);
            return next;
        });
    };

    return { theme, setTheme, toggleTheme };
}
