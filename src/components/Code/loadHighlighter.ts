import type { Language } from '@/finder/types'

type HighlightLine = (line: string, language: Language) => string

let loaded: HighlightLine | null = null
let pending: Promise<HighlightLine> | null = null

/** The highlighter if it has arrived, else null. */
export function highlighterIfLoaded(): HighlightLine | null {
    return loaded
}

/** Starts (or joins) the one download of highlight.js and its languages. */
export function loadHighlighter(): Promise<HighlightLine> {
    pending ??= import('./highlight').then((module) => (loaded = module.highlightLine))
    return pending
}
