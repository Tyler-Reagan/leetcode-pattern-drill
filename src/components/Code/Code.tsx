import styles from './Code.module.sass'

import { useEffect, useRef, useState } from 'react'
import { useClickOutside } from '@/hooks/useClickOutside'
import { useLazyValue } from '@/hooks/useLazyValue'

import clsx from '@utils/clsx'
import { highlighter } from './loadHighlighter'

import type { Language } from '@/finder/types'

interface CodeProps {
    // null while the code loads
    code: string | null
    language: Language
}

const escapeHtml = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export default function Code({ code, language }: CodeProps) {
    const ref = useRef<HTMLPreElement>(null)
    const [selectedLine, setSelectedLine] = useState<string>('')
    const [parsedCode, setParsedCode] = useState<string>('')
    const highlightLine = useLazyValue(highlighter)

    const classes = clsx(
        'hljs',
        language,
        styles.code
    )

    const highlight = () => {
        if (!ref.current) return
        if (code === null) {
            setParsedCode('')
            return
        }

        const highlighted = code.split('\n').map((line, index) => {
            const highlightedLine = highlightLine ? highlightLine(line, language) : escapeHtml(line)
            return `<span class=${styles.line} data-line-number=${index + 1}>${highlightedLine}</span>`
        })
        setParsedCode(highlighted.join(''))
    }

    const addEventListeners = () => {
        const preElement = ref.current
        const spans = preElement?.querySelectorAll('span[data-line-number]')
        spans?.forEach(span => span.addEventListener('click', handleClick as EventListener))
    }

    const removeEventListeners = () => {
        const preElement = ref.current
        const spans = preElement?.querySelectorAll('span[data-line-number]')
        spans?.forEach(span => span.removeEventListener('click', handleClick as EventListener))
    }

    const removeFocused = () => {
        const preElement = ref.current
        const focusedLine = preElement?.querySelector(`span[data-line-number="${selectedLine}"]`)

        focusedLine?.removeAttribute('focused')
    }

    const handleClick = (event: MouseEvent) => {
        const line = event.currentTarget as HTMLSpanElement
        const lineNumber = line.getAttribute('data-line-number') ?? ''

        removeFocused()

        if (lineNumber === selectedLine) {
            setSelectedLine('')
        } else {
            line.setAttribute('focused', '')
            setSelectedLine(lineNumber)
        }
    }

    useClickOutside(ref, removeFocused)
    useEffect(() => {
        highlight()
        addEventListeners()

        return () => removeEventListeners()
        // eslint-disable-next-line react-hooks/exhaustive-deps -- DOM sync after highlight updates parsedCode; helpers are recreated per render
    }, [code, parsedCode, selectedLine, highlightLine])

    return (
        <pre ref={ref} aria-busy={code === null || undefined}>
            <code className={clsx(classes, code === null && styles.pending)} dangerouslySetInnerHTML={{ __html: parsedCode }} />
        </pre>
    )
}
