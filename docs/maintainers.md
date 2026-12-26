# Maintainer notes

## Prepare a release

1. Update the integration manifest, `package.json`, lockfile and README Lite filename together. Review dependency notices, build, commit the generated files and merge through a green PR. Follow the [installation and upgrade checks](renderer.md#verify-a-release).
2. In **Actions → Prepare release**, select `main`, enter the exact version prefixed with `v` (for example `v0.4.1`) and leave **Create a draft** off. The workflow checks the version, runs the full test matrix and uploads an `integration` artifact for 14 days. It creates no tag or release.
3. Extract the artifact and run `sha256sum -c SHA256SUMS` in it. The inner ZIP contains `custom_components/home_reactor/` with notices and license. Extract outside the live configuration, then follow [installation and recovery](../README.md#install-in-home-assistant). To reproduce locally on the same commit, run `python .github/scripts/package.py build-output --tag v0.4.1` with an unused output path. The script reads committed files only. Review its explicit allowlist when adding integration files.
4. To prepare a GitHub draft, create and push a matching lightweight or annotated tag at that exact `main` commit. Run the same workflow with **Create a draft** on. A missing tag or a tag pointing elsewhere stops draft creation. Only the final job can write a release. Check the generated notes, changes, upgrade steps and attachments before publishing manually. Never move a released tag.

## Repository settings

Keep workflow permissions read-only by default, require full action SHAs and review fork runs without granting secrets or write access. Review Dependabot PRs like any other change. npm and GitHub Actions get weekly version checks. The pinned Python test environment gets security updates only: Core requires exact dependency versions. Upgrade that environment as a unit using the target Core version’s constraints, then verify all three startup modes and the card suite. Check the actionlint download checksum and hassfest image digest when updating CI tooling; these pins are separate from action updates.

When branch protection is available, confirm a recent run on `main` passed the five checks in [the protection policy](../.github/main-protection.json). It requires up-to-date PRs and resolved conversations even for admins, blocks force pushes and deletion, and allows a solo maintainer to merge without self-approval. The checks are tied to the GitHub Actions app on GitHub.com. For an **unprotected** upstream `main` only, from the upstream checkout with GitHub CLI:

```sh
gh api --method PUT repos/{owner}/{repo}/branches/main/protection --input .github/main-protection.json
gh api repos/{owner}/{repo}/branches/main/protection
```

This replaces a policy. If protection already exists, review it and merge the settings manually instead. Keep check names aligned if the workflow changes.

For a public repository, enable **Private vulnerability reporting**, **Secret scanning** and **Push protection** in GitHub security settings. Verify the reporting button on the Security page. The [security workflow](../.github/workflows/security.yml) runs dependency review on public PRs and CodeQL for JavaScript/TypeScript and Python on public PRs, `main` pushes and a weekly schedule. Run it manually after enabling public access to establish the first baseline. Verify a new PR before adding those jobs to required checks.
