# Pet Rescue Mobile

A mobile client with screens for pet details, pet registration and rescue forms.

## Start here

[Open `src/screens`](src/screens)

Compare [the API client](src/api.js) with the [Java backend](https://github.com/gumelarakhirul/pet-rescue-api). Check the server address before testing on a device.

## Test the API client offline

Use Node.js 22 to run `node --experimental-default-type=module --test tests/api.test.mjs` from the project root. The tests replace fetch for each case and restore it afterwards. No Expo session or running backend is required.

The client expects a JSON response for successful requests except 204, which resolves to `null`. Errors use the server message, the first field validation error or the HTTP status for non-JSON responses.

## Local setup

Check [package.json](package.json) for runtime requirements and available scripts. With Node.js and npm installed, run the following from the repository root.

```sh
npm ci
npm run
```

Choose the development script listed for your environment.
