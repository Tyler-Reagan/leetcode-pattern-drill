import styles from './Tabs.module.sass'

import { Children, ReactElement, ReactNode } from 'react'
import { useLanguage } from '@components/Language/LanguageProvider'

import clsx from '@utils/clsx'
import Code from '@components/Code/Code'
import CopyButton from '@components/CopyButton/CopyButton'

import SvgPython from '@icons/Python'
import SvgJavascript from '@/icons/Javascript'
import SvgCpp from '@icons/Cpp'
import SvgJava from '@/icons/Java'

interface TabsProps {
    title: string
    lead?: ReactNode
    // flat: no box of its own, for use inside a surface that is already a card
    flat?: boolean
    children: ReactNode
}

interface TabProps {
    /** null while the sources are still loading */
    code: string | null
    language: 'python' | 'javascript' | 'java' | 'cpp'
}

const LANGUAGE_ICONS = {
    python: SvgPython,
    javascript: SvgJavascript,
    java: SvgJava,
    cpp: SvgCpp,
}

const LANGUAGE_LABELS = {
    python: { short: 'Py', full: 'Python' },
    javascript: { short: 'JS', full: 'JavaScript' },
    java: { short: 'Java', full: 'Java' },
    cpp: { short: 'C++', full: 'C++' },
}

export default function Tabs({ title, lead, flat = false, children }: TabsProps) {
    const { selectedLanguage, setSelectedLanguage } = useLanguage()
    const tabs = Children.toArray(children) as ReactElement<TabProps>[]
    const matchIndex = tabs.findIndex(
        (tab) => tab.props.language === selectedLanguage
    )
    const activeIndex = matchIndex === -1 ? 0 : matchIndex
    const code = tabs[activeIndex]?.props.code ?? null
    const language = tabs[activeIndex]?.props.language

    const changeTab = (index: number) => {
        setSelectedLanguage(tabs[index].props.language)
    }
    const handleCopy = () => navigator.clipboard.writeText(code ?? '')

    const renderTabButtons = () => {
        return tabs.map((tab, index) => {
            const LanguageIcon = LANGUAGE_ICONS[tab.props.language]
            const { short, full } = LANGUAGE_LABELS[tab.props.language]

            return (
                <button
                    type="button"
                    role="tab"
                    aria-label={`${full} code`}
                    aria-selected={index === activeIndex}
                    className={styles.tabButton}
                    key={index}
                    onClick={() => changeTab(index)}
                >
                    <LanguageIcon />
                    <span>{short}</span>
                </button>
            )
        })
    }

    return (
        <div className={clsx(styles.container, flat && styles.flat)}>
            <h3>{title}</h3>
            {lead}
            <div className={styles.buttonContainer}>
                <div role="tablist" className={styles.tabButtonContainer}>
                    {renderTabButtons()}
                </div>
                <CopyButton onClick={handleCopy} />
            </div>
            <div role="tabpanel" className="tabs-content">
                <Code code={code} language={language} />
            </div>
        </div>
    )
}


Tabs.Tab = (children: TabProps) => <>{children}</>
