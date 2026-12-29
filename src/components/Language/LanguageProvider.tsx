import {
    createContext,
    useContext,
    useState,
    ReactNode,
    useEffect,
} from 'react'

import type { Language } from '@/finder/types'

// eslint-disable-next-line react-refresh/only-export-components
export const LANGUAGES: Language[] = ['python']

function readStoredLanguage(): Language {
    try {
        const stored = localStorage.getItem('selectedLanguage') as Language | null
        return stored && LANGUAGES.includes(stored) ? stored : 'python'
    } catch {
        return 'python'
    }
}

interface LanguageContextType {
    selectedLanguage: Language
    setSelectedLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(
    undefined
)

interface LanguageProviderProps {
    children: ReactNode
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
    const [selectedLanguage, setSelectedLanguage] = useState<Language>(readStoredLanguage)

    useEffect(() => {
        try {
            localStorage.setItem('selectedLanguage', selectedLanguage)
        } catch {
            // storage is unavailable (blocked cookies, sandboxed frame)
        }
    }, [selectedLanguage])

    return (
        <LanguageContext.Provider
            value={{ selectedLanguage, setSelectedLanguage }}
        >
            {children}
        </LanguageContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
    const context = useContext(LanguageContext)

    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }

    return context as LanguageContextType
}
