import styles from './bigo.module.sass'

export default function SortingAlgorithmsTable({ title }: { title: string }) {
    return (
        <div className={styles.container}>
            <h3>{title}</h3>
            <div className={styles.tableWrapper}>
                <table>
                    <tbody>
                        <tr>
                            <th>Algorithm</th>
                            <th colSpan={3}>Time Complexity</th>
                            <th>Space Complexity</th>
                        </tr>
                        <tr>
                            <th></th>
                            <th>Best</th>
                            <th>Average</th>
                            <th>Worst</th>
                            <th>Worst</th>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Quicksort" target="_blank" rel="noreferrer">Quicksort</a></td>
                            <td className={styles.orange}>Ω(n log(n))</td>
                            <td className={styles.orange}>Θ(n log(n))</td>
                            <td className={styles.red}>O(n^2)</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Merge_sort" target="_blank" rel="noreferrer">Mergesort</a></td>
                            <td className={styles.orange}>Ω(n log(n))</td>
                            <td className={styles.orange}>Θ(n log(n))</td>
                            <td className={styles.orange}>O(n log(n))</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Timsort" target="_blank" rel="noreferrer">Timsort</a> (the built-in sort in Python, JavaScript (V8) and Java for objects)</td>
                            <td className={styles.yellow}>Ω(n)</td>
                            <td className={styles.orange}>Θ(n log(n))</td>
                            <td className={styles.orange}>O(n log(n))</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Heapsort" target="_blank" rel="noreferrer">Heapsort</a></td>
                            <td className={styles.orange}>Ω(n log(n))</td>
                            <td className={styles.orange}>Θ(n log(n))</td>
                            <td className={styles.orange}>O(n log(n))</td>
                            <td className={styles.green}>O(1)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="https://en.wikipedia.org/wiki/Counting_sort" target="_blank" rel="noreferrer">Counting Sort</a></td>
                            <td className={styles.green}>Ω(n+k)</td>
                            <td className={styles.green}>Θ(n+k)</td>
                            <td className={styles.green}>O(n+k)</td>
                            <td className={styles.yellow}>O(k)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Bucket_sort" target="_blank" rel="noreferrer">Bucket Sort</a></td>
                            <td className={styles.green}>Ω(n+k)</td>
                            <td className={styles.green}>Θ(n+k)</td>
                            <td className={styles.red}>O(n^2)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
