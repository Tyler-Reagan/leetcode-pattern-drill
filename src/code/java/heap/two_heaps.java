import java.util.Collections;
import java.util.PriorityQueue;


class MedianFinder {
    private final PriorityQueue<Integer> low;   // lower half, as a max-heap
    private final PriorityQueue<Integer> high;  // upper half, as a min-heap

    public MedianFinder() {
        this.low = new PriorityQueue<>(Collections.reverseOrder());
        this.high = new PriorityQueue<>();
    }

    public void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());  // move low's largest up so every low <= every high

        if (high.size() > low.size()) {  // keep low the same size or one larger
            low.offer(high.poll());
        }
    }

    public double findMedian() {
        if (low.size() > high.size()) {
            return low.peek();
        }
        return (low.peek() + high.peek()) / 2.0;
    }
}
