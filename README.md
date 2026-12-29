# Basuniny Car

A car showcase built with React, Vite and Tailwind CSS (daisyUI). The project
started as a React front end talking to a Strapi backend; that backend is still
in [`back/`](./back) and is kept as part of the project, but **the live demo runs
on static data and does not call it**.

**Live demo:** https://abdobasem200520-bit.github.io/car_store/

## How it works

- `frontend/` — the React app. Cars are read from
  [`frontend/src/data/cars.json`](./frontend/src/data/cars.json) and their photos
  live in [`frontend/public/cars/`](./frontend/public/cars), so the site is fully
  static and deploys to GitHub Pages with no server, no database and no API.
- `back/` — the original Strapi 5 API (SQLite). Kept for reference. It is not
  used by the live demo and does not need to be running to view the site.
- `.github/workflows/deploy-pages.yml` — builds `frontend/` and publishes it to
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

Each car has a make and model, year, price (USD), category, a short description,
three specs and one photo. To add a car, add an entry to
`frontend/src/data/cars.json` and drop its photo in `frontend/public/cars/`.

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
