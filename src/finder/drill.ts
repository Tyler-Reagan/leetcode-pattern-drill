import { bank } from './bank'
import { tree } from './tree'
import type { FinderOption, Leaf } from './types'

export interface ExpectedStep {
    nodeId: string
    question: string
    option: FinderOption
}

// Every root-to-leaf path is at most a handful of checks, so enumerating them all is cheap.
function pathsTo(targetId: string, nodeId = tree.rootId, trail: ExpectedStep[] = []): ExpectedStep[][] {
    const node = tree.nodes[nodeId]
    if (!node || trail.length > 6) return []
    return node.options.flatMap((option) => {
        const next = [...trail, { nodeId, question: node.question, option }]
        return option.next === targetId ? [next] : pathsTo(targetId, option.next, next)
    })
}

/** The route to a leaf that shares the longest prefix with what the user picked; shorter on ties. */
export function expectedPath(leafId: string, picked: { option: FinderOption }[]) {
    const common = (path: ExpectedStep[]) => {
        let i = 0
        while (i < path.length && i < picked.length && path[i].option.next === picked[i].option.next) i++
        return i
    }
    const [best] = pathsTo(leafId).sort((a, b) => common(b) - common(a) || a.length - b.length)
    return { path: best ?? [], shared: best ? common(best) : 0 }
}

export const patternNames = [...new Set(Object.values(tree.leaves).map((leaf) => leaf.pattern))].sort()

/** The first check where the guessed pattern's nearest leaf diverges from the picked route, if any. */
export function separation(guessedPattern: string, picked: { option: FinderOption }[]) {
    const routes = Object.values(tree.leaves)
        .filter((leaf) => leaf.pattern === guessedPattern)
        .map((leaf) => expectedPath(leaf.id, picked))
        .sort((a, b) => b.shared - a.shared)
    const best = routes[0]
    const step = best?.path[best.shared]
    if (!best || !step) return null
    return {
        nodeId: step.nodeId,
        next: step.option.next,
        question: step.question,
        cue: step.option.cue,
        picked: picked[best.shared]?.option.cue,
    }
}

export interface Question {
    leafId: string
    text: string
}

const questions: Question[] = Object.entries(bank).flatMap(([leafId, texts]) => texts.map((text) => ({ leafId, text })))

/** A random bank prompt; its leaf is the answer. Never the same prompt twice in a row. */
export const pickQuestion = (not?: string) => {
    const pool = questions.filter((q) => q.text !== not)
    return pool[Math.floor(Math.random() * pool.length)]
}

export interface Found {
    lc: number
    name: string
    slug: string
    /** Every leaf that lists the problem, best fit first. */
    fits: { leaf: Leaf; loose: boolean }[]
}

const found = new Map<number, Found>()
for (const leaf of Object.values(tree.leaves)) {
    for (const p of leaf.problems) {
        const entry = found.get(p.lc) ?? { lc: p.lc, name: p.name, slug: p.slug, fits: [] }
        entry.fits.push({ leaf, loose: !!p.loose })
        found.set(p.lc, entry)
    }
}
found.forEach((entry) => entry.fits.sort((a, b) => Number(a.loose) - Number(b.loose)))

/** Problems by LeetCode number or by part of the title. Best fit first, at most 6. */
export function findProblems(query: string): Found[] {
    const q = query.trim().toLowerCase()
    if (!q) return []
    if (/^\d+$/.test(q)) {
        const hit = found.get(Number(q))
        return hit ? [hit] : []
    }
    return [...found.values()].filter((entry) => entry.name.toLowerCase().includes(q)).slice(0, 6)
}
