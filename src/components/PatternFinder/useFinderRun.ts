import { useCallback, useEffect, useRef, useState } from 'react'

import { tree } from '@/finder/tree'
import type { FinderOption, Leaf, TreeNode } from '@/finder/types'
import { pickQuestion, type Question } from '@/finder/drill'
import useCountdown from './useCountdown'

export const BUDGET_SECONDS = 30
export const WARN_SECONDS = 10

export type FinderMode = 'flow' | 'map'

export interface Step {
    question: string
    option: FinderOption
}

// Keys typed into a form control (the language select included) belong to that control,
// never to the drill.
function isFormControl(target: HTMLElement) {
    if (target.isContentEditable) return true
    if (['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(target.tagName)) return true
    return target.closest('input, textarea, select, [role="listbox"], [role="combobox"]') !== null
}

const pad = (n: number) => String(n).padStart(2, '0')

export function formatClock(totalSeconds: number) {
    const seconds = Math.max(0, totalSeconds)
    return `${Math.floor(seconds / 60)}:${pad(seconds % 60)}`
}

// Keys: Enter starts, G starts Guess first, D a drill prompt (N the next), 1-9 picks, Backspace backtracks, T toggles the template, P the common
// problems, Escape resets, M switches mode. Map is disabled while a guess is unanswered. Map mode ignores all but
// M: a reset there would discard the paused run unseen.
export default function useFinderRun() {
    const clock = useCountdown(BUDGET_SECONDS * 1000)
    const [started, setStarted] = useState(false)
    const [steps, setSteps] = useState<Step[]>([])
    const [showTemplate, setShowTemplate] = useState(false)
    const [showProblems, setShowProblems] = useState(false)
    const [guess, setGuess] = useState<string | null>(null)
    const [guessing, setGuessing] = useState(false)
    const [question, setQuestion] = useState<Question | null>(null)
    const [mode, setModeState] = useState<FinderMode>('flow')
    const stageRef = useRef<HTMLHeadingElement>(null)

    const currentId = steps.length > 0 ? steps[steps.length - 1].option.next : tree.rootId
    // A drill never walks the tree: its prompt is answered, then revealed.
    const walking = started && !guessing && !question
    const leaf: Leaf | undefined = walking ? tree.leaves[currentId] : undefined
    const node: TreeNode | undefined = walking ? tree.nodes[currentId] : undefined

    // Option buttons unmount on every step, so hand focus to the new heading.
    useEffect(() => {
        stageRef.current?.focus()
    }, [started, currentId, mode, guessing])

    const start = useCallback(() => {
        setStarted(true)
        clock.start()
    }, [clock])

    // Guess first: no problem from the app. The clock starts on the guess and keeps running into the tree check.
    const startGuess = useCallback(() => {
        clock.reset()
        setSteps([])
        setShowTemplate(false)
        setShowProblems(false)
        setGuess(null)
        setQuestion(null)
        setGuessing(true)
        setStarted(true)
        clock.start()
    }, [clock])

    // Drill: the app supplies a prompt whose answer it knows, so the guess is checked at once.
    const startDrill = useCallback((previous?: string) => {
        startGuess()
        setQuestion(pickQuestion(previous))
    }, [startGuess])

    // Lock in the guess, then show the root so the tree walk becomes the check.
    const commit = useCallback((pattern: string) => {
        setGuess(pattern)
        setGuessing(false)
        if (question) clock.stop()
    }, [question, clock])

    const pick = useCallback((option: FinderOption) => {
        if (!node) return
        setSteps((prev) => [...prev, { question: node.question, option }])
        if (tree.leaves[option.next]) clock.stop()
    }, [node, clock])

    // Keep the first `keep` steps and drop the rest, returning to question keep + 1.
    // The clock keeps running; leaving a leaf resumes it.
    const backtrackTo = useCallback((keep: number) => {
        if (keep < 0 || keep >= steps.length) return
        setSteps(steps.slice(0, keep))
        setShowTemplate(false)
        setShowProblems(false)
        if (leaf) clock.resume()
    }, [steps, leaf, clock])

    const backtrack = useCallback(() => backtrackTo(steps.length - 1), [backtrackTo, steps.length])

    const toggleTemplate = useCallback(() => setShowTemplate((prev) => !prev), [])
    const toggleProblems = useCallback(() => setShowProblems((prev) => !prev), [])

    // Map pauses the clock and keeps the run. Flow resumes it only for a run that has started
    // and not yet reached a result; a run that never started never gets a clock from here.
    // While a guess is unanswered the Map would hand over the chart, so it stays closed.
    const setMode = useCallback((next: FinderMode) => {
        if (next === mode) return
        if (next === 'map' && guessing) return
        setModeState(next)
        if (!started || leaf) return
        if (next === 'map') clock.stop()
        else clock.resume()
    }, [mode, guessing, started, leaf, clock])

    const toggleMode = useCallback(() => setMode(mode === 'flow' ? 'map' : 'flow'), [setMode, mode])

    const reset = useCallback(() => {
        clock.reset()
        setStarted(false)
        setGuess(null)
        setGuessing(false)
        setQuestion(null)
        setSteps([])
        setShowTemplate(false)
        setShowProblems(false)
    }, [clock])

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.metaKey || event.ctrlKey || event.altKey) return
            const target = event.target as HTMLElement | null
            if (target && isFormControl(target)) return

            if (event.key === 'm' || event.key === 'M') return event.repeat ? undefined : toggleMode()
            if (mode !== 'flow') return

            if (event.key === 'Escape') return reset()
            if (event.key === 'Backspace' && started && steps.length > 0) {
                event.preventDefault()
                return backtrack()
            }
            // A focused button already answers Enter with its own click.
            if (event.key === 'Enter' && !started && target?.tagName !== 'BUTTON') return start()
            if ((event.key === 'g' || event.key === 'G') && !started) return startGuess()
            if ((event.key === 'd' || event.key === 'D') && !started) return startDrill()
            if ((event.key === 'n' || event.key === 'N') && question && guess) return startDrill(question.text)
            if ((event.key === 't' || event.key === 'T') && (leaf || (question && guess))) return toggleTemplate()
            if ((event.key === 'p' || event.key === 'P') && leaf) return toggleProblems()
            if (/^[1-9]$/.test(event.key) && node) {
                const option = node.options[Number(event.key) - 1]
                if (option) pick(option)
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [mode, started, steps.length, node, leaf, question, guess, startGuess, startDrill, pick, backtrack, reset, start, toggleTemplate, toggleProblems, toggleMode])

    const remainingSeconds = Math.max(0, Math.ceil(clock.remainingMs / 1000))

    return {
        budget: BUDGET_SECONDS,
        mode,
        setMode,
        toggleMode,
        started,
        guess,
        guessing,
        question,
        commit,
        startGuess,
        startDrill,
        steps,
        currentId,
        node,
        leaf,
        isOvertime: clock.isOvertime,
        isWarn: !clock.isOvertime && remainingSeconds <= WARN_SECONDS,
        elapsedSeconds: Math.floor(clock.elapsedMs / 1000),
        remainingSeconds,
        overSeconds: Math.floor(clock.overtimeMs / 1000),
        showTemplate,
        toggleTemplate,
        showProblems,
        toggleProblems,
        stageRef,
        start,
        pick,
        backtrack,
        backtrackTo,
        reset,
    }
}

export type FinderRun = ReturnType<typeof useFinderRun>
