import type { TocEntry } from '@components/TableOfContents/TableOfContents'
import { getTemplate } from '@/finder/templates'
import { REFERENCE_SECTIONS, BLOCK_LABELS, anchorId } from '@/reference/sections'

export const REFERENCE_TOC: TocEntry[] = REFERENCE_SECTIONS.map((section) => ({
    title: section.title,
    links: section.items.map((item) => ({
        href: `#${anchorId(section.id, item)}`,
        label: 'template' in item ? getTemplate(item.template).title : BLOCK_LABELS[item.block],
    })),
}))
