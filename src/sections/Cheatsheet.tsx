import { REFERENCE_SECTIONS } from '@/reference/sections'

import ReferenceSection from './ReferenceSection'

export default function Cheatsheet() {
    return (
        <>
            {REFERENCE_SECTIONS.map((section) => (
                <ReferenceSection key={section.id} section={section} />
            ))}
        </>
    )
}
