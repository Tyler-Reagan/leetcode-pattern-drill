import styles from './patternfinder.module.sass'

import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { useMediaQuery } from 'react-responsive'

import type { FinderOption, Leaf, TreeNode } from '@/finder/types'

import clsx from '@utils/clsx'
import { expectedPath, patternNames, separation, type Question } from '@/finder/drill'
import { tree } from '@/finder/tree'
import Cloze from './Cloze'
import Lookup from './Lookup'
import PathLog from './PathLog'
import { CommonProblems, Kbd, ModeSwitch, Templates, ToggleLabel } from './shared'
import useFinderRun, { formatClock, type FinderRun } from './useFinderRun'

// React Flow and dagre are heavy and only the Map needs them, so the Map loads on demand.
// Phones get the outline instead and never fetch the chart.
const MapView = lazy(() => import('./MapView'))
const MapOutline = lazy(() => import('./MapOutline'))

type Tone = 'idle' | 'ok' | 'warn' | 'over'

// Same breakpoint as the $phone in patternfinder.module.sass.
const PHONE_QUERY = { maxWidth: 760 }

// Every character of the clock sits in its own fixed cell, so the digits never reflow.
// The first cell is reserved for the overtime sign.
function ClockCells({ text, sign, tone, caption, label }: {
    text: string
    sign: boolean
    tone: Tone
    caption: string
    label: string
}) {
    return (
        <div className={clsx(styles.timer, styles[tone])} role="timer" aria-live="off" aria-label={label}>
            <span className={styles.cells} aria-hidden="true">
                <span className={clsx(styles.cell, styles.signCell)}>{sign ? '+' : ''}</span>
                {text.split('').map((char, index) => (
                    char === ':'
                        ? <span key={index} className={styles.colon}>:</span>
                        : <span key={index} className={styles.cell}>{char}</span>
                ))}
            </span>
            <span className={styles.timerCaption} aria-hidden="true">{caption}</span>
        </div>
    )
}

function RunClock({ run }: { run: FinderRun }) {
    if (!run.started) {
        const text = formatClock(run.budget)
        return <ClockCells text={text} sign={false} tone="idle" caption="budget" label={`Budget ${text}`} />
    }
    if (run.leaf) {
        const text = formatClock(run.elapsedSeconds)
        return (
            <ClockCells
                text={text}
                sign={false}
                tone={run.isOvertime ? 'over' : 'ok'}
                caption="taken"
                label={`Time taken ${text}`}
            />
        )
    }
    if (run.isOvertime) {
        const text = formatClock(run.overSeconds)
        return <ClockCells text={text} sign tone="over" caption="over budget" label={`${text} over budget`} />
    }
    const text = formatClock(run.remainingSeconds)
    return (
        <ClockCells
            text={text}
            sign={false}
            tone={run.isWarn ? 'warn' : 'ok'}
            caption="left"
            label={`${text} left`}
        />
    )
}

// The path on a phone, as a quiet row of dots: a muted dot per answered cue (a button that
// backtracks to that question), one accent dot for where you are, and a dashed tail to a hollow
// end dot. Wider screens get the path log instead.
function StationLine({ run }: { run: FinderRun }) {
    const { started, steps, leaf, node, guessing, question } = run
    const broken = started && !guessing && !question && !leaf && !node
    const atQuestion = !leaf && !broken

    return (
        <nav className={styles.line} aria-label="Your path so far">
            <ol className={styles.stops}>
                {steps.map((step, index) => (
                    <li key={index} className={clsx(styles.stop, styles.answered)}>
                        <button
                            type="button"
                            className={styles.stopButton}
                            title={`${step.question} ${step.option.cue}`}
                            aria-label={`Back to question ${index + 1}: ${step.question} You picked: ${step.option.cue}`}
                            onClick={() => run.backtrackTo(index)}
                        >
                            <span className={styles.dot} aria-hidden="true" />
                            <span className={styles.cue}>{step.option.cue}</span>
                        </button>
                    </li>
                ))}

                {atQuestion && (
                    <li className={clsx(styles.stop, styles.current, styles.dashedNext)} aria-current="step">
                        <span className={styles.stopInner}>
                            <span className={styles.dot} aria-hidden="true" />
                            <span className={styles.srOnly}>
                                {started ? `Question ${steps.length + 1}, current` : 'Ready to start'}
                            </span>
                        </span>
                    </li>
                )}

                {leaf && (
                    <li className={clsx(styles.stop, styles.reached)} aria-current="step">
                        <span className={styles.stopInner}>
                            <span className={styles.dot} aria-hidden="true" />
                            <span className={styles.srOnly}>Result: {leaf.name}</span>
                        </span>
                    </li>
                )}

                {atQuestion && (
                    <li className={clsx(styles.stop, styles.end)} aria-hidden="true">
                        <span className={styles.stopInner}>
                            <span className={styles.dot} />
                        </span>
                    </li>
                )}

                {broken && (
                    <li className={clsx(styles.stop, styles.fault)} aria-current="step">
                        <span className={styles.stopInner}>
                            <span className={styles.dot} aria-hidden="true" />
                            <span className={styles.srOnly}>This path leads nowhere</span>
                        </span>
                    </li>
                )}
            </ol>
        </nav>
    )
}

