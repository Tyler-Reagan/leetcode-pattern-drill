## Pattern Drill

Pattern Drill is a timed tool for recognizing which algorithm pattern a LeetCode problem calls for.

- **Pattern Finder**: a decision tree you can walk through in about 30 seconds to identify a problem's pattern and the template to reach for.
- **Drill**: the app serves a short problem prompt, you name the pattern from memory and get the answer at once, then recall the key lines of its template. **Lookup** does the same for the LeetCode problem you are on.
- **Reference**: every pattern, organised to match the Pattern Finder: the cues that point to it, its time and space cost, and code templates in Python.

## Building the Project

The project uses [pnpm](https://pnpm.io) (pinned in `package.json`).

```bash
$ pnpm install
$ pnpm dev     # local development server
$ pnpm build   # production build (output in docs/)
```

Based on [jwl-7/leetcode-cheatsheet](https://github.com/jwl-7/leetcode-cheatsheet) (MIT).
