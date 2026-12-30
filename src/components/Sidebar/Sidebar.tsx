import styles from './Sidebar.module.sass'

import { AnimationEvent, RefObject, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from 'react-responsive'
import { useClickOutside } from '@/hooks/useClickOutside'
import { useSidebar } from '@components/Sidebar/SidebarProvider'
import { useView } from '@components/View/ViewProvider'

import clsx from '@utils/clsx'
import TableOfContents from '@components/TableOfContents/TableOfContents'
import { REFERENCE_TOC } from './referenceToc'
import { PARETO_TOC } from './paretoToc'

interface SidebarProps {
    hamburgerButtonRef: RefObject<HTMLButtonElement | null>
}

export default function Sidebar({ hamburgerButtonRef }: SidebarProps) {
    const ref = useRef<HTMLElement>(null)
    const { isSidebarOpen, showSidebar, hideSidebar } = useSidebar()
    const { view } = useView()
    // Starts hidden when the sidebar starts closed, so it does not play its exit on load.
    const [shouldHide, setShouldHide] = useState<boolean>(() => !isSidebarOpen)

    const title = view === 'pareto' ? 'Pareto Set' : 'Reference'

    const classes = clsx(
        styles.sidebar,
        !isSidebarOpen && styles.exit,
        !isSidebarOpen && shouldHide && styles.hide
    )

    const handleMediaQueryChange = (matches: boolean) => {
        if (matches && isSidebarOpen) hideSidebar()
        else if (!matches && !isSidebarOpen && view !== 'finder') showSidebar()
    }

    // The sidebar indexes the Reference and the Pareto Set; it never stays open on the Finder.
    useEffect(() => {
        if (view === 'finder' && isSidebarOpen) hideSidebar()
    }, [view, isSidebarOpen, hideSidebar])

    const isScreenMd = useMediaQuery({ maxWidth: 768 }, undefined, handleMediaQueryChange)

    const hideSidebarMd = () => {
        if (isScreenMd && isSidebarOpen) hideSidebar()
    }
    // Children (tooltips, etc.) bubble their own animation events up to the nav.
    const handleAnimationStart = (event: AnimationEvent<HTMLElement>) => {
        if (event.target === event.currentTarget) setShouldHide(false)
    }
    const handleAnimationEnd = (event: AnimationEvent<HTMLElement>) => {
        if (event.target === event.currentTarget && !isSidebarOpen) setShouldHide(true)
    }

    useClickOutside([ref, hamburgerButtonRef], hideSidebarMd)

    return (
        <nav
            ref={ref}
            id="sidebar-sections"
            aria-label={`${title} sections`}
            className={classes}
            onAnimationStart={handleAnimationStart}
            onAnimationEndCapture={handleAnimationEnd}
        >
            <h2 className={styles.heading}>{title}</h2>
            <div className={styles.scrollContainer}>
                <TableOfContents entries={view === 'pareto' ? PARETO_TOC : REFERENCE_TOC} />
            </div>
        </nav>
    )
}
