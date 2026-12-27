import java.util.PriorityQueue;


public int[] fn(int[] arr, int k) {
    // min-heap of {priority, num}: the k best so far; heap.peek() is the weakest of them
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));

    for (int num : arr) {
        heap.offer(new int[]{PRIORITY, num});  // e.g. num, a frequency, or -distance
        if (heap.size() > k) {
            heap.poll();  // drop the weakest so k remain
        }
    }

    int[] ans = new int[heap.size()];
    int i = 0;
    for (int[] entry : heap) {
        ans[i++] = entry[1];
    }

    return ans;
}
