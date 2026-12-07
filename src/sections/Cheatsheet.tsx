import { REFERENCE_SECTIONS } from '@/reference/sections'

import ReferenceSection from './ReferenceSection'

// The Reference, organised by pattern. The sections, their order and the table of contents all come
// from @/reference/sections.
export default function Cheatsheet() {
    return (
        <>
            {REFERENCE_SECTIONS.map((section) => (
                <ReferenceSection key={section.id} section={section} />
            ))}
        </>
    )
}
