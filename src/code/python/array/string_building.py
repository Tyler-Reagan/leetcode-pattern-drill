def fn(s: str):
    parts = []

    for char in s:
        parts.append(char)  # TODO: append whatever piece belongs in the output

    return ''.join(parts)  # one O(n) join; += in a loop can be O(n^2)
