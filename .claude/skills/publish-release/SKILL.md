---
name: publish-release
description: Publishes an existing PDF Case Review release tag to VS Marketplace and Open VSX, or checks a release in progress. Use when the maintainer asks to publish, approve a release deployment, monitor a release run, or verify store listings.
---

# Publish a tagged release

Use the repository's `.github/workflows/release.yml`. A status or verification request is read-only.
When the maintainer delegates publishing and deployment approval for a specific tag, carry the release
through both stores. Honor requests to stop at approval. The commands below use PowerShell and `gh`.

## Identify the release

Set `$repo = 'realslimslaney/pdf-case-review'` and set `$tag` to the requested `vX.Y.Z`. If given a run
URL, check its repository, workflow and tag. Use the tag's commit and manifest to verify the target:

```powershell
gh release view $tag --repo $repo --json tagName,isDraft,url,assets
$sha = gh api "repos/$repo/commits/$tag" --jq .sha
gh api "repos/$repo/contents/package.json?ref=$sha" -H 'Accept: application/vnd.github.raw+json'
gh run list --repo $repo --workflow release.yml --commit $sha --json databaseId,headBranch,headSha,status,conclusion,url
```

Require a published GitHub release and a manifest version matching the tag without its leading `v`.
If the release-please PR is still open, report its link. Merging it is a separate maintainer action.
Use the manifest's `publisher` and `name` for the store lookups below.

## Start or resume the workflow

Match the run on both `headBranch == $tag` and `headSha == $sha`. Follow an existing active run.
Otherwise check the listings first. If both already contain the requested version and channel,
report success. If publication was requested, a listing is missing and no run exists, dispatch
once against the **tag**:

```powershell
gh workflow run release.yml --repo $repo --ref $tag -f prerelease=false
```

Odd minor versions automatically use the pre-release channel. Set `prerelease=true` only for an
explicit pre-release override on an even minor. Record the run ID returned by GitHub or repeat the
run lookup until it appears. If dispatch times out, check for the run before retrying.

## Approve the release environment

Set `$runId` to the matching run's numeric ID. Poll both the jobs and pending deployments:

```powershell
gh run view $runId --repo $repo --json workflowName,headBranch,headSha,status,conclusion,jobs,url
$pending = "repos/$repo/actions/runs/$runId/pending_deployments"
gh api $pending --jq '.[] | {name: .environment.name, id: .environment.id, current_user_can_approve}'
```

Before approval, confirm `Release`, the expected tag and SHA, a successful `build`, and the
`pdf-case-review.vsix` asset on the GitHub release. Use the numeric ID of the pending `release`
environment as `$environmentId`. If the maintainer delegated approval and `current_user_can_approve`
is true, submit it for this run:

```powershell
gh api --method POST $pending -F "environment_ids[]=$environmentId" -f state=approved -f "comment=Publish $tag to VS Marketplace and Open VSX."
```

Otherwise, give the eligible reviewer the run URL and the **Review deployments** action. If approval
already landed, follow the jobs. Once publishing starts, use `gh run watch $runId --repo $repo --exit-status`.

## Verify both public listings

- **VS Marketplace.** Use the repo's locked `pnpm exec vsce show <publisher>.<name> --json`. Find the
  exact version in `versions[]` and check its `Microsoft.VisualStudio.Code.PreRelease` property
  (true for pre-release, absent or false for stable).
- **Open VSX.** Read `https://open-vsx.org/api/<publisher>/<name>/<version>` and check the returned
  `version` and `preRelease` against the expected version and channel.

Allow for store indexing. If a publish job failed, inspect its logs and check both listings before
retrying. For a transient failure with a missing version, rerun only the failed jobs with
`gh run rerun $runId --repo $repo --failed` and monitor the approval gate again. For a persistent
Marketplace timeout, follow `docs/how-to/manual-marketplace-upload.md` using the original release VSIX.
Report the tag, channel, run URL and each listing's verification result. If a listing is still
pending, say which one.
