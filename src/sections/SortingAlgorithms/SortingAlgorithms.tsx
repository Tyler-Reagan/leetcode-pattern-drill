import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import BucketSortPY from '@code/python/sorting_algorithms/bucket_sort.py?raw'
import CountingSortPY from '@code/python/sorting_algorithms/counting_sort.py?raw'
import MergeSortPY from '@code/python/sorting_algorithms/merge_sort.py?raw'
import QuickSortPY from '@code/python/sorting_algorithms/quick_sort.py?raw'

import BucketSortJS from '@code/javascript/sorting_algorithms/bucket_sort.js?raw'
import CountingSortJS from '@code/javascript/sorting_algorithms/counting_sort.js?raw'
import MergeSortJS from '@code/javascript/sorting_algorithms/merge_sort.js?raw'
import QuickSortJS from '@code/javascript/sorting_algorithms/quick_sort.js?raw'

import BucketSortJAVA from '@code/java/sorting_algorithms/bucket_sort.java?raw'
import CountingSortJAVA from '@code/java/sorting_algorithms/counting_sort.java?raw'
import MergeSortJAVA from '@code/java/sorting_algorithms/merge_sort.java?raw'
import QuickSortJAVA from '@code/java/sorting_algorithms/quick_sort.java?raw'

import BucketSortCPP from '@code/cpp/sorting_algorithms/bucket_sort.cpp?raw'
import CountingSortCPP from '@code/cpp/sorting_algorithms/counting_sort.cpp?raw'
import MergeSortCPP from '@code/cpp/sorting_algorithms/merge_sort.cpp?raw'
import QuickSortCPP from '@code/cpp/sorting_algorithms/quick_sort.cpp?raw'

export default function Stack() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Sorting Algorithms</h2>
            <section id="sort-merge">
                <Tabs title="merge sort">
                    <Tabs.Tab code={MergeSortPY} language="python" />
                    <Tabs.Tab code={MergeSortJS} language="javascript" />
                    <Tabs.Tab code={MergeSortJAVA} language="java" />
                    <Tabs.Tab code={MergeSortCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="sort-quick">
                <Tabs title="quick sort">
                    <Tabs.Tab code={QuickSortPY} language="python" />
                    <Tabs.Tab code={QuickSortJS} language="javascript" />
                    <Tabs.Tab code={QuickSortJAVA} language="java" />
                    <Tabs.Tab code={QuickSortCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="sort-counting">
                <Tabs title="counting sort">
                    <Tabs.Tab code={CountingSortPY} language="python" />
                    <Tabs.Tab code={CountingSortJS} language="javascript" />
                    <Tabs.Tab code={CountingSortJAVA} language="java" />
                    <Tabs.Tab code={CountingSortCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="sort-bucket">
                <Tabs title="bucket sort">
                    <Tabs.Tab code={BucketSortPY} language="python" />
                    <Tabs.Tab code={BucketSortJS} language="javascript" />
                    <Tabs.Tab code={BucketSortJAVA} language="java" />
                    <Tabs.Tab code={BucketSortCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
