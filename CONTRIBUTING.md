# Contributing

Thanks for helping improve React Native Material Elements!

## Repository layout

| Path                                          | What it is                                                         |
| --------------------------------------------- | ------------------------------------------------------------------ |
| `src/packages/react-native-material-elements` | The published library (`src`, unit tests in `__test__`, docs site) |
| `gallery/`                                    | The demo app screens, one per component                            |
| `e2e/`                                        | Detox end-to-end specs                                             |
| `android/`, `ios/`                            | Native shells of the demo app                                      |

## Setup

```bash
yarn install
cd ios && bundle install && bundle exec pod install && cd ..
yarn start           # Metro
yarn ios             # or: yarn android
```

## Before you open a pull request

```bash
yarn lint
yarn typecheck
yarn test            # coverage thresholds are enforced
yarn build:lib       # the package must still build
yarn check:docs      # every exported component needs docs (with a props table) + a gallery example
yarn check:consumer  # after build:lib: type-checks the packed library like a consumer would
yarn check:package   # after build:lib: publint and arethetypeswrong on the package
```

`yarn lint` fails on any warning (`--max-warnings 0`); keep functions under the ESLint `complexity` limit of 8 by extracting helpers and hooks.

Git hooks (husky) run `lint-staged` on commit and `tsc` on push.

## Adding or changing a component

1. Put the component in `src/packages/react-native-material-elements/src/components/<Name>` and follow [API conventions](./src/packages/react-native-material-elements/docs/docs/pages/api-conventions.md).
2. Support `design="material"` and `design="ios"`, light and dark themes, and RTL (use start/end, not left/right).
3. Add accessibility props (`accessibilityRole`, `accessibilityState`, `accessibilityLabel`) to interactive elements.
4. Add unit tests in `__test__/<Name>.test.tsx` (and add interactive components to `__test__/Accessibility.test.tsx`), a docs page with a props table in `docs/docs/pages/components`, and a gallery screen.
5. Add a changeset with `yarn changeset` (patch: fix, minor: feature, major: breaking change). Pull requests that change the package without a changeset fail the "Changeset status" check; add the `no-changeset` label when that is intentional.

## Commit and PR style

- Keep PRs focused; fill in the pull request template.
- Use clear commit messages (`feat:`, `fix:`, `docs:`, `chore:`).

## Releasing

Releases are automated with [changesets](https://github.com/changesets/changesets). Merging a PR with a changeset to
`master` opens a "version packages" PR; merging that publishes to npm.

By contributing you agree your contributions are licensed under the MIT license.
