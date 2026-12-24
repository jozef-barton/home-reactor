# Contributing to Home Reactor

A useful first contribution can be a small fix, a reproducible dashboard import case, a keyboard improvement or a page you use often.

## Try a change locally

1. Install dependencies with `npm ci`. Run `npm run dev` and open the local preview. It uses fictional data.
2. Add `import '../examples/garden'` to `renderer/pages.ts`. Choose **Lights** to see the Garden page. The sample uses the same route, component types and entity controls as the built-in pages.
3. Change the sample or make a new file following its structure. Use the existing signed-in session via `PageProps`. Keep a visible way to open the original page. Register only routes the user can already access.
4. Check empty, disconnected and permission-limited states. Test the keyboard, both themes, a narrow phone, a desktop, and at least one non-admin account in the simulated host. Opening a page should never operate a device.
5. Run `npm run build` then `npm test`. By default tests use Chrome or Chromium. Set `CHROME` to its executable if necessary. For a fast iteration use `node tests/run.mjs --quick` after building. For all engines and isolated Core installs see [release checks](docs/renderer.md#verify-a-release). Undo the sample import unless your change needs it.

## Preserve dashboard behavior

Keep the original dashboard data read-only. Only convert a card if all its actions, conditions and confirmation behavior can be preserved. Use Home Assistant's helpers for custom cards. If the new view cannot preserve behavior, keep the original available. A client-side visibility check is no substitute for server permissions.

## Share a useful change

Include a brief description, the affected route, how to try it and which checks passed. For a visual change, include a screenshot of the **fictional** preview. Keep changes focused and avoid bundling unrelated dependencies.

For a bug report, include Home Assistant and browser versions, a minimal fictional example, the steps, what you expected and what happened. Say whether **Open original** resolves it. Remove tokens, user IDs, URLs, household names, addresses, device identifiers, personal logs and photos. Report security concerns privately to the maintainer before publishing details.
