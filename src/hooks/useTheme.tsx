import { useState, useEffect } from 'react'

export function useTheme() {
    const htmlElement = document.documentElement
    const [theme, setTheme] = useState(() => htmlElement.getAttribute('data-theme') ?? 'dark')

    useEffect(() => {
        const handleThemeChange = () => {
            setTheme(htmlElement.getAttribute('data-theme') ?? 'dark')
        }
        htmlElement.addEventListener('themeChange', handleThemeChange)

        return () => htmlElement.removeEventListener('themeChange', handleThemeChange)
    }, [htmlElement])

    return theme
}
