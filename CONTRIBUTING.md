# Contributing to Home Reactor

A useful first contribution can be a small fix, a reproducible dashboard import case, a keyboard improvement or a page you use often.

Start a branch from `main` in your fork and open a pull request back to `main`. For a larger change, describe the use case in an issue first. For security issues, use [private reporting](SECURITY.md).

## Try a change locally

1. Use Git, Node.js 24 or 26 and npm. Install with `npm ci`, run `npm run dev` and open the local preview. It uses fictional data. No Home Assistant login is needed.
2. To try a page override, add `import '../examples/garden'` to `renderer/pages.ts`. Choose **Lights** to see the Garden page. The sample uses the same route, component types and entity controls as the built-in pages.
3. Change the sample or make a new file following its structure. Use the existing signed-in session via `PageProps`. Keep a visible way to open the original page. Register only routes the user can already access.
4. Check empty, disconnected and permission-limited states. Test the keyboard, both themes, a narrow phone, a desktop, and at least one non-admin account in the simulated host. Opening a page should never operate a device.
5. Undo the sample import unless your change needs it. Run `npm run build` then `npm test`. Use `npx playwright install chromium` if Chrome isn't available. Commit the resulting `custom_components/home_reactor/www/` and `src/vanilla-cards.js` changes with the source. Don't edit the generated files by hand.

## Pick the checks that fit

| Change | Local check |
| --- | --- |
| Docs or links | Stage new files, then run `python tests/repository.py` with Python 3.10+ from the root. Links are checked against Git paths, including case. |
| TypeScript, routes or visibility | `npm run check` checks package boundaries, types and classifier cases. |
| Renderer or card behavior | After building, `node tests/run.mjs --quick` skips the full layout sweep. Add a focused example in `tests/common.mjs` or `tests/corpus.mjs` as appropriate. |
| Packages, dependencies or skill | `python tests/repository.py --notices` after `npm ci`, then `npx playwright install chromium` and `npm run test:skill` for Garden, offline vanilla and installed Lite/Full apps. |
| Integration or hosted cards | See the [three startup modes](docs/renderer.md#verify-a-release) and [isolated Core test](docs/cards.md#repeat-locally). Use a temporary environment, never a real home. |

PRs and pushes to `main` run the [checks](.github/workflows/check.yml) without contributor secrets. CI rebuilds on Node 24 and 26, compares committed assets, runs all three browser engines, validates the integration with hassfest, and tests the packaged files and isolated Core. You can leave the full matrix to CI. Note what you ran locally and what still needs checking.

When updating dependencies, keep `package-lock.json` in sync. Review bundled licenses and versions in `THIRD_PARTY_NOTICES.txt`. Change the Core/frontend test pins together in [tests/requirements.txt](tests/requirements.txt); record the versions actually tested. For community resources, check upstream licenses and hashes before editing `tests/ha_cards.py`. Never commit downloaded bundles.

## Preserve dashboard behavior

Keep the original dashboard data read-only. Only convert a card if all its actions, conditions and confirmation behavior can be preserved. Use Home Assistant's helpers for custom cards. If the new view cannot preserve behavior, keep the original available. A client-side visibility check is no substitute for server permissions.

## Share a useful change

Include a brief description, the affected route, how to try it and which checks passed. For a visual change, include a screenshot of the **fictional** preview. Keep changes focused and avoid bundling unrelated dependencies.

For a bug report, include Home Assistant and browser versions, a minimal fictional example, the steps, what you expected and what happened. Say whether **Open original** resolves it. Remove tokens, user IDs, private URLs, household names, addresses, device identifiers, personal logs and photos.

Maintainers: see [release and repository settings](docs/maintainers.md).
