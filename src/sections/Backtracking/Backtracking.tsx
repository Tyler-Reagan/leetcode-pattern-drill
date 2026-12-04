import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import BacktrackingPY from '@code/python/backtracking/backtracking.py?raw'
import PruningPY from '@code/python/backtracking/pruning.py?raw'

import BacktrackingJS from '@code/javascript/backtracking/backtracking.js?raw'
import PruningJS from '@code/javascript/backtracking/pruning.js?raw'

import BacktrackingJAVA from '@code/java/backtracking/backtracking.java?raw'
import PruningJAVA from '@code/java/backtracking/pruning.java?raw'

import BacktrackingCPP from '@code/cpp/backtracking/backtracking.cpp?raw'
import PruningCPP from '@code/cpp/backtracking/pruning.cpp?raw'

export default function Backtracking() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Backtracking</h2>
            <section id="backtracking-backtracking">
                <Tabs title="backtracking">
                    <Tabs.Tab code={BacktrackingPY} language="python" />
                    <Tabs.Tab code={BacktrackingJS} language="javascript" />
                    <Tabs.Tab code={BacktrackingJAVA} language="java" />
                    <Tabs.Tab code={BacktrackingCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="backtracking-pruning">
                <Tabs title="backtracking with pruning">
                    <Tabs.Tab code={PruningPY} language="python" />
                    <Tabs.Tab code={PruningJS} language="javascript" />
                    <Tabs.Tab code={PruningJAVA} language="java" />
                    <Tabs.Tab code={PruningCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
