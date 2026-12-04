import java.util.ArrayDeque;
import java.util.Deque;


class RollingQueue {
    private final int window;
    private final Deque<Integer> que;

    public RollingQueue(int window) {
        this.window = window;
        this.que = new ArrayDeque<>();
    }

    public int push(int timestamp) {
        que.offerLast(timestamp);

        // TODO: adjust eviction rule (time span vs fixed capacity)
        while (!que.isEmpty() && que.peekFirst() < timestamp - window) {
            que.pollFirst();
        }

        return que.size();
    }
}
