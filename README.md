# `stores.matches` contains `undefined` while Solid holds a navigation

```sh
npm install
npm run dev
```

1. Open `/a`, with the console open.
2. Click **B**, and within a second click **C**.

`TypeError: Cannot read properties of undefined (reading 'routeId')`, then `(reading 'status')`, from `getResetKey` in `Match.tsx`.

Clicking **invalidate** right after **C** also throws `(reading 'isFetching')`, from `loadClientRoute`.

Waiting for B to show before clicking C throws nothing.
