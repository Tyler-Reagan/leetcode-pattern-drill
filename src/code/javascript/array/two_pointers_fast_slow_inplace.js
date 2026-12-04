const fn = (arr) => {
    let write = 0

    for (let read = 0; read < arr.length; read++) {
        if (KEEP_CONDITION) {
            // TODO: decide whether arr[read] stays
            arr[write] = arr[read]
            write++
        }
    }

    return write
}
