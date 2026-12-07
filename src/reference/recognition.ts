import type { FinderTree } from '../finder/types'

export interface Recognition {
    leafId: string
    name: string
    summary: string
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

export function recognitionFor(templateId: string, tree: FinderTree): Recognition[] {
    return Object.values(tree.leaves)
        .filter((leaf) => leaf.templateIds.includes(templateId))
        .map((leaf) => ({ leafId: leaf.id, name: leaf.name, summary: leaf.summary, cues: cuesFor(leaf.id, tree) }))
}
