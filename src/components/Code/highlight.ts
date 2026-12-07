// highlight.js with the four template languages. Loaded on demand through loadHighlighter.ts,
// so the entry chunk does not carry it.
import hljs from 'highlight.js/lib/core'

import javascript from 'highlight.js/lib/languages/javascript'
import java from 'highlight.js/lib/languages/java'
import cpp from 'highlight.js/lib/languages/cpp'
import python from './python'

import type { Language } from '@/finder/types'

hljs.registerLanguage('python', python)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('java', java)
hljs.registerLanguage('cpp', cpp)

/** One line of source as highlighted, escaped HTML. */
export function highlightLine(line: string, language: Language): string {
    return hljs.highlight(line, { language }).value
}