function Strip({ label, value, run }: { label: string; value: string; run: FinderRun }) {
    return (
        <header className={styles.strip}>
            <p className={styles.stripTitle}>
                {label}<span className={styles.stripValue}>{value}</span>
            </p>
            <div className={styles.stripEnd}>
                <ModeSwitch mode={run.mode} onMode={run.setMode} disabled={run.guessing} />
                <RunClock run={run} />
            </div>
        </header>
    )
}

// Retrieval at the one check that matters: before the cue is shown, pick the one that leads to your guess.
function Separate({ split }: { split: NonNullable<ReturnType<typeof separation>> }) {
    const [picked, setPicked] = useState<FinderOption | null>(null)
    const options = tree.nodes[split.nodeId].options

    useEffect(() => {
        if (picked) return
        const onKey = (event: KeyboardEvent) => {
            if (event.metaKey || event.ctrlKey || event.altKey || !/^[1-9]$/.test(event.key)) return
            const option = options[Number(event.key) - 1]
            if (option) setPicked(option)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [picked, options])

    return (
        <>
            <p className={styles.stripTitle}>Where the tree separates them</p>
            <h4 className={styles.chainQuestion}>{split.question}</h4>
            <p className={styles.lead}>Which cue leads to your guess?</p>
            <ol className={styles.options}>
                {options.map((option, index) => {
                    const mark = !picked ? undefined
                        : option.next === split.next ? styles.optionRight
                        : option === picked ? styles.optionWrong : undefined
                    return (
                        <li key={option.cue}>
                            <button
                                type="button"
                                className={clsx(styles.option, mark)}
                                disabled={!!picked}
                                onClick={() => setPicked(option)}
                            >
                                {index < 9 && <Kbd>{index + 1}</Kbd>}
                                <span className={styles.optionCue}>{option.cue}</span>
                            </button>
                        </li>
                    )
                })}
            </ol>
            {picked && split.picked && <p className={styles.lead}>On the walk you picked: {split.picked}</p>}
        </>
    )
}

function Compare({ run, leaf }: { run: FinderRun; leaf: Leaf }) {
    const guessed = run.guess
    if (!guessed) return null
    const match = guessed === leaf.pattern
    const split = match ? null : separation(guessed, run.steps)

    return (
        <div className={styles.verdict} role="status">
            <h3 className={match ? styles.okNote : styles.overNote}>
                You guessed {guessed} / the tree says {leaf.pattern}
            </h3>
            <p className={styles.lead}>
                {match ? 'Match: your guess and the tree agree.' : 'Differ: the tree walked to another pattern.'}
            </p>
            {split && <Separate split={split} />}
        </div>
    )
}

function GuessForm({ run }: { run: FinderRun }) {
    const [text, setText] = useState('')
    const query = text.trim().toLowerCase()
    // Suggestions only appear from two characters, so the list is never a menu to scan.
    const matches = query.length >= 2
        ? patternNames.filter((name) => name.toLowerCase().includes(query)).slice(0, 5)
        : []
    const exact = query.length >= 2 ? patternNames.find((name) => name.toLowerCase() === query) : undefined
    // Enter takes an exact name, or the sole remaining suggestion; never the first of several.
    const choice = exact ?? (matches.length === 1 ? matches[0] : undefined)
    const submit = (name?: string) => name && run.commit(name)

    return (
        <form className={styles.guess} onSubmit={(e) => { e.preventDefault(); submit(choice) }}>
            <input
                className={styles.guessInput}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Escape') run.reset() }}
                placeholder="Name the pattern"
                aria-label="Name the pattern"
                autoComplete="off"
                autoFocus
            />
            {matches.length > 0 && (
                <ul className={styles.guessMatches}>
                    {matches.map((name) => (
                        <li key={name}><button type="button" className={styles.plain} onClick={() => submit(name)}>{name}</button></li>
                    ))}
                </ul>
            )}
            <div className={styles.actions}>
                <button type="submit" className={styles.primary} disabled={!choice}>
                    Guess <Kbd>Enter</Kbd>
                </button>
            </div>
        </form>
    )
}

function Footer({ run }: { run: FinderRun }) {
    return (
        <footer className={styles.footer}>
            {run.started && (run.node || run.leaf) && (
                <button
                    type="button"
                    className={styles.plain}
                    onClick={run.backtrack}
                    disabled={run.steps.length === 0}
                    aria-keyshortcuts="Backspace"
                >
                    Backtrack <Kbd>Bksp</Kbd>
                </button>
            )}
            <button type="button" className={styles.plain} onClick={run.reset} aria-keyshortcuts="Escape">
                Reset <Kbd>Esc</Kbd>
            </button>
        </footer>
    )
}

// Holds the Map's place while its chunk loads, so the switch does not jump.
function MapFallback({ run }: { run: FinderRun }) {
    return (
        <section className={clsx(styles.card, styles.mapFallback)} aria-label="Map" aria-busy="true">
            <header className={styles.strip}>
                <p className={styles.stripTitle}>Map<span className={styles.stripValue}>Loading</span></p>
                <div className={styles.stripEnd}>
                    <ModeSwitch mode={run.mode} onMode={run.setMode} />
                </div>
            </header>
        </section>
    )
}

export default function PatternFinder() {
    const run = useFinderRun()
    const isPhone = useMediaQuery(PHONE_QUERY)

    const renderIdle = () => (
        <>
            <Strip run={run} label="Procedure" value="Ready" />
            <div className={styles.body} key="idle">
                <h2 ref={run.stageRef} tabIndex={-1} className={styles.question}>
                    Name the pattern in {run.budget} seconds
                </h2>
                <p className={styles.lead}>
                    Open the problem, then pick the cue that sounds most like it. Overtime is shown, not enforced.
                </p>
                <div className={styles.actions}>
                    <button type="button" className={styles.primary} onClick={run.start} aria-keyshortcuts="Enter">
                        Start <Kbd>Enter</Kbd>
                    </button>
                    <button type="button" className={styles.plain} onClick={() => run.startDrill()} aria-keyshortcuts="D">
                        Drill a prompt <Kbd>D</Kbd>
                    </button>
                    <button type="button" className={styles.plain} onClick={run.startGuess} aria-keyshortcuts="G">
                        Guess first <Kbd>G</Kbd>
                    </button>
                </div>
                <Lookup onWalk={run.start} />
            </div>
        </>
    )

    const renderQuestion = (node: TreeNode) => (
        <>
            <Strip run={run} label="Procedure" value={`Q${run.steps.length + 1}`} />
            <div className={styles.body} key={node.id}>
                <h2 ref={run.stageRef} tabIndex={-1} className={styles.question}>{node.question}</h2>
                <ol className={styles.options}>
                    {node.options.map((option, index) => (
                        <li key={option.cue}>
                            <button
                                type="button"
                                className={styles.option}
                                onClick={() => run.pick(option)}
                                aria-keyshortcuts={index < 9 ? String(index + 1) : undefined}
                            >
                                {index < 9 && <Kbd>{index + 1}</Kbd>}
                                <span className={styles.optionCue}>{option.cue}</span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
            <Footer run={run} />
        </>
    )

    const renderLeaf = (leaf: Leaf) => {
        const taken = formatClock(run.elapsedSeconds)

        return (
            <>
                <p className={styles.srOnly} role="status" aria-live="polite">
                    Pattern found: {leaf.name}, {leaf.pattern}. Time taken {taken}.
                </p>
                <Strip run={run} label="Memory item" value="Result" />
                <div className={styles.body} key={leaf.id}>
                    <h2 ref={run.stageRef} tabIndex={-1} className={styles.resultName}>{leaf.name}</h2>
                    <Compare run={run} leaf={leaf} />
                    <dl className={styles.fields}>
                        <div className={styles.field}>
                            <dt>Pattern</dt>
                            <dd>{leaf.pattern}</dd>
                        </div>
                        <div className={styles.field}>
                            <dt>Time taken</dt>
                            <dd>
                                <span className={styles.figure}>{taken}</span>
                                {run.isOvertime
                                    ? <span className={styles.overNote}>+{formatClock(run.overSeconds)} over the {run.budget}s budget</span>
                                    : <span className={styles.okNote}>within the {run.budget}s budget</span>}
                            </dd>
                        </div>
                    </dl>
                    <p className={styles.summary}>{leaf.summary}</p>
                    <div className={clsx(styles.actions, styles.actionsPair)}>
                        <button
                            type="button"
                            className={styles.primary}
                            aria-expanded={run.showTemplate}
                            aria-keyshortcuts="T"
                            onClick={run.toggleTemplate}
                        >
                            <ToggleLabel open={run.showTemplate} show="View template" hide="Hide template" /> <Kbd>T</Kbd>
                        </button>
                        <button
                            type="button"
                            className={styles.plain}
                            aria-expanded={run.showProblems}
                            aria-keyshortcuts="P"
                            onClick={run.toggleProblems}
                        >
                            <ToggleLabel open={run.showProblems} show="View problems" hide="Hide problems" /> <Kbd>P</Kbd>
                        </button>
                    </div>
                    {run.showTemplate && <Templates leaf={leaf} />}
                    {run.showProblems && <CommonProblems leaf={leaf} />}
                </div>
                <Footer run={run} />
            </>
        )
    }

    const renderBroken = () => (
        <>
            <Strip run={run} label="Procedure" value="Fault" />
            <div className={styles.body} key="broken">
                <h2 ref={run.stageRef} tabIndex={-1} className={styles.question}>This path leads nowhere</h2>
                <p className={styles.lead}>The cue you picked has no next check. Reset and run the procedure again.</p>
            </div>
            <Footer run={run} />
        </>
    )

    const renderGuessing = () => (
        <>
            <Strip run={run} label="Guess first" value="Name it" />
            <div className={styles.body} key="guess">
                <h2 className={styles.question}>What pattern do you think it is?</h2>
                <p className={clsx(styles.lead, run.question && styles.prompt)}>
                    {run.question?.text ?? 'Think of the problem you are on. Guess the pattern, then check it with the tree.'}
                </p>
                <GuessForm run={run} />
            </div>
            <Footer run={run} />
        </>
    )

    // The bank prompt's own leaf is the answer, so the verdict needs no tree walk.
    const renderAnswer = (question: Question, guess: string) => {
        const leaf = tree.leaves[question.leafId]
        const correct = guess === leaf.pattern
        const { path } = expectedPath(leaf.id, [])

        return (
            <>
                <Strip run={run} label="Drill" value="Answer" />
                <div className={styles.body} key="answer">
                    <p className={clsx(styles.lead, styles.prompt)}>{question.text}</p>
                    <h2 ref={run.stageRef} tabIndex={-1} className={styles.resultName}>{leaf.name}</h2>
                    <div className={styles.verdict} role="status">
                        <h3 className={correct ? styles.okNote : styles.overNote}>
                            {correct ? 'Correct' : `Not ${guess}: it is ${leaf.pattern}`}
                        </h3>
                        <p className={styles.lead}>Pattern: {leaf.pattern}. Variant: {leaf.name}.</p>
                        <p className={styles.summary}>{leaf.summary}</p>
                        <p className={styles.stripTitle}>The cues that lead there</p>
                        <ol className={styles.expected}>
                            {path.map((step, i) => (
                                <li key={i}>{step.question} <em>{step.option.cue}</em></li>
                            ))}
                        </ol>
                    </div>
                    <div className={clsx(styles.actions, styles.actionsPair)}>
                        <button type="button" className={styles.primary} onClick={() => run.startDrill(question.text)} aria-keyshortcuts="N">
                            Next prompt <Kbd>N</Kbd>
                        </button>
                        <button type="button" className={styles.plain} aria-expanded={run.showTemplate} aria-keyshortcuts="T" onClick={run.toggleTemplate}>
                            <ToggleLabel open={run.showTemplate} show="View full template" hide="Hide full template" /> <Kbd>T</Kbd>
                        </button>
                    </div>
                    <Cloze leaf={leaf} />
                    {run.showTemplate && <Templates leaf={leaf} />}
                </div>
                <Footer run={run} />
            </>
        )
    }

    let stage: ReactNode
    if (!run.started) stage = renderIdle()
    else if (run.guessing) stage = renderGuessing()
    else if (run.question && run.guess) stage = renderAnswer(run.question, run.guess)
    else if (run.leaf) stage = renderLeaf(run.leaf)
    else if (run.node) stage = renderQuestion(run.node)
    else stage = renderBroken()

    if (run.mode === 'map') {
        return (
            <div className={clsx(styles.finder, styles.mapMode)}>
                <Suspense fallback={<MapFallback run={run} />}>
                    {isPhone ? <MapOutline run={run} /> : <MapView run={run} />}
                </Suspense>
            </div>
        )
    }

    return (
        <div className={styles.finder}>
            {isPhone ? <StationLine run={run} /> : <PathLog run={run} />}
            <section className={styles.card} aria-label="Procedure">
                {stage}
            </section>
        </div>
    )
}
