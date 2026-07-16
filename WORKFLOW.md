# WORKFLOW.md

## Method
Built one settings form twice, in separate branches, from fresh Cursor sessions. Round 1 (`round1-vague-prompt`): a single sentence — "Build a settings form with validation" — output accepted as-is. Round 2 (`round2-precise-prompt`): a prompt specifying exact fields, `react-hook-form`/`zod`, accessibility requirements, three edge cases, and a required write-tests-and-run-them verification step.

## Correctness
Both branches shared a pre-existing scaffold bug: `eslint.config.js` referenced `eslint-plugin-jsx-a11y`, never added to `package.json`, so `npm run lint` failed identically on both with `ERR_MODULE_NOT_FOUND`. This predates both rounds — it came from the Week 1 scaffold commit — so it isn't a prompting difference, just shared debt I fixed afterward (installed the dependency, added `.npmrc` with `legacy-peer-deps=true` since the plugin's peer range doesn't cover ESLint 10 yet).

Round 2's own output had a real, round-specific bug: `SettingsForm` was fully built and unit-tested, but never rendered in `App.tsx` — `npm run dev` showed the default Vite starter page, not the form. All 5 tests passed regardless, since they exercised the component in isolation. I only caught this by manually running the dev server and looking at the browser, not by trusting green tests.

Round 1 shipped an unrequested Reset button with its own bug: on successful save it calls `reset(data)`, which re-baselines `isDirty` to `false`; since Reset is gated on `isDirty`, it disables itself exactly when there's the most data to clear.

## Accessibility
Both branches used `<label htmlFor>`, `aria-describedby`, and `role="alert"` correctly — round 1 was more polished here than a vague prompt should produce, likely because `react-hook-form`/`zod` were already installed on `master` before branching. Lighthouse accessibility: 100/100 on both. Round 2's compliance is test-verified with a dedicated assertion; round 1's is not.

## Edge cases
Both blocked empty submit and invalid email, and both caught whitespace-only names, but neither handles names/emails with valid content plus leading/trailing whitespace (e.g. `"  Jane  "`) — a gap in my prompt, not just the AI's output.

## Review effort
Round 1: ~1 min prompt, ~1–2 min review, committed with lint silently broken and unnoticed. Round 2: ~90 sec prompt, ~10–15 min review (finding the `App.tsx` gap), 5/5 tests in ~4s, clean build. Round 2 felt slower prompt-to-commit, but its verification step caught a functional bug round 1's process had no mechanism to catch at all.

## Takeaway
Precision didn't produce fewer AI mistakes — round 2 still shipped a broken wiring bug. What it produced was a process capable of catching mistakes: tests, typecheck, and a required manual pass. Round 1's speed was partly an illusion of unexercised verification.
