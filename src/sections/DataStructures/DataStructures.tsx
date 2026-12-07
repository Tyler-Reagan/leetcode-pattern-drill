import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import TriePY from '@code/python/data_structures/trie.py?raw'
import LruCachePY from '@code/python/data_structures/lru_cache.py?raw'
import UnionFindPY from '@code/python/data_structures/union_find.py?raw'
import UnionFindOptimizedPY from '@code/python/data_structures/union_find_optimized.py?raw'

import TrieJS from '@code/javascript/data_structures/trie.js?raw'
import LruCacheJS from '@code/javascript/data_structures/lru_cache.js?raw'
import UnionFindJS from '@code/javascript/data_structures/union_find.js?raw'
import UnionFindOptimizedJS from '@code/javascript/data_structures/union_find_optimized.js?raw'

import TrieJAVA from '@code/java/data_structures/trie.java?raw'
import LruCacheJAVA from '@code/java/data_structures/lru_cache.java?raw'
import UnionFindJAVA from '@code/java/data_structures/union_find.java?raw'
import UnionFindOptimizedJAVA from '@code/java/data_structures/union_find_optimized.java?raw'

import TrieCPP from '@code/cpp/data_structures/trie.cpp?raw'
import LruCacheCPP from '@code/cpp/data_structures/lru_cache.cpp?raw'
import UnionFindCPP from '@code/cpp/data_structures/union_find.cpp?raw'
import UnionFindOptimizedCPP from '@code/cpp/data_structures/union_find_optimized.cpp?raw'

export default function DataStructures() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Data Structures</h2>
            <section id="ds-union-find">
                <Tabs title="union find">
                    <Tabs.Tab code={UnionFindPY} language="python" />
                    <Tabs.Tab code={UnionFindJS} language="javascript" />
                    <Tabs.Tab code={UnionFindJAVA} language="java" />
                    <Tabs.Tab code={UnionFindCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="ds-union-find-optimized">
                <Tabs title="union find optimized">
                    <Tabs.Tab code={UnionFindOptimizedPY} language="python" />
                    <Tabs.Tab code={UnionFindOptimizedJS} language="javascript" />
                    <Tabs.Tab code={UnionFindOptimizedJAVA} language="java" />
                    <Tabs.Tab code={UnionFindOptimizedCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="ds-trie">
                <Tabs title="trie">
                    <Tabs.Tab code={TriePY} language="python" />
                    <Tabs.Tab code={TrieJS} language="javascript" />
                    <Tabs.Tab code={TrieJAVA} language="java" />
                    <Tabs.Tab code={TrieCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="ds-lru-cache">
                <Tabs title="LRU cache (hash map + doubly linked list)">
                    <Tabs.Tab code={LruCachePY} language="python" />
                    <Tabs.Tab code={LruCacheJS} language="javascript" />
                    <Tabs.Tab code={LruCacheJAVA} language="java" />
                    <Tabs.Tab code={LruCacheCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
