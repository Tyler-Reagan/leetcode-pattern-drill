import hljs from 'highlight.js/lib/core'

import python from './python'

import type { Language } from '@/finder/types'

hljs.registerLanguage('python', python)

/** Returns escaped HTML. */
export function highlightLine(line: string, language: Language): string {
    return hljs.highlight(line, { language }).value
}
