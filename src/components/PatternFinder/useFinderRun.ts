import { useCallback, useEffect, useRef, useState } from 'react'

import { tree } from '@/finder/tree'
import type { FinderOption, Leaf, TreeNode } from '@/finder/types'
import { judge, pickQuestion, type Question, type Verdict } from '@/finder/drill'
import useCountdown from './useCountdown'

export const BUDGET_SECONDS = 30
export const WARN_SECONDS = 10

export type FinderMode = 'flow' | 'map'

export interface Step {
    question: string
    option: FinderOption
}

/** A pick at the current check that does not lead to the answer. */
export interface Miss {
    cue: string
    verdict: Exclude<Verdict, 'right'>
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

// A run: a question is given, each check is answered until it is right, then the template is filled in.
// Keys: Enter starts a random question (N the next, once the template is filled), 1-9 picks, Backspace
// backtracks, T toggles the template, P the common problems, Escape resets, M switches mode. Map mode
// ignores all but M: a reset there would discard the paused run unseen.
export default function useFinderRun() {
    const clock = useCountdown(BUDGET_SECONDS * 1000)
    const [steps, setSteps] = useState<Step[]>([])
    const [showTemplate, setShowTemplate] = useState(false)
    const [showProblems, setShowProblems] = useState(false)
    const [misses, setMisses] = useState<Miss[]>([])
    const [filled, setFilled] = useState(false)
    const [question, setQuestion] = useState<Question | null>(null)
    const [mode, setModeState] = useState<FinderMode>('flow')
    const stageRef = useRef<HTMLHeadingElement>(null)

    const currentId = steps.length > 0 ? steps[steps.length - 1].option.next : tree.rootId
    const started = question !== null
    const leaf: Leaf | undefined = started ? tree.leaves[currentId] : undefined
    const node: TreeNode | undefined = started ? tree.nodes[currentId] : undefined
    const filling = leaf !== undefined && !filled

    // Option buttons unmount on every step, so hand focus to the new heading.
    // A leaf hands it to the first blank instead (FillTemplate).
    const atLeaf = leaf !== undefined
    useEffect(() => {
        if (!atLeaf) stageRef.current?.focus()
    }, [question, currentId, mode, atLeaf])

    const clearProgress = useCallback((keep: Step[] = []) => {
        setSteps(keep)
        setMisses([])
        setFilled(false)
        setShowTemplate(false)
        setShowProblems(false)
    }, [])

    const start = useCallback((next: Question) => {
        clearProgress()
        setQuestion(next)
        clock.start()
    }, [clearProgress, clock])

    const startRandom = useCallback(() => start(pickQuestion(question)), [start, question])

    // Only a right pick moves on. A wrong one is marked and the check stays open.
    const pick = useCallback((option: FinderOption) => {
        if (!node || !question) return
        const verdict = judge(question, option)
        if (verdict !== 'right') {
            setMisses((prev) => (prev.some((miss) => miss.cue === option.cue) ? prev : [...prev, { cue: option.cue, verdict }]))
            return
        }
        setMisses([])
        setSteps((prev) => [...prev, { question: node.question, option }])
        if (tree.leaves[option.next]) clock.stop()
    }, [node, question, clock])

    const finishTemplate = useCallback(() => setFilled(true), [])

    // Keep the first `keep` steps and drop the rest, returning to question keep + 1.
    // The clock keeps running; leaving a leaf resumes it.
    const backtrackTo = useCallback((keep: number) => {
        if (keep < 0 || keep >= steps.length) return
        clearProgress(steps.slice(0, keep))
        if (leaf) clock.resume()
    }, [steps, leaf, clock, clearProgress])

    const backtrack = useCallback(() => backtrackTo(steps.length - 1), [backtrackTo, steps.length])

    const toggleTemplate = useCallback(() => setShowTemplate((prev) => !prev), [])
    const toggleProblems = useCallback(() => setShowProblems((prev) => !prev), [])

    // Map pauses the clock and keeps the run. Flow resumes it only for a run that has started
    // and not yet reached a result; a run that never started never gets a clock from here.
    // While the template is being filled in the Map would show the finished code, so it stays closed.
    const setMode = useCallback((next: FinderMode) => {
        if (next === mode) return
        if (next === 'map' && filling) return
        setModeState(next)
        if (!started || leaf) return
        if (next === 'map') clock.stop()
        else clock.resume()
    }, [mode, filling, started, leaf, clock])

    const toggleMode = useCallback(() => setMode(mode === 'flow' ? 'map' : 'flow'), [setMode, mode])

    const reset = useCallback(() => {
        clock.reset()
        clearProgress()
        setQuestion(null)
    }, [clock, clearProgress])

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
            if (event.key === 'Enter' && !started && target?.tagName !== 'BUTTON') return startRandom()
            if (filled) {
                const key = event.key.toLowerCase()
                if (key === 'n') return startRandom()
                if (key === 't') return toggleTemplate()
                if (key === 'p') return toggleProblems()
            }
            if (/^[1-9]$/.test(event.key) && node) {
                // The last pick focuses the first blank, which would otherwise receive this digit.
                event.preventDefault()
                const option = node.options[Number(event.key) - 1]
                if (option) pick(option)
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [mode, started, filled, steps.length, node, pick, backtrack, reset, startRandom, toggleTemplate, toggleProblems, toggleMode])

    const remainingSeconds = Math.max(0, Math.ceil(clock.remainingMs / 1000))

    return {
        budget: BUDGET_SECONDS,
        mode,
        setMode,
        toggleMode,
        started,
        question,
        misses,
        filling,
        finishTemplate,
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
        startRandom,
        pick,
        backtrack,
        backtrackTo,
        reset,
    }
}

export type FinderRun = ReturnType<typeof useFinderRun>
