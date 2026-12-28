import { bank, problemAlsoFits, promptAlsoFits } from './bank'
import { tree } from './tree'
import type { FinderOption, LeafProblem } from './types'

/** What a run is about, and the leaves that answer it. */
export interface Question {
    text: string
    /** Set for a LeetCode problem: the app has its title only, so the user reads it there. */
    problem?: LeafProblem
    /** Any of these is a correct result. */
    leafIds: string[]
    /** These work, but another pattern fits better. */
    looseIds: string[]
}

export type Verdict = 'right' | 'loose' | 'wrong'

// The same recurrence written two ways: neither is wrong where the other is right.
const DP_STYLES = ['dp-top-down', 'dp-bottom-up']

function answers(ids: string[]) {
    const all = ids.some((id) => DP_STYLES.includes(id)) ? [...ids, ...DP_STYLES] : ids
    return [...new Set(all)]
}

function leadsTo(id: string, leafIds: string[]): boolean {
    if (leafIds.includes(id)) return true
    return tree.nodes[id]?.options.some((option) => leadsTo(option.next, leafIds)) ?? false
}

/** Right means a leaf that answers the question can still be reached through this option. */
export function judge(question: Question, option: FinderOption): Verdict {
    if (leadsTo(option.next, question.leafIds)) return 'right'
    return leadsTo(option.next, question.looseIds) ? 'loose' : 'wrong'
}

const prompts: Question[] = Object.entries(bank).flatMap(([leafId, texts]) =>
    texts.map((text, index) => ({
        text,
        leafIds: answers([leafId, ...(promptAlsoFits[`${leafId}/${index}`] ?? [])]),
        looseIds: [],
    })))

export type ProblemQuestion = Question & { problem: LeafProblem }

function collectProblems(): ProblemQuestion[] {
    const fits = new Map<number, { problem: LeafProblem; best: string[]; loose: string[] }>()
    for (const leaf of Object.values(tree.leaves)) {
        for (const problem of leaf.problems) {
            const entry = fits.get(problem.lc) ?? { problem, best: [], loose: [] }
            entry[problem.loose ? 'loose' : 'best'].push(leaf.id)
            fits.set(problem.lc, entry)
        }
    }
    return [...fits.values()]
        .sort((a, b) => a.problem.lc - b.problem.lc)
        .map(({ problem, best, loose }) => ({
            text: problem.name,
            problem,
            // a problem listed only as a looser fit still needs an answer
            leafIds: answers([...(best.length > 0 ? best : loose), ...(problemAlsoFits[problem.lc] ?? [])]),
            looseIds: loose,
        }))
}

const problems = collectProblems()

export const allQuestions: Question[] = [...prompts, ...problems]

/** A random bank prompt, never the same one twice in a row. */
export function pickQuestion(previous?: Question | null): Question {
    const pool = prompts.filter((prompt) => prompt !== previous)
    return pool[Math.floor(Math.random() * pool.length)]
}

/** LeetCode problems by the start of their number or part of their title; all of them for an empty query. */
export function findProblems(query: string): ProblemQuestion[] {
    const q = query.trim().toLowerCase()
    if (/^\d+$/.test(q)) return problems.filter(({ problem }) => String(problem.lc).startsWith(q))
    return problems.filter(({ problem }) => problem.name.toLowerCase().includes(q))
}
