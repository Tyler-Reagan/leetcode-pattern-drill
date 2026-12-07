import styles from './bigo.module.sass'

export default function DataStructureOperationsTable({ title }: { title: string }) {
    return (
        <div className={styles.container}>
            <h3>{title}</h3>
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <tbody>
                        <tr>
                            <th>Data Structure</th>
                            <th colSpan={8}>Time Complexity</th>
                            <th>Space Complexity</th>
                        </tr>
                        <tr>
                            <th></th>
                            <th colSpan={4}>Average</th>
                            <th colSpan={4}>Worst</th>
                            <th>Worst</th>
                        </tr>
                        <tr>
                            <th></th>
                            <th>Access</th>
                            <th>Search</th>
                            <th>Insertion</th>
                            <th>Deletion</th>
                            <th>Access</th>
                            <th>Search</th>
                            <th>Insertion</th>
                            <th>Deletion</th>
                            <th></th>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Array_data_structure" target="_blank">Array</a></td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Stack_(abstract_data_type)" target="_blank">Stack</a></td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Queue_(abstract_data_type)" target="_blank">Queue</a></td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Singly_linked_list#Singly_linked_lists" target="_blank">Singly-Linked List</a></td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Doubly_linked_list" target="_blank">Doubly-Linked List</a></td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.green}>O(1)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Hash_table" target="_blank">Hash Table</a></td>
                            <td className={styles.gray}>N/A</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.green}>Θ(1)</td>
                            <td className={styles.gray}>N/A</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="http://en.wikipedia.org/wiki/Binary_search_tree" target="_blank">Binary Search Tree</a></td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="https://en.wikipedia.org/wiki/Self-balancing_binary_search_tree" target="_blank">Balanced BST (AVL / Red-Black)</a></td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                        <tr className={styles.dataRow}>
                            <td><a href="https://en.wikipedia.org/wiki/Binary_heap" target="_blank">Binary Heap</a></td>
                            <td className={styles.green}>Θ(1), top only</td>
                            <td className={styles.yellow}>Θ(n)</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                            <td className={styles.oliveGreen}>Θ(log(n))</td>
                            <td className={styles.green}>O(1), top only</td>
                            <td className={styles.yellow}>O(n)</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                            <td className={styles.oliveGreen}>O(log(n))</td>
                            <td className={styles.yellow}>O(n)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}
