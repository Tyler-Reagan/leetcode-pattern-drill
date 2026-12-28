import styles from './patternfinder.module.sass'

import { useState } from 'react'

import { expectedPath, findProblems, type Found } from '@/finder/drill'

import clsx from '@utils/clsx'
import Cloze from './Cloze'
import { Kbd, Templates, ToggleLabel } from './shared'

function Result({ problem }: { problem: Found }) {
    const [showTemplate, setShowTemplate] = useState(false)
    const [best, ...others] = problem.fits
    const { path } = expectedPath(best.leaf.id, [])

    return (
        <div className={styles.verdict}>
            <h3 className={styles.resultName}>{best.leaf.name}</h3>
            <p className={styles.lead}>
                LC {problem.lc}{' '}
                <a href={`https://leetcode.com/problems/${problem.slug}/`} target="_blank" rel="noreferrer">{problem.name}</a>
                {best.loose ? ': a looser fit' : ''}. Pattern: {best.leaf.pattern}.
            </p>
            {others.length > 0 && (
                <p className={styles.lead}>Also fits: {others.map((o) => o.leaf.name).join(', ')}.</p>
            )}
            <p className={styles.summary}>{best.leaf.summary}</p>
            <p className={styles.stripTitle}>The cues that lead there</p>
            <ol className={styles.expected}>
                {path.map((step, i) => <li key={i}>{step.question} <em>{step.option.cue}</em></li>)}
            </ol>
            <Cloze leaf={best.leaf} />
            <div className={styles.actions}>
                <button type="button" className={styles.plain} aria-expanded={showTemplate} onClick={() => setShowTemplate((v) => !v)}>
                    <ToggleLabel open={showTemplate} show="View full template" hide="Hide full template" />
                </button>
            </div>
            {showTemplate && <Templates leaf={best.leaf} />}
        </div>
    )
}

// For the problem you are on: its pattern, the cues, and the template. A miss points at the tree walk.
export default function Lookup({ onWalk }: { onWalk: () => void }) {
    const [text, setText] = useState('')
    const [chosen, setChosen] = useState<Found | null>(null)
    const matches = findProblems(text)
    const exact = matches.length === 1 ? matches[0] : undefined

    return (
        <div className={styles.lookup}>
            <p className={styles.stripTitle}>Problem you are on</p>
            <form onSubmit={(e) => { e.preventDefault(); setChosen(exact ?? matches[0] ?? null) }}>
                <input
                    className={styles.guessInput}
                    value={text}
                    onChange={(e) => { setText(e.target.value); setChosen(null) }}
                    placeholder="LC number or title, e.g. 15 or two sum"
                    aria-label="Look up a problem by LeetCode number or title"
                    autoComplete="off"
                />
            </form>
            {!chosen && matches.length > 1 && (
                <ul className={styles.guessMatches}>
                    {matches.map((m) => (
                        <li key={m.lc}><button type="button" className={styles.plain} onClick={() => setChosen(m)}>LC {m.lc} {m.name}</button></li>
                    ))}
                </ul>
            )}
            {!chosen && text.trim() && matches.length === 0 && (
                <p className={styles.lead}>
                    Not in the set.{' '}
                    <button type="button" className={clsx(styles.plain)} onClick={onWalk}>
                        Walk the tree instead <Kbd>Enter</Kbd>
                    </button>
                </p>
            )}
            {chosen && <Result problem={chosen} />}
        </div>
    )
}
