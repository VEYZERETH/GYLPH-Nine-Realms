# GYLPH — Build, Test and Release Workflow

## 1. Stage discipline

Every implementation package must:
1. address one defined roadmap item;
2. avoid bundling unrelated features;
3. identify the exact repository paths changed;
4. contain complete files, not fragile patch instructions;
5. include checks suitable for the change;
6. include a published preview/build check;
7. include phone testing when the player experience changes;
8. record pass, fail, blocked and not-tested items separately.

Do not begin a dependent stage while a blocking acceptance check remains open.

## 2. Branch and commit discipline

- `main` is the known stable branch.
- Keep changes small enough to review and roll back.
- Use descriptive commit messages that identify the stage and subsystem.
- Do not force-push or replace repository history as a routine workflow.
- Keep the old repository untouched.

A separate development branch can be introduced when the first runtime is ready and the exact workflow is agreed.

## 3. Required verification levels

| Level | What it proves | What it does not prove |
|---|---|---|
| File/structure check | Required files and paths exist. | That code runs. |
| Syntax/type check | Source parses and declared types are valid. | That game behaviour is correct. |
| Unit/logic check | Specific rules behave as expected in isolation. | That rendering, input or animation works on a device. |
| Asset check | Model, clips, textures and references load as expected. | That the full game is playable. |
| Browser integration check | The built app starts and systems interact in a browser. | That every phone/device performs acceptably. |
| Phone visual/gameplay check | User-visible controls, camera, animation and interaction work on the target phone. | That multiplayer/server scale is proven. |
| Release/rollback check | The deployed build is identifiable and can be restored. | That untested features work. |

## 4. Mobile-first review

For any player-facing change:
- test portrait and landscape where relevant;
- test thumb reach, button visibility and safe-area spacing;
- confirm hidden controls cannot receive input;
- check text size and visual clarity;
- check load time, memory and frame pacing on the actual target device;
- state clearly when a real-device test has not been performed.

## 5. Delivery format

The user primarily uploads from an Android phone. Therefore:
- provide a ZIP containing the complete replacement files at the exact paths, plus a short upload guide when a multi-file update is needed;
- do not provide installer-only ZIPs or patch scripts;
- do not require PowerShell, terminal commands or local Git;
- keep the repository itself as the canonical source;
- include a concise change report and test report.

Where files can be committed directly to GitHub with the connected repository tools, identify the exact files and commits that were created.

## 6. Version and rollback

- Assign an identifiable project version to each playable milestone.
- Keep a short changelog.
- Update asset/cache versioning when the chosen runtime requires it.
- Preserve a known working release before major changes.
- Document the rollback route and verify it before relying on it.

## 7. Completion report template

For every stage, report:
- **Changed:** exact files/systems.
- **Automated checks:** passed/failed/not run.
- **Browser check:** passed/failed/not run.
- **Phone check:** passed/failed/not run.
- **Known limitations:** explicit remaining problems.
- **Acceptance:** passed/blocked and why.

A stage is not complete because code was written or uploaded. It is complete only when its acceptance criteria have been demonstrated.
