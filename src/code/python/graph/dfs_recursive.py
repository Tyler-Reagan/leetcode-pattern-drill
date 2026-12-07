def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()

    def dfs(node):  # returns the size of node's component
        size = 1  # TODO: or whatever each component reports
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                size += dfs(neighbor)
        return size

    components = []
    for start in range(len(graph)):  # each unseen node starts a new component
        if start not in seen:
            seen.add(start)
            components.append(dfs(start))

    return components  # len() = number of components, max() = largest
