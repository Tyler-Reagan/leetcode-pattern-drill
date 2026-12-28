import type { TemplateId } from './templates'

// Python only for now; the other languages are parked in archive/languages (see its README).
export type Language = 'python'

/** One cue the user can pick. `next` is the id of a TreeNode or a Leaf. */
export interface FinderOption {
    cue: string
    next: string
}

export interface TreeNode {
    id: string
    question: string
    options: FinderOption[]
}

/** A well-known problem that uses a leaf's pattern. Examples to practise on, never a complete list. */
export interface LeafProblem {
    lc: number
    name: string
    /** leetcode.com/problems/<slug> */
    slug: string
    /** A looser fit: the pattern works, but most people reach for another one first. */
    loose?: boolean
}

export interface Leaf {
    id: string
    name: string
    pattern: string
    summary: string
    problems: LeafProblem[]
    /** Ids understood by getTemplates(); empty means "no template yet". */
    templateIds: string[]
}

export interface FinderTree {
    rootId: string
    nodes: Record<string, TreeNode>
    leaves: Record<string, Leaf>
}

export interface TemplateEntry {
    id: TemplateId
    title: string
    time: string
    /** Beyond the input. */
    space: string
}
