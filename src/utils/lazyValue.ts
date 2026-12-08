export interface LazyValue<T> {
    get: () => T | null
    load: () => Promise<T>
}

export function lazyValue<T>(loader: () => Promise<T>): LazyValue<T> {
    let value: T | null = null
    let pending: Promise<T> | null = null

    return {
        get: () => value,
        load: () => (pending ??= loader().then((loaded) => (value = loaded))),
    }
}
