import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'
import OneDimensionalVariantsTable from './OneDimensionalVariantsTable'

import TopDownPY from '@code/python/dynamic_programming/top_down.py?raw'
import BottomUpPY from '@code/python/dynamic_programming/bottom_up.py?raw'
import KadanePY from '@code/python/dynamic_programming/kadane.py?raw'
import UnboundedKnapsackPY from '@code/python/dynamic_programming/unbounded_knapsack.py?raw'
import ZeroOneKnapsackPY from '@code/python/dynamic_programming/zero_one_knapsack.py?raw'
import Sequence1dPY from '@code/python/dynamic_programming/sequence_1d.py?raw'
import Sequence2dPY from '@code/python/dynamic_programming/sequence_2d.py?raw'

import TopDownJS from '@code/javascript/dynamic_programming/top_down.js?raw'
import BottomUpJS from '@code/javascript/dynamic_programming/bottom_up.js?raw'
import KadaneJS from '@code/javascript/dynamic_programming/kadane.js?raw'
import UnboundedKnapsackJS from '@code/javascript/dynamic_programming/unbounded_knapsack.js?raw'
import ZeroOneKnapsackJS from '@code/javascript/dynamic_programming/zero_one_knapsack.js?raw'
import Sequence1dJS from '@code/javascript/dynamic_programming/sequence_1d.js?raw'
import Sequence2dJS from '@code/javascript/dynamic_programming/sequence_2d.js?raw'

import TopDownJAVA from '@code/java/dynamic_programming/top_down.java?raw'
import BottomUpJAVA from '@code/java/dynamic_programming/bottom_up.java?raw'
import KadaneJAVA from '@code/java/dynamic_programming/kadane.java?raw'
import UnboundedKnapsackJAVA from '@code/java/dynamic_programming/unbounded_knapsack.java?raw'
import ZeroOneKnapsackJAVA from '@code/java/dynamic_programming/zero_one_knapsack.java?raw'
import Sequence1dJAVA from '@code/java/dynamic_programming/sequence_1d.java?raw'
import Sequence2dJAVA from '@code/java/dynamic_programming/sequence_2d.java?raw'

import TopDownCPP from '@code/cpp/dynamic_programming/top_down.cpp?raw'
import BottomUpCPP from '@code/cpp/dynamic_programming/bottom_up.cpp?raw'
import KadaneCPP from '@code/cpp/dynamic_programming/kadane.cpp?raw'
import UnboundedKnapsackCPP from '@code/cpp/dynamic_programming/unbounded_knapsack.cpp?raw'
import ZeroOneKnapsackCPP from '@code/cpp/dynamic_programming/zero_one_knapsack.cpp?raw'
import Sequence1dCPP from '@code/cpp/dynamic_programming/sequence_1d.cpp?raw'
import Sequence2dCPP from '@code/cpp/dynamic_programming/sequence_2d.cpp?raw'

export default function DynamicProgramming() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Dynamic Programming</h2>
            <OneDimensionalVariantsTable />
            <section id="dp-top-down">
                <Tabs title="DP top-down">
                    <Tabs.Tab code={TopDownPY} language="python" />
                    <Tabs.Tab code={TopDownJS} language="javascript" />
                    <Tabs.Tab code={TopDownJAVA} language="java" />
                    <Tabs.Tab code={TopDownCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="dp-bottom-up">
                <Tabs title="DP bottom-up">
                    <Tabs.Tab code={BottomUpPY} language="python" />
                    <Tabs.Tab code={BottomUpJS} language="javascript" />
                    <Tabs.Tab code={BottomUpJAVA} language="java" />
                    <Tabs.Tab code={BottomUpCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="dp-kadane">
                <Tabs title="Kadane (max-sum subarray)">
                    <Tabs.Tab code={KadanePY} language="python" />
                    <Tabs.Tab code={KadaneJS} language="javascript" />
                    <Tabs.Tab code={KadaneJAVA} language="java" />
                    <Tabs.Tab code={KadaneCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="dp-unbounded-knapsack">
                <Tabs title="unbounded knapsack">
                    <Tabs.Tab code={UnboundedKnapsackPY} language="python" />
                    <Tabs.Tab code={UnboundedKnapsackJS} language="javascript" />
                    <Tabs.Tab code={UnboundedKnapsackJAVA} language="java" />
                    <Tabs.Tab code={UnboundedKnapsackCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="dp-01-knapsack">
                <Tabs title="0/1 knapsack">
                    <Tabs.Tab code={ZeroOneKnapsackPY} language="python" />
                    <Tabs.Tab code={ZeroOneKnapsackJS} language="javascript" />
                    <Tabs.Tab code={ZeroOneKnapsackJAVA} language="java" />
                    <Tabs.Tab code={ZeroOneKnapsackCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="dp-sequence-1d">
                <Tabs title="1D sequence DP (LIS)">
                    <Tabs.Tab code={Sequence1dPY} language="python" />
                    <Tabs.Tab code={Sequence1dJS} language="javascript" />
                    <Tabs.Tab code={Sequence1dJAVA} language="java" />
                    <Tabs.Tab code={Sequence1dCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="dp-sequence-2d">
                <Tabs title="2D two-sequence DP (LCS)">
                    <Tabs.Tab code={Sequence2dPY} language="python" />
                    <Tabs.Tab code={Sequence2dJS} language="javascript" />
                    <Tabs.Tab code={Sequence2dJAVA} language="java" />
                    <Tabs.Tab code={Sequence2dCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
