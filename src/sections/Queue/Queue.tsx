import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import MonotonicDequePY from '@code/python/queue/monotonic_deque.py?raw'
import QueueDesignPY from '@code/python/queue/queue_design.py?raw'

import MonotonicDequeJS from '@code/javascript/queue/monotonic_deque.js?raw'
import QueueDesignJS from '@code/javascript/queue/queue_design.js?raw'

import MonotonicDequeJAVA from '@code/java/queue/monotonic_deque.java?raw'
import QueueDesignJAVA from '@code/java/queue/queue_design.java?raw'

import MonotonicDequeCPP from '@code/cpp/queue/monotonic_deque.cpp?raw'
import QueueDesignCPP from '@code/cpp/queue/queue_design.cpp?raw'

export default function Queue() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Queue</h2>
            <section id="queue-monotonic-deque">
                <Tabs title="monotonic deque (sliding window max)">
                    <Tabs.Tab code={MonotonicDequePY} language="python" />
                    <Tabs.Tab code={MonotonicDequeJS} language="javascript" />
                    <Tabs.Tab code={MonotonicDequeJAVA} language="java" />
                    <Tabs.Tab code={MonotonicDequeCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="queue-design">
                <Tabs title="rolling queue (expire by window)">
                    <Tabs.Tab code={QueueDesignPY} language="python" />
                    <Tabs.Tab code={QueueDesignJS} language="javascript" />
                    <Tabs.Tab code={QueueDesignJAVA} language="java" />
                    <Tabs.Tab code={QueueDesignCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
