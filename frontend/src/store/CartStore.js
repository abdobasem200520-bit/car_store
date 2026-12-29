import { create } from "zustand";
import { read, write } from "../lib/storage";

const KEY = "cart";
const saved = read(KEY, []);

export const useCartstore = create((set, get) => ({
    items: saved,

    add: (car) => {
        const items = get().items;
        if (items.some((item) => item.id === car.id)) return;
        const next = [...items, { id: car.id, make: car.make, model: car.model, year: car.year, price: car.price, image: car.image }];
        write(KEY, next);
        set(() => ({ items: next }));
    },
    remove: (id) => {
        const next = get().items.filter((item) => item.id !== id);
        write(KEY, next);
        set(() => ({ items: next }));
    },
    clear: () => {
        write(KEY, []);
        set(() => ({ items: [] }));
    },
    count: () => get().items.length,
    total: () => get().items.reduce((sum, item) => sum + Number(item.price), 0),
}));
