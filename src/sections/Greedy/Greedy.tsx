import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import GreedyPY from '@code/python/greedy/greedy.py?raw'
import GreedyJS from '@code/javascript/greedy/greedy.js?raw'
import GreedyJAVA from '@code/java/greedy/greedy.java?raw'
import GreedyCPP from '@code/cpp/greedy/greedy.cpp?raw'

export default function Greedy() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Greedy</h2>
            <section id="greedy">
                <Tabs title="greedy (single-pass exchange)">
                    <Tabs.Tab code={GreedyPY} language="python" />
                    <Tabs.Tab code={GreedyJS} language="javascript" />
                    <Tabs.Tab code={GreedyJAVA} language="java" />
                    <Tabs.Tab code={GreedyCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
