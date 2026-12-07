from heapq import heappop, heappush


def fn(arr, k):
    heap = []  # min-heap of the k best so far; heap[0] is the weakest of them

    for num in arr:
        heappush(heap, (PRIORITY, num))  # e.g. num, a frequency, or -distance
        if len(heap) > k:
            heappop(heap)  # drop the weakest so k remain

    return [num for _, num in heap]
