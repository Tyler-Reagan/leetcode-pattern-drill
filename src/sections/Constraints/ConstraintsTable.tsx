import styles from '@sections/table.module.sass'

const ROWS: Array<{ n: string; target: string; patterns: string }> = [
    // \u00a0 keeps "≤ 10⁵" and "O(n log n)" whole when a cell wraps
    { n: '≤\u00a010–12', target: 'O(n!)', patterns: 'permutations' },
    { n: '≤\u00a020–25', target: 'O(2ⁿ)', patterns: 'subsets, bitmask' },
    { n: '≤\u00a0500', target: 'O(n³)', patterns: '' },
    { n: '≤\u00a05·10³', target: 'O(n²)', patterns: '' },
    { n: '≤\u00a010⁵–10⁶', target: 'O(n\u00a0log\u00a0n) / O(n)', patterns: 'sort, heap, two pointers, window, prefix, hashing' },
    { n: '≥\u00a010⁹ or a value range', target: 'O(log\u00a0n) / O(1)', patterns: 'binary search on answer, math' },
]

export default function ConstraintsTable({ title }: { title: string }) {
    return (
        <div className={styles.container}>
            <h3>{title}</h3>
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>n</th>
                            <th>Target</th>
                            <th>Patterns</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ROWS.map((row) => (
                            <tr key={row.n}>
                                <td>{row.n}</td>
                                <td><code>{row.target}</code></td>
                                <td>{row.patterns}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
