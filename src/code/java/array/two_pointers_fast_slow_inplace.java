public int fn(int[] arr) {
    int write = 0;

    for (int read = 0; read < arr.length; read++) {
        if (KEEP_CONDITION) {
            arr[write] = arr[read];
            write++;
        }
    }

    return write;
}
