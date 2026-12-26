# Maintainer notes

## Prepare a release

1. Update the integration manifest, `package.json`, lockfile and README Lite filename together. Review dependency notices, build, commit the generated files and merge through a green PR. Follow the [installation and upgrade checks](renderer.md#verify-a-release).
2. In **Actions → Prepare release**, select `main`, enter the exact version prefixed with `v` (for example `v0.4.1`) and leave **Create a draft** off. The workflow checks the version, runs the full test matrix and uploads an `integration` artifact for 14 days. It creates no tag or release.
3. Extract the artifact and run `sha256sum -c SHA256SUMS` in it. The inner ZIP contains `custom_components/home_reactor/` with notices and license. Extract outside the live configuration, then follow [installation and recovery](../README.md#install-in-home-assistant). To reproduce locally on the same commit, run `python .github/scripts/package.py build-output --tag v0.4.1` with an unused output path. The script reads committed files only. Review its explicit allowlist when adding integration files.
4. To prepare a GitHub draft, create and push a matching lightweight or annotated tag at that exact `main` commit. Run the same workflow with **Create a draft** on. A missing tag or a tag pointing elsewhere stops draft creation. Only the final job can write a release. Check the generated notes, changes, upgrade steps and attachments before publishing manually. Never move a released tag.

## Repository settings

Keep workflow permissions read-only by default, require full action SHAs and review fork runs without granting secrets or write access. Review Dependabot PRs like any other change. npm and GitHub Actions get weekly version checks. The pinned Python test environment gets security updates only: Core requires exact dependency versions. Upgrade that environment as a unit using the target Core version’s constraints, then verify all three startup modes and the card suite. Check the actionlint download checksum and hassfest image digest when updating CI tooling; these pins are separate from action updates.

## Merge a contribution

Use a pull request for `main`, including for maintainer changes. Keep the branch up to date, resolve review conversations and wait for the eight checks in [the protection policy](../.github/main-protection.json). No second reviewer is required. The policy applies to admins and blocks force pushes and branch deletion.

- [Checks](../.github/workflows/check.yml): `repository`, `core`, `check (chromium)`, `check (firefox)` and `check (webkit)`.
- [Security](../.github/workflows/security.yml): `dependencies` checks PRs for newly introduced high or critical dependency vulnerabilities. `codeql (javascript-typescript)` and `codeql (python)` run on PRs, pushes to `main`, weekly and on manual dispatch. A successful analysis means the scan ran, not that the findings list is empty. Check **Security → Code scanning** for alerts.

Before renaming a required job, verify its replacement on a PR and update the live policy and JSON together. The required checks are tied to the GitHub Actions app on GitHub.com. Inspect the current settings from the upstream checkout:

```sh
gh api repos/{owner}/{repo}/branches/main/protection
```

Editing the JSON alone does not change GitHub settings. Compare it with the live policy before applying changes and read the settings back afterward. Keep secret scanning, push protection and private vulnerability reporting enabled. Direct sensitive reports to [the security policy](../SECURITY.md), never to a public issue.
