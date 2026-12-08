type Theme = "light" | "dark"

function getInitialTheme(): Theme {
    if (typeof document === "undefined") return "dark"
    return (document.documentElement.getAttribute("data-theme") as Theme) ?? "dark"
}

function CreateTheme() {
    let current = $state<Theme>(getInitialTheme())
    return {
        get value() {
            return current
        },
        toggle() {
            current = current === "dark" ? "light" : "dark"
            if (typeof document !== "undefined") {
                localStorage.setItem("theme", current)
                document.documentElement.setAttribute("data-theme", current)
            }
        },
    }
}

export const theme = CreateTheme()