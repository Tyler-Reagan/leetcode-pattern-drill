def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()
    components = []

    for start in range(len(graph)):  # each unseen node starts a new component
        if start in seen:
            continue

        seen.add(start)
        stack = [start]
        size = 0  # TODO: or whatever each component reports

        while stack:
            node = stack.pop()
            size += 1
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    stack.append(neighbor)

        components.append(size)

    return components  # len() = number of components, max() = largest
