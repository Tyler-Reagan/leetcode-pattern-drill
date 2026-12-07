from functools import cache


def fn(arr):
    @cache
    def best(i):  # best(i) = answer for arr[:i], the first i elements
        if i == 0:
            return EMPTY  # answer for no elements
        return RECURRENCE  # from best(i - 1), best(i - 2), ... or best(j) for j < i

    return best(len(arr))
