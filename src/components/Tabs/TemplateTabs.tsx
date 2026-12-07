import { useEffect, useState, type ReactNode } from 'react'

import { loadTemplateCode, templateCodeIfLoaded, type TemplateCode, type TemplateId } from '@/finder/templates'
import { LANGUAGES } from '@components/Language/LanguageProvider'
import Tabs from './Tabs'

interface TemplateTabsProps {
    id: TemplateId
    title: string
    lead?: ReactNode
    flat?: boolean
}

// The sources are one lazy chunk shared by every template; usually preloaded by the time a
// template is on screen, so this resolves synchronously from the cache.
function useTemplateCode(): TemplateCode | null {
    const [code, setCode] = useState(templateCodeIfLoaded)

    useEffect(() => {
        if (code) return
        let live = true
        loadTemplateCode().then((loaded) => { if (live) setCode(loaded) })
        return () => { live = false }
    }, [code])

    return code
}

/** A template's language tabs, with its sources loaded on demand. */
export default function TemplateTabs({ id, title, lead, flat }: TemplateTabsProps) {
    const code = useTemplateCode()

    return (
        <Tabs title={title} lead={lead} flat={flat}>
            {LANGUAGES.map((language) => (
                <Tabs.Tab key={language} language={language} code={code ? code[id][language] : null} />
            ))}
        </Tabs>
    )
}
