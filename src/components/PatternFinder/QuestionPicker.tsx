import styles from './patternfinder.module.sass'

import { useState } from 'react'

import { findProblems, type Question } from '@/finder/drill'

// Choose the LeetCode problem to run. The list never shows a pattern: that is the answer.
export default function QuestionPicker({ onPick }: { onPick: (question: Question) => void }) {
    const [text, setText] = useState('')
    const matches = findProblems(text)
    // Enter takes an exact number, or the only match; never the first of several.
    const choice = matches.find(({ problem }) => String(problem.lc) === text.trim())
        ?? (matches.length === 1 ? matches[0] : undefined)

    return (
        <div className={styles.picker}>
            <p className={styles.stripTitle}>Or choose a LeetCode problem</p>
            <form onSubmit={(event) => { event.preventDefault(); if (choice) onPick(choice) }}>
                <input
                    className={styles.pickerInput}
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    placeholder="LC number or title, e.g. 15 or two sum"
                    aria-label="Find a problem by LeetCode number or title"
                    autoComplete="off"
                />
            </form>
            {matches.length > 0 ? (
                <ul className={styles.pickerList} aria-label="Problems">
                    {matches.map((question) => (
                        <li key={question.problem.lc}>
                            <button type="button" className={styles.pickerItem} onClick={() => onPick(question)}>
                                <span className={styles.pickerNum}>LC {question.problem.lc}</span>
                                {question.text}
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className={styles.lead} role="status">Not in the set. Try another problem or a random question.</p>
            )}
        </div>
    )
}
