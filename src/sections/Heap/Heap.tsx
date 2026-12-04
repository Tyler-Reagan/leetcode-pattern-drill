import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import FindTopKElementsPY from '@code/python/heap/find_top_k_elements.py?raw'
import MergeKSortedPY from '@code/python/heap/merge_k_sorted.py?raw'
import TwoHeapsPY from '@code/python/heap/two_heaps.py?raw'

import FindTopKElementsJS from '@code/javascript/heap/find_top_k_elements.js?raw'
import MergeKSortedJS from '@code/javascript/heap/merge_k_sorted.js?raw'
import TwoHeapsJS from '@code/javascript/heap/two_heaps.js?raw'

import FindTopKElementsJAVA from '@code/java/heap/find_top_k_elements.java?raw'
import MergeKSortedJAVA from '@code/java/heap/merge_k_sorted.java?raw'
import TwoHeapsJAVA from '@code/java/heap/two_heaps.java?raw'

import FindTopKElementsCPP from '@code/cpp/heap/find_top_k_elements.cpp?raw'
import MergeKSortedCPP from '@code/cpp/heap/merge_k_sorted.cpp?raw'
import TwoHeapsCPP from '@code/cpp/heap/two_heaps.cpp?raw'

export default function Heap() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Heap</h2>
            <section id="heap-find-top-k-elements">
                <Tabs title="find top k elements">
                    <Tabs.Tab code={FindTopKElementsPY} language="python" />
                    <Tabs.Tab code={FindTopKElementsJS} language="javascript" />
                    <Tabs.Tab code={FindTopKElementsJAVA} language="java" />
                    <Tabs.Tab code={FindTopKElementsCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="heap-merge-k">
                <Tabs title="merge K sorted lists">
                    <Tabs.Tab code={MergeKSortedPY} language="python" />
                    <Tabs.Tab code={MergeKSortedJS} language="javascript" />
                    <Tabs.Tab code={MergeKSortedJAVA} language="java" />
                    <Tabs.Tab code={MergeKSortedCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="heap-two-heaps">
                <Tabs title="two heaps (running median)">
                    <Tabs.Tab code={TwoHeapsPY} language="python" />
                    <Tabs.Tab code={TwoHeapsJS} language="javascript" />
                    <Tabs.Tab code={TwoHeapsJAVA} language="java" />
                    <Tabs.Tab code={TwoHeapsCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
