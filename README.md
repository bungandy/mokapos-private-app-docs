# MokaPOS Private App Docs

Documentation for creating and integrating a MokaPOS private app (create app, authorize, token, call API), built with [VitePress](https://vitepress.dev).

A **Private App** lets you connect your own website or tool to a Moka merchant account through the Moka API. These docs walk through the full flow, from registering the app to calling an endpoint.

## Contents

| Page | What it covers |
| --- | --- |
| [Overview](docs/index.md) | Flow at a glance and prerequisites |
| [1. Create the app](docs/create-app.md) | Register the app on the Developer Platform, set the Redirect URL and scopes |
| [2. Find your App ID](docs/app-id.md) | Locate the App ID on the Apps Dashboard |
| [3. Grant permission](docs/authorize.md) | Authorize the app from the merchant's Back Office and get the `code` |
| [4. Get an access token](docs/token.md) | Exchange the code at `POST /oauth/token` |
| [5. Call the API](docs/call-api.md) | Call endpoints with `Authorization: Bearer` |
| [Troubleshooting](docs/troubleshooting.md) | Common problems and fixes |

## Requirements

- [Node.js](https://nodejs.org) 18 or newer
- [pnpm](https://pnpm.io) (a `pnpm-lock.yaml` is included; `npm` also works via `package-lock.json`)

## Getting started

```sh
git clone git@github.com:bungandy/mokapos-private-app-docs.git
cd mokapos-private-app-docs
pnpm install
pnpm dev
```

The dev server prints a local URL (usually `http://localhost:5173`) and reloads on save.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the VitePress dev server for `docs/` |
| `pnpm build` | Build the static site to `docs/.vitepress/dist` |

To preview the production build locally, run `npx vitepress preview docs`.

## Project structure

```
.
├── docs/
│   ├── .vitepress/config.mjs   # site title, nav, sidebar, search
│   ├── public/img/             # screenshots used in the guide
│   ├── index.md                # overview
│   ├── create-app.md
│   ├── app-id.md
│   ├── authorize.md
│   ├── token.md
│   ├── call-api.md
│   └── troubleshooting.md
├── package.json
└── README.md
```

## Contributing

1. Edit or add Markdown files under `docs/`.
2. Add new pages to the sidebar in `docs/.vitepress/config.mjs`.
3. Put images in `docs/public/img/` and reference them as `/img/<name>.jpg`.
4. Run `pnpm build` to check for dead links before pushing.

## Source and notes

Based on a screen recording and the "How to Create and Use Private App" slide deck from GoTo Financial. The recording has no narration, so details come from on-screen content only.

For the endpoint reference, see the [Moka API docs](https://api.mokapos.com/docs).
