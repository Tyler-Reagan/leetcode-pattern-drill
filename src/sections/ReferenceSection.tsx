import sectionStyles from '@sections/section.module.sass'
import styles from '@sections/reference.module.sass'

import type { ComponentType } from 'react'

import { getTemplate, type TemplateId } from '@/finder/templates'
import { tree } from '@/finder/tree'
import { recognitionFor } from '@/reference/recognition'
import { anchorId, itemKey, BLOCK_LABELS, type BlockId, type ReferenceSection as Section } from '@/reference/sections'

import Tabs from '@components/Tabs/Tabs'
import { LANGUAGES } from '@components/Language/LanguageProvider'

import ConstraintsTable from '@sections/Constraints/ConstraintsTable'
import OneDimensionalVariantsTable from '@sections/DynamicProgramming/OneDimensionalVariantsTable'
import Chart from '@sections/BigO/Chart'
import DataStructureOperationsTable from '@sections/BigO/DataStructureOperationsTable'
import SortingAlgorithmsTable from '@sections/BigO/SortingAlgorithmsTable'

const BLOCKS: Record<BlockId, ComponentType<{ title: string }>> = {
    constraints: ConstraintsTable,
    'dp-1d-variants': OneDimensionalVariantsTable,
    'bigo-chart': Chart,
    'bigo-operations': DataStructureOperationsTable,
    'bigo-sorting': SortingAlgorithmsTable,
}

function Recognize({ id }: { id: TemplateId }) {
    const leaves = recognitionFor(id, tree)
    if (leaves.length === 0) return null

    return (
        <div className={styles.recognize}>
            <h4>Recognize it</h4>
            {leaves.map((leaf) => (
                <div key={leaf.leafId} className={styles.leaf}>
                    <p className={styles.leafSummary}><strong>{leaf.name}.</strong> {leaf.summary}</p>
                    <ul className={styles.cues}>
                        {leaf.cues.map((cue) => <li key={cue}>{cue}</li>)}
                    </ul>
                </div>
            ))}
        </div>
    )
}

function TemplateItem({ id }: { id: TemplateId }) {
    const entry = getTemplate(id)
    const lead = (
        <>
            <Recognize id={id} />
            <p className={styles.cost}>Time {entry.time} · Space {entry.space}</p>
        </>
    )

    return (
        <Tabs title={entry.title} lead={lead}>
            {LANGUAGES.map((language) => (
                <Tabs.Tab key={language} language={language} code={entry.code[language]} />
            ))}
        </Tabs>
    )
}

export default function ReferenceSection({ section }: { section: Section }) {
    return (
        <div className={sectionStyles.container}>
            <h2 className={sectionStyles.sectionHeader}>{section.title}</h2>
            {section.items.map((item) => {
                const Block = 'block' in item ? BLOCKS[item.block] : null
                return (
                    <section key={itemKey(item)} id={anchorId(section.id, item)}>
                        {'template' in item ? <TemplateItem id={item.template} /> : Block && <Block title={BLOCK_LABELS[item.block]} />}
                    </section>
                )
            })}
        </div>
    )
}
