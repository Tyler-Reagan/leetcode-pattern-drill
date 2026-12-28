import styles from './patternfinder.module.sass'

import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'

import { blanksIn, CLOZE_KEYS, sameCode } from '@/finder/cloze'
import { getTemplates, templateCode } from '@/finder/templates'
import type { Leaf } from '@/finder/types'
import { useLanguage } from '@components/Language/LanguageProvider'
import { useLazyValue } from '@hooks/useLazyValue'

import clsx from '@utils/clsx'
import { Kbd } from './shared'

type BlankState = 'open' | 'missed' | 'right'

interface FormProps {
    code: string
    keys: string[]
    onDone: () => void
    onEscape: () => void
}

// Each blank is typed. Checking locks the right ones and sends the user back to the first that is not.
function BlankForm({ code, keys, onDone, onEscape }: FormProps) {
    const blanks = blanksIn(code, keys)
    const [values, setValues] = useState<string[]>(() => blanks.map(() => ''))
    const [states, setStates] = useState<BlankState[]>(() => blanks.map(() => 'open'))
    const [shown, setShown] = useState<number[]>([])
    const inputs = useRef<(HTMLInputElement | null)[]>([])
    const doneRef = useRef<HTMLParagraphElement>(null)

    const answer = (i: number) => code.slice(blanks[i].start, blanks[i].end)
    const done = states.every((state) => state === 'right')
    const missed = states.flatMap((state, i) => (state === 'missed' ? [i] : []))
    const right = states.filter((state) => state === 'right').length

    useEffect(() => inputs.current[0]?.focus(), [])
    useEffect(() => { if (done) doneRef.current?.focus() }, [done])

    const check = (event: FormEvent) => {
        event.preventDefault()
        const next = states.map((state, i): BlankState => {
            if (state === 'right' || !values[i].trim()) return state
            return sameCode(values[i], answer(i)) ? 'right' : 'missed'
        })
        setStates(next)
        if (next.every((state) => state === 'right')) return onDone()
        const first = next.indexOf('missed')
        inputs.current[first >= 0 ? first : next.indexOf('open')]?.focus()
    }

    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') onEscape()
    }

    const type = (i: number, value: string) => {
        setValues((prev) => prev.map((v, j) => (j === i ? value : v)))
        setStates((prev) => prev.map((s, j) => (j === i ? 'open' : s)))
    }

    return (
        <form className={styles.fill} onSubmit={check} onKeyDown={onKeyDown}>
            <pre className={styles.fillCode}><code>
                {blanks.map((blank, i) => (
                    <Fragment key={blank.start}>
                        {code.slice(i > 0 ? blanks[i - 1].end : 0, blank.start)}
                        {states[i] === 'right' ? <mark className={styles.fillRight}>{answer(i)}</mark> : (
                            <input
                                ref={(el) => { inputs.current[i] = el }}
                                className={clsx(styles.fillBlank, states[i] === 'missed' && styles.fillMissed)}
                                style={{ width: `${answer(i).length + 3}ch` }}
                                value={values[i]}
                                onChange={(event) => type(i, event.target.value)}
                                placeholder={String(i + 1)}
                                aria-label={`Blank ${i + 1} of ${blanks.length}`}
                                aria-invalid={states[i] === 'missed'}
                                autoComplete="off"
                                autoCapitalize="off"
                                autoCorrect="off"
                                spellCheck={false}
                            />
                        )}
                    </Fragment>
                ))}
                {code.slice(blanks[blanks.length - 1].end)}
            </code></pre>

            <div role="status">
                {missed.length > 0 && (
                    <p className={clsx(styles.feedback, styles.feedbackWrong)}>
                        Not right yet: blank {missed.map((i) => i + 1).join(', ')}. Try again.
                    </p>
                )}
                {missed.length === 0 && right > 0 && !done && (
                    <p className={clsx(styles.feedback, styles.feedbackRight)}>Correct: {right} of {blanks.length} filled.</p>
                )}
                {shown.filter((i) => states[i] !== 'right').map((i) => (
                    <p key={i} className={styles.lead}>Blank {i + 1} is <code>{answer(i)}</code>. Type it in.</p>
                ))}
            </div>
            {done && (
                <p ref={doneRef} tabIndex={-1} className={clsx(styles.feedback, styles.feedbackRight)}>
                    Correct: every blank is filled.
                </p>
            )}

            {!done && (
                <div className={styles.actions}>
                    <button type="submit" className={styles.primary}>Check <Kbd>Enter</Kbd></button>
                    {missed.filter((i) => !shown.includes(i)).map((i) => (
                        <button
                            key={i}
                            type="button"
                            className={styles.plain}
                            onClick={() => { setShown((prev) => [...prev, i]); inputs.current[i]?.focus() }}
                        >
                            Show blank {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </form>
    )
}

// The last step of a run: the leaf's template with its load-bearing fragments left blank.
// A leaf with several templates lets the user choose the one that suits the question.
export default function FillTemplate({ leaf, onDone, onEscape }: { leaf: Leaf; onDone: () => void; onEscape: () => void }) {
    const source = useLazyValue(templateCode)
    const { selectedLanguage } = useLanguage()
    const entries = getTemplates(leaf.id).filter((entry) => CLOZE_KEYS[entry.id])
    const [chosenId, setChosenId] = useState(entries[0]?.id)
    const [finished, setFinished] = useState(false)
    const entry = entries.find(({ id }) => id === chosenId)

    if (!entry) return null
    const code = source?.[entry.id][selectedLanguage]

    return (
        <section aria-label="Fill in the template" className={styles.fillSection}>
            <p className={styles.stripTitle}>Fill in the blanks: {entry.title}</p>
            {entries.length > 1 && !finished && (
                <div className={styles.actions} role="group" aria-label="Template that suits the question">
                    {entries.map(({ id, title }) => (
                        <button
                            key={id}
                            type="button"
                            className={clsx(styles.plain, id === chosenId && styles.plainOn)}
                            aria-pressed={id === chosenId}
                            onClick={() => setChosenId(id)}
                        >
                            {title}
                        </button>
                    ))}
                </div>
            )}
            {code && (
                <BlankForm
                    key={entry.id}
                    code={code}
                    keys={CLOZE_KEYS[entry.id]}
                    onDone={() => { setFinished(true); onDone() }}
                    onEscape={onEscape}
                />
            )}
        </section>
    )
}
