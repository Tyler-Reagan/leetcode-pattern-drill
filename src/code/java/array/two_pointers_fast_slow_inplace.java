public int fn(int[] arr) {
    int write = 0;  // arr[0..write-1] holds the elements kept so far

    for (int read = 0; read < arr.length; read++) {
        if (KEEP) {  // e.g. arr[read] != 0
            arr[write] = arr[read];
            write++;
        }
    }

    return write;  // new length
}
