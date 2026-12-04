public int fn(int[] arr) {
    int write = 0;

    for (int read = 0; read < arr.length; read++) {
        if (KEEP_CONDITION) {
            // TODO: decide whether arr[read] stays
            arr[write] = arr[read];
            write++;
        }
    }

    return write;
}
