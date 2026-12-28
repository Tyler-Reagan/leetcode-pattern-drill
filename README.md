## Pattern Drill

Pattern Drill is a timed tool for recognizing which algorithm pattern a LeetCode problem calls for.

- **Pattern Finder**: take a random question or choose a LeetCode problem, then walk the decision tree to its pattern. Each pick is marked right or wrong and you retry until it is right; at the end you fill in the blanks of the pattern's template.
- **Reference**: every pattern, organised to match the Pattern Finder: the cues that point to it, its time and space cost, and code templates in Python.

## Building the Project

The project uses [pnpm](https://pnpm.io) (pinned in `package.json`).

```bash
$ pnpm install
$ pnpm dev     # local development server
$ pnpm build   # production build (output in docs/)
```

Based on [jwl-7/leetcode-cheatsheet](https://github.com/jwl-7/leetcode-cheatsheet) (MIT).
