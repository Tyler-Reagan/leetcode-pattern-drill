import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import DiagonalsPY from '@code/python/matrix/diagonals.py?raw'
import RotateTransposePY from '@code/python/matrix/rotate_transpose.py?raw'

import DiagonalsJS from '@code/javascript/matrix/diagonals.js?raw'
import RotateTransposeJS from '@code/javascript/matrix/rotate_transpose.js?raw'

import DiagonalsJAVA from '@code/java/matrix/diagonals.java?raw'
import RotateTransposeJAVA from '@code/java/matrix/rotate_transpose.java?raw'

import DiagonalsCPP from '@code/cpp/matrix/diagonals.cpp?raw'
import RotateTransposeCPP from '@code/cpp/matrix/rotate_transpose.cpp?raw'

export default function Matrix() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Matrix</h2>
            <section id="matrix-diagonals">
                <Tabs title="diagonals / anti-diagonals">
                    <Tabs.Tab code={DiagonalsPY} language="python" />
                    <Tabs.Tab code={DiagonalsJS} language="javascript" />
                    <Tabs.Tab code={DiagonalsJAVA} language="java" />
                    <Tabs.Tab code={DiagonalsCPP} language="cpp" />
                </Tabs>
            </section>
            <section id="matrix-rotate-transpose">
                <Tabs title="rotate / transpose">
                    <Tabs.Tab code={RotateTransposePY} language="python" />
                    <Tabs.Tab code={RotateTransposeJS} language="javascript" />
                    <Tabs.Tab code={RotateTransposeJAVA} language="java" />
                    <Tabs.Tab code={RotateTransposeCPP} language="cpp" />
                </Tabs>
            </section>
        </div>
    )
}
