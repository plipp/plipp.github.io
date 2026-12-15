# Github Page

My portfolio sources

## Dependency updates

Use [npm-check-updates (`ncu`)](https://github.com/raineorshine/npm-check-updates) to check for newer dependencies:

```sh
npx ncu
```

To update the version ranges in `package.json` and install the updates:

```sh
npx ncu -u
npm install
npm run typecheck
npm run build
```