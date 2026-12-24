# Releasing

Pushing a `v*` tag runs [`release.yml`](./workflows/release.yml). It runs CI, then stages `shadcn-docs-nuxt` and `create-shadcn-docs-nuxt` on npm through [trusted publishing](https://docs.npmjs.com/trusted-publishers), so no npm token is stored in GitHub. Nothing is public until a maintainer [approves the staged version](https://docs.npmjs.com/staged-publishing) with 2FA.

## Publish a version

1. Set the same version in both packages, commit and push. The CLI installs the layer at its own version, so they always go out together.

   ```bash
   pnpm -F ./layer -F ./cli exec npm version 2.0.0-beta.1 --no-git-tag-version
   ```

2. Tag that commit and push the tag.

   ```bash
   git tag -m v2.0.0-beta.1 v2.0.0-beta.1
   git push origin v2.0.0-beta.1
   ```

3. When the workflow has finished, approve both on npmjs.com under **Staged Packages**, or with npm `11.15` or newer. Approve the layer first, because the CLI needs it.

   ```bash
   npm stage list shadcn-docs-nuxt
   npm stage list create-shadcn-docs-nuxt
   npm stage download <stage-id>   # optional: inspect the tarball
   npm stage approve <stage-id>
   ```

Versions with a suffix, such as `2.0.0-beta.1`, get the `next` dist-tag. All others get `latest`. The dist-tag can't be changed after staging: reject the version and stage it again.

If only one package fails to stage, use **Re-run failed jobs** so the other isn't staged twice.

## One-time setup

Each package needs a trusted publisher on npm. A new one expires if nothing is published with it within 2 days, so do this just before a release. You need npm `11.15` or newer and 2FA on your npm account.

1. `create-shadcn-docs-nuxt` has to exist on npm before it can have a trusted publisher, so stage its first version from your computer. That creates a `0.0.0-stage` placeholder.

   ```bash
   npm login
   npm stage publish ./cli --tag next --access public
   ```

   Approve this version instead of rejecting it. Rejecting the only version removes the package from npm again, and npm may block the name for 24 hours. The workflow can't stage the same version a second time, so its `stage (cli)` job fails for this one release.

2. Let the workflow stage both packages, but not publish them directly.

   ```bash
   npm trust github shadcn-docs-nuxt --file release.yml --repo ZTL-UwU/shadcn-docs-nuxt --allow-stage-publish
   npm trust github create-shadcn-docs-nuxt --file release.yml --repo ZTL-UwU/shadcn-docs-nuxt --allow-stage-publish
   ```

3. After the first release works, open each package's **Settings → Publishing access** on npmjs.com and choose **Require two-factor authentication and disallow tokens**. Then revoke any old publish tokens.
