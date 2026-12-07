public String fn(String s) {
    StringBuilder parts = new StringBuilder();

    for (char c : s.toCharArray()) {
        parts.append(c);  // TODO: append whatever piece belongs in the output
    }

    return parts.toString();  // one O(n) build; += on a String in a loop can be O(n^2)
}
