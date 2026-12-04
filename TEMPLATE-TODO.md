# Pattern Finder: leaves without templates

0 of 52 leaves in `src/finder/tree.ts` have `templateIds: []`. All 52 leaves have solution templates in Python, JavaScript, Java, and C++.

## Notes

- Shared leaves reuse a template: a leaf can list an existing id (e.g. two sliding-window leaves both point at `sliding-window`), so a new leaf may need no new code if one already covers it.
- Go is deferred. A Go template set would need all existing templates ported.
