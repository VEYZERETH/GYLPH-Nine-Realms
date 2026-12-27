# GYLPH Foundation 0.1.0 — Phone Upload Guide

Repository: `https://github.com/VEYZERETH/GYLPH-Nine-Realms`

## Before uploading

1. Open the repository and confirm the branch is `main`.
2. Download this ZIP and extract it on your phone.
3. Upload the extracted **contents** to the repository root, keeping the folder structure shown below.
4. Do not upload the ZIP itself.
5. Do not delete or replace `GYLPH_Master_Character_v6.glb`, the animation preview, or the existing project design documents unless a file is specifically named below.

## Files to add or replace

```text
.github/workflows/deploy.yml
.gitignore
BUILD_SEQUENCE.md
STAGE0_DECISIONS_ADDENDUM.md
README.md
PROJECT_STATUS.md
index.html
package.json
tsconfig.json
vite.config.ts
src/main.ts
src/styles.css
src/scene/createFoundationScene.ts
```

The ZIP contains these files under its top-level folder. Upload the contents of that folder, not the folder as a nested directory.

The updated `README.md` and `PROJECT_STATUS.md` replace the existing files with those names. All other listed paths are new, except `.github/workflows/deploy.yml` if a workflow with that exact path already exists; inspect before replacing it.

## Commit

Suggested commit message:

`build(stage-0): add PlayCanvas TypeScript foundation`

## Enable GitHub Pages

After the commit, open:

**Repository → Settings → Pages → Build and deployment → Source → GitHub Actions**

Save the setting if needed. Then open the **Actions** tab and inspect **Build and deploy GYLPH foundation**.

- The `build` job must pass.
- The `deploy` job must pass.

The preview should then be available at:

`https://veyzereth.github.io/GYLPH-Nine-Realms/`

## Phone acceptance check

Open the published link on Android and confirm:

- A dark diagnostic scene appears with a rotating gold-coloured marker.
- The status says `PlayCanvas 2.25.0 initialised successfully.`
- The renderer says `WEBGL2`.
- FPS, canvas dimensions and device pixel ratio appear in the diagnostics panel.
- No red startup error panel appears.

Send a screenshot of the running page and tell me whether the marker rotates. Do not judge the final game performance from this single primitive scene.

## If the deployment fails

Open the failed workflow run in **Actions**, expand the failed step and share the error text or screenshot. Do not delete the old repository or remove the v6 character asset while troubleshooting.
