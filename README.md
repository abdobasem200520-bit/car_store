# Basuniny Car

A car showcase built with React, Vite and Tailwind CSS (daisyUI). The project
started as a React front end talking to a Strapi backend; that backend is still
in [`back/`](./back) and is kept as part of the project, but **the live demo runs
on static data and does not call it**.

**Live demo:** https://abdobasem200520-bit.github.io/car_store/

## Features

- 30 cars, each with make and model, year, price, category, description, three
  specs and a photo.
- Search across make, model, year, category and description.
- Category filter (Sedan, SUV, Sports, Coupe, Hatchback, Pickup, Electric).
- Pagination, 9 cars per page.
- Home page with a hero, stock stats, brand shortcuts, a top-of-the-range row
  and a "why buy from us" section.
- Accounts: register, log in, log out. Passwords are salted and hashed with
  SHA-256 in the browser and nothing leaves the device.
- Cart and checkout: Buy Now adds a car to the cart, Place order creates a demo
  order and shows it on the profile page.
- Profile page (`/profile`) with the signed-in account, its orders and spend.

### About accounts and orders

There is no backend in the live demo, so accounts, sessions, the cart and orders
are stored in the browser's `localStorage` on the device you use. They are real
for that browser: the profile shows the account you registered, not a placeholder.
Nothing is sent anywhere and no payment is taken. Data stays on that device and
is lost if you clear site data.

## How it works

- `frontend/` - the React app. Cars are read from
  [`frontend/src/data/cars.json`](./frontend/src/data/cars.json) and their photos
  live in [`frontend/public/cars/`](./frontend/public/cars), so the site is fully
  static and deploys to GitHub Pages with no server, no database and no API.
- `back/` - the original Strapi 5 API (SQLite). Kept for reference. It is not
  used by the live demo and does not need to be running to view the site.
- `.github/workflows/deploy-pages.yml` - builds `frontend/` and publishes it to
  GitHub Pages on every push to `main`, with the `/car_store/` base path and a
  `404.html` fallback so deep links such as `/product` resolve.

## Running locally

```bash
cd frontend
npm install
npm run dev
```

Build for a sub-path (as Pages does):

```bash
npm run build -- --base=/car_store/
```

## Data

To add a car, add an entry to `frontend/src/data/cars.json` and drop its photo in
`frontend/public/cars/`. Prices are in USD.

## Photos

The car photos come from [Pexels](https://www.pexels.com/license/) and are used
under the Pexels licence, which allows free commercial use without attribution.
They are downloaded into the repo so the site never depends on someone else's CDN.

| Car | Pexels photo |
| --- | --- |
| BMW 3 Series 330i | https://www.pexels.com/photo/16551635/ |
| Mercedes-Benz C-Class C200 Coupe | https://www.pexels.com/photo/10224502/ |
| Toyota Corolla | https://www.pexels.com/photo/37620310/ |
| Hyundai Tucson | https://www.pexels.com/photo/12007134/ |
| Jeep Grand Cherokee | https://www.pexels.com/photo/15358882/ |
| Porsche 911 GT3 | https://www.pexels.com/photo/13083216/ |
| Ford Mustang GT | https://www.pexels.com/photo/13897171/ |
| Volkswagen Golf GTI | https://www.pexels.com/photo/31723210/ |
| Honda Civic | https://www.pexels.com/photo/6794815/ |
| Nissan Altima | https://www.pexels.com/photo/10240823/ |
| Kia Sportage | https://www.pexels.com/photo/29383295/ |
| Toyota RAV4 | https://www.pexels.com/photo/9615358/ |
| Mazda CX-50 | https://www.pexels.com/photo/26224701/ |
| Ford F-150 | https://www.pexels.com/photo/25851807/ |
| Chevrolet Silverado | https://www.pexels.com/photo/14284206/ |
| Tesla Model 3 | https://www.pexels.com/photo/9300916/ |
| Polestar 2 | https://www.pexels.com/photo/37048022/ |
| Audi A4 | https://www.pexels.com/photo/18928872/ |
| BMW X5 | https://www.pexels.com/photo/12532746/ |
| Mercedes-Benz GLC | https://www.pexels.com/photo/15296731/ |
| Volkswagen Passat | https://www.pexels.com/photo/16062101/ |
| Subaru WRX STI | https://www.pexels.com/photo/16937948/ |
| Mini Cooper S | https://www.pexels.com/photo/28054238/ |
| Audi TT | https://www.pexels.com/photo/10807446/ |
| Chevrolet Camaro SS | https://www.pexels.com/photo/1213294/ |
| Dodge Challenger R/T | https://www.pexels.com/photo/10854764/ |
| Toyota Hilux | https://www.pexels.com/photo/18240251/ |
| Hyundai Elantra | https://www.pexels.com/photo/12206292/ |
| Kia Seltos | https://www.pexels.com/photo/37950729/ |
| BMW M4 | https://www.pexels.com/photo/16555016/ |
