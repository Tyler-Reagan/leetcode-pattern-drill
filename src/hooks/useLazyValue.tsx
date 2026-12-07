import { useEffect, useState } from 'react'

import type { LazyValue } from '@utils/lazyValue'

export function useLazyValue<T>(lazy: LazyValue<T>): T | null {
    const [value, setValue] = useState(lazy.get)

    useEffect(() => {
        if (value !== null) return
        let live = true
        // wrapped because the value may itself be a function
        lazy.load().then((loaded) => { if (live) setValue(() => loaded) })
        return () => { live = false }
    }, [lazy, value])

    return value
}
