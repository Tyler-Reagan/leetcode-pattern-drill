import styles from './variantsTable.module.sass'

export default function OneDimensionalVariantsTable() {
    return (
        <section id="dp-1d-variants">
            <div className={styles.container}>
                <h3>1D DP Variants</h3>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>1D DP Variant</th>
                                <th>Top-Down (Memoization)</th>
                                <th>Bottom-Up (Tabulation)</th>
                                <th>Practical Trade-Off</th>
                                <th>Examples</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <strong>Input Index</strong> (<code>dp[i]</code>)
                                </td>
                                <td>
                                    <code>solve(i)</code> looks at fixed offsets (<code>i-1</code>, <code>i+1</code>) or all earlier <code>j &lt; i</code>.
                                </td>
                                <td>
                                    <code>for i in 0..n:</code> fills left-to-right (or right-to-left).
                                </td>
                                <td>
                                    <strong>Bottom-up</strong> is usually preferred: nearly every index is visited anyway, and fixed-offset recurrences compress to <code>O(1)</code> space.
                                </td>
                                <td>House Robber, LIS, Word Break, Decode Ways</td>
                            </tr>
                            <tr>
                                <td>
                                    <strong>Value / Capacity</strong> (<code>dp[w]</code>)
                                </td>
                                <td>
                                    Unbounded: <code>solve(rem)</code> tries each item. 0/1 needs 2D <code>solve(i, rem)</code>.
                                </td>
                                <td>
                                    Loop items outer &amp; <code>w</code> <strong>forward</strong> (unbounded combinations) or <strong>backward</strong> (0/1). Loop <code>w</code> outer for permutations.
                                </td>
                                <td>
                                    <strong>Top-down</strong> skips unreachable values (e.g. coins <code>[2, 4]</code> skip odd totals). <strong>Bottom-up</strong> compresses 0/1 knapsack from <code>O(n·W)</code> to <code>O(W)</code> space.
                                </td>
                                <td>Coin Change, 0/1 Knapsack, Combination Sum IV</td>
                            </tr>
                            <tr>
                                <td>
                                    <strong>Subproblem Size</strong> (<code>dp[n]</code>)
                                </td>
                                <td>
                                    <code>solve(n)</code> splits size <code>n</code> into smaller sizes (e.g. <code>k</code> and <code>n-k-1</code>).
                                </td>
                                <td>
                                    <code>for size in 1..n:</code> builds smaller sizes before larger ones.
                                </td>
                                <td>
                                    <strong>Top-down</strong> is easier first when splits are irregular or sparse. <em>(If subarray endpoints matter, use 2D interval DP <code>dp[l][r]</code>.)</em>
                                </td>
                                <td>Unique BSTs (Catalan), Integer Break</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}
