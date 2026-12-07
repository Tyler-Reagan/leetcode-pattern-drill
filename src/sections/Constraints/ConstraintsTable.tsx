import styles from '@sections/table.module.sass'

// Read n from the problem's constraints: the largest n tells you how slow a solution can be.
const ROWS: Array<{ n: string; target: string; patterns: string }> = [
    { n: '≤ 10–12', target: 'O(n!)', patterns: 'permutations' },
    { n: '≤ 20–25', target: 'O(2ⁿ)', patterns: 'subsets, bitmask' },
    { n: '≤ 500', target: 'O(n³)', patterns: '' },
    { n: '≤ 5·10³', target: 'O(n²)', patterns: '' },
    { n: '≤ 10⁵–10⁶', target: 'O(n log n) / O(n)', patterns: 'sort, heap, two pointers, window, prefix, hashing' },
    { n: '≥ 10⁹ or a value range', target: 'O(log n) / O(1)', patterns: 'binary search on answer, math' },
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
