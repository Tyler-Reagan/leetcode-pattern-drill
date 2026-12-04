from collections import deque


class RollingQueue:
    def __init__(self, window):
        self.window = window
        self.que = deque()

    def push(self, timestamp):
        self.que.append(timestamp)

        # TODO: adjust eviction rule (time span vs fixed capacity)
        while self.que and self.que[0] < timestamp - self.window:
            self.que.popleft()

        return len(self.que)
