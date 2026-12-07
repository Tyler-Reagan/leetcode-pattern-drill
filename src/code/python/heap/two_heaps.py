from heapq import heappop, heappush


class MedianFinder:
    def __init__(self):
        self.low = []  # lower half, as a max-heap (values negated)
        self.high = []  # upper half, as a min-heap

    def add_num(self, num):
        heappush(self.low, -num)
        heappush(self.high, -heappop(self.low))  # move low's largest up so every low <= every high

        if len(self.high) > len(self.low):  # keep low the same size or one larger
            heappush(self.low, -heappop(self.high))

    def find_median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2
