# Pattern Finder: leaves without templates

0 of 60 leaves in `src/finder/tree.ts` have `templateIds: []`. All 60 leaves have solution templates in Python (other languages are parked in `archive/`).

## Notes

- Shared leaves reuse a template: a leaf can list an existing id (e.g. two sliding-window leaves both point at `sliding-window`), so a new leaf may need no new code if one already covers it.
- Go is deferred. A Go template set would need all existing templates ported.
