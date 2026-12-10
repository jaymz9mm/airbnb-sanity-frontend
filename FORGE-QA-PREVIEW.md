# Forge QA Preview Fixture

## Purpose

This is an **intentionally incomplete runtime fixture** created for QA verification purposes only. It is **not intended for merge or deployment**.

## What This Fixture Tests

This branch verifies Forge's behavior when:

1. **Skipped-build messaging**: The repository has no runnable build or test steps (no `scripts` field in `package.json`), allowing Forge to correctly identify and report that there are no automated verification steps to execute.

2. **Static file preview limitations**: With no build process, Forge can only preview static files (markdown, configuration, etc.) and cannot generate a dynamic application preview. This tests Forge's handling of branches that cannot be built or deployed.

## What Is Intentionally Missing

- **No `scripts` field**: `package.json` contains no build, dev, test, or start commands
- **No `dependencies` field**: No npm packages are installed or required
- **No runnable steps**: There are no automated verification steps for Forge to execute

## What Remains Unchanged

All application files, documentation, workflow files, lockfiles, and repository settings remain in their original state:

- `pages/`, `components/`, `styles/`, `utils.js`, `sanity.js`
- `README.md` and other documentation
- Lockfiles (if present)
- Workflow files (if present)
- Repository settings and configuration

## Expected Behavior

When Forge processes this branch, it should:

1. Recognize that there are no runnable build or test commands
2. Report that verification steps were skipped
3. Provide a static file preview of the repository (markdown, configuration files, etc.)
4. Allow the PR to be opened without attempting to build or deploy the application

## Not for Merge

This branch is a temporary QA fixture and should **not be merged** into any production or development branch. It exists solely to verify Forge's handling of incomplete runtime configurations.
