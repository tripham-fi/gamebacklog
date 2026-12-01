# Game Backlog

A mobile app for tracking games you want to buy, own, are playing or have completed. You can search games, browse the best current deals, compare prices across stores, set a target price, and keep your own backlog on the device.

Final project for Mobile Programming, Haaga-Helia University of Applied Sciences.
Author: Tri Pham Quang Cao

## Technologies

| Area | Technology |
|---|---|
| Framework | React Native with Expo|
| Language | TypeScript |
| Navigation | React Navigation |
| Local database | SQLite|
| Object-Relational Mapping | Drizzle ORM |
| Game data and prices | [CheapShark REST API](https://apidocs.cheapshark.com/) |
| Currency conversion | [Frankfurter API](https://frankfurter.dev) |
| Shared state | React Context (theme and currency) |
| Feedback messages | `react-native-toast-message` |
| Icons | `@expo/vector-icons` |

## Features

- **Browse top deals** from CheapShark, with filters for price range, sorting and on-sale only
- **Search games** by game title
- **Game detail screen** with cover, cheapest price, lowest price ever and the price in each store
- **Backlog** saved in SQLite, filtered by status: Not Own, Own, Playing, Completed
- **Status and target price** per game, set on the detail screen
- **Settings screen** with currency selection and a dark mode switch
- **Currency conversion** of all prices from USD, using Frankfurter rates saved locally
- **Offline support**: the backlog, theme and last used currency rate are stored on the device

### Not implemented

These were planned but are not finished:

- Local notification when a Not Own game reaches its target price
- Export and import of the backlog as JSON
- Deep link to the Steam store page

## How it works

- **Prices are stored in USD** and converted to the chosen currency using Frankfurter rate to convert price. Converted prices are approximate.
- **Theme and currency** are React Context providers. Styles are created from the current theme, so the whole app changes when the theme is switched. Both settings are saved in a `settings` table.
- **Database tables:**
  - `games`: the backlog (game id, title, thumbnail, status, target price, price when added, last price, normal price, dates)
  - `settings`: key-value pairs for theme, currency and exchange rate
- **API calls** are in the `api` folder. Responses from the deals and game lookup endpoints have different shapes, so they are mapped to a shared card type before display.

## Getting started

Requirements: Node.js, and the Expo Go app on a phone or an Android/iOS emulator.

```bash
npm install
npx expo start
```

Then open the app in Expo Go or an emulator.

### Database migrations

The SQL migrations are generated from `db/schema.ts` and applied when the app starts. After changing the schema, generate a new migration:

```bash
npx drizzle-kit generate
```

`drizzle-orm` and `drizzle-kit` must be on matching major versions (0.x with 0.x), or the migrations will not load.

## Project structure

```
api/          CheapShark and Frankfurter requests
components/   Reusable UI (cards, lists, buttons, inputs), game, backlog and  detail screen parts
constants/    Types, theme colors, currencies, request options
db/           Drizzle schema, database client and queries
hooks/        Custom hooks
screens/      App screens
store/        Theme and currency context providers
```

## Use of AI

Claude (Anthropic) was used for finding suitable APIs, planning the feature scope, creating a mockup and debugging problems such as the Drizzle version mismatch. The code was written, tested and adjusted by Tri Pham.
