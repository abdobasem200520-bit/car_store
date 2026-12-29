// The live demo is fully static: the cars ship with the build as JSON and their
// photos live in /public/cars. The Strapi backend in /back is kept in the repo
// for reference, but nothing at runtime calls it.
import cars from "./data/cars.json";

export function getCars() {
  return cars;
}

// Photos are stored as paths relative to the site root, so they work under a
// GitHub Pages base path (/car_store/) as well as on localhost.
export function mediaUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\.?\//, "")}`;
}

export function formatPrice(price) {
  return `$${Number(price).toLocaleString("en-US")}`;
}
