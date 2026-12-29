import styles from './patternfinder.module.sass'

import { Fragment, useEffect, useState, type ReactNode } from 'react'

import { CLOZE_KEYS } from '@/finder/cloze'
import { getTemplates, templateCode } from '@/finder/templates'
import type { Leaf } from '@/finder/types'
import { useLanguage } from '@components/Language/LanguageProvider'
import { useLazyValue } from '@hooks/useLazyValue'

import { Kbd } from './shared'

interface Blank {
    start: number
    end: number
}

// Where each key sits in this language's source. A key a language spells differently is skipped.
function blanksIn(code: string, keys: string[]): Blank[] {
    return keys
        .map((key) => ({ start: code.indexOf(key), end: code.indexOf(key) + key.length }))
        .filter((blank) => blank.start >= 0)
        .sort((a, b) => a.start - b.start)
}

// The leaf's template with its load-bearing fragments blanked: recall each, then reveal to check.
// Keys 1-9 reveal one blank, R all of them. Renders nothing when the language has no blanks to show.
export default function Cloze({ leaf }: { leaf: Leaf }) {
    const source = useLazyValue(templateCode)
    const { selectedLanguage } = useLanguage()
    const [shown, setShown] = useState<Set<number>>(new Set())

    const entry = getTemplates(leaf.id).find((t) => CLOZE_KEYS[t.id])
    const code = entry && source ? source[entry.id][selectedLanguage] : null
    const blanks = entry && code ? blanksIn(code, CLOZE_KEYS[entry.id]) : []
    const count = blanks.length

    // A new leaf or language is a new card.
    useEffect(() => setShown(new Set()), [leaf.id, selectedLanguage])

    useEffect(() => {
        if (count === 0) return
        const onKey = (event: KeyboardEvent) => {
            if (event.metaKey || event.ctrlKey || event.altKey) return
            if (event.key === 'r' || event.key === 'R') return setShown(new Set(Array.from({ length: count }, (_, i) => i)))
            const n = Number(event.key)
            if (/^[1-9]$/.test(event.key) && n <= count) setShown((prev) => new Set(prev).add(n - 1))
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [count])

    if (!entry || !code || count === 0) return null

    const parts: ReactNode[] = []
    let at = 0
    blanks.forEach((blank, i) => {
        parts.push(<Fragment key={`t${i}`}>{code.slice(at, blank.start)}</Fragment>)
        const text = code.slice(blank.start, blank.end)
        parts.push(shown.has(i)
            ? <mark key={`b${i}`} className={styles.clozeShown}>{text}</mark>
            : (
                <button
                    key={`b${i}`}
                    type="button"
                    className={styles.clozeBlank}
                    aria-label={`Reveal blank ${i + 1}`}
                    onClick={() => setShown((prev) => new Set(prev).add(i))}
                >
                    {i + 1}{'_'.repeat(Math.max(1, text.length - 1))}
                </button>
            ))
        at = blank.end
    })
    parts.push(<Fragment key="end">{code.slice(at)}</Fragment>)

    return (
        <div className={styles.cloze}>
            <p className={styles.stripTitle}>Recall the blanks: {entry.title}</p>
            <pre className={styles.clozeCode}><code>{parts}</code></pre>
            <div className={styles.actions}>
                <button type="button" className={styles.plain} onClick={() => setShown(new Set(blanks.map((_, i) => i)))}>
                    Reveal all <Kbd>R</Kbd>
                </button>
            </div>
        </div>
    )
}
