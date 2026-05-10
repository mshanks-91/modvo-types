# @mshanks-91/modvo-types

Shared TypeScript types for Modvo. Consumed by `modvo-api` and `modvo-web`.

## Local development

```bash
pnpm install
pnpm build      # produces dist/
pnpm lint       # type-check only, no emit
```

## Publishing

Tag a release; the GitHub Action publishes to GitHub Packages (public).

```bash
git tag v0.1.0
git push origin v0.1.0
```

Verify after publish:

```bash
npm view @mshanks-91/modvo-types --registry=https://npm.pkg.github.com
```

## Consuming

In `modvo-api` and `modvo-web`, add an `.npmrc`:

```
@mshanks-91:registry=https://npm.pkg.github.com
```

Then:

```bash
pnpm add @mshanks-91/modvo-types
```

## See also

- `prash820/mod-listing-generator` — chitti planning home (reference only)
- `mshanks-91/modvo-api` — backend
- `mshanks-91/modvo-web` — frontend
