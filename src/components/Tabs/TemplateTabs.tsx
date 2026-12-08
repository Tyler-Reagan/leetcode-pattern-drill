import type { ReactNode } from 'react'

import { templateCode, type TemplateId } from '@/finder/templates'
import { LANGUAGES } from '@components/Language/LanguageProvider'
import { useLazyValue } from '@hooks/useLazyValue'
import Tabs from './Tabs'

interface TemplateTabsProps {
    id: TemplateId
    title: string
    lead?: ReactNode
    flat?: boolean
}

export default function TemplateTabs({ id, title, lead, flat }: TemplateTabsProps) {
    const code = useLazyValue(templateCode)

    return (
        <Tabs title={title} lead={lead} flat={flat}>
            {LANGUAGES.map((language) => (
                <Tabs.Tab key={language} language={language} code={code ? code[id][language] : null} />
            ))}
        </Tabs>
    )
}
