type Theme = "light" | "dark"

function CreateTheme() {
    let current = $state<Theme>(
        (document.documentElement.getAttribute('data-theme') as Theme) ?? 'dark'
    )
    return {
        get value() {
            return current
        },
        toggle() {
            current = current === 'dark' ? 'light' : 'dark'
            localStorage.setItem('theme', current)
            document.documentElement.setAttribute('data-theme', current)
        },
    }
}

export const theme = CreateTheme()