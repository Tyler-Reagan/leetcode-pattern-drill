# Archive: parked languages

JavaScript, Java and C++ templates (and their icons) live here, out of `src/`, so the build, the type checker and
agents searching `src/` never touch them. **Do not edit, grep or read these files** unless the task is to restore
a language. The app is Python-only for now.

## Restore a language

1. `git mv archive/languages/<lang> src/code/<lang>` (and the icon from `archive/languages/icons/` to `src/icons/`).
2. Widen `Language` in `src/finder/types.ts` and `LANGUAGES` in `LanguageProvider.tsx`.
3. Re-add the imports and `code(...)` arguments in `src/finder/templateCode.ts`, the highlight.js registration in
   `src/components/Code/highlight.ts`, and the entries in `Tabs.tsx` and `Topbar.tsx`.
4. Re-check `src/finder/cloze.ts`: its keys were chosen against four languages, so a restored language may show fewer blanks.

The pre-archive state is the commit before the one that added this file.
