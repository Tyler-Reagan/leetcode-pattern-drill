// How to recognise a template, read straight from the Finder tree: every leaf that uses the template,
// with its name, its summary and every cue that leads to it. Pure, so checkTree can call it too.
import type { FinderTree } from '../finder/types'

export interface Recognition {
    leafId: string
    name: string
    summary: string
    /** Each option cue, across all nodes, whose `next` is this leaf; repeats removed, tree order kept. */
    cues: string[]
}

export function cuesFor(leafId: string, tree: FinderTree): string[] {
    const cues: string[] = []
    for (const node of Object.values(tree.nodes)) {
        for (const opt of node.options) {
            if (opt.next === leafId && !cues.includes(opt.cue)) cues.push(opt.cue)
        }
    }
    return cues
}

/** Empty for reference-only templates, such as the sorts. */
export function recognitionFor(templateId: string, tree: FinderTree): Recognition[] {
    return Object.values(tree.leaves)
        .filter((leaf) => leaf.templateIds.includes(templateId))
        .map((leaf) => ({ leafId: leaf.id, name: leaf.name, summary: leaf.summary, cues: cuesFor(leaf.id, tree) }))
}
