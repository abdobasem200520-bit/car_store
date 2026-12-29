import { read, write } from "./storage";

const KEY = "orders";

export function ordersFor(email) {
    return read(KEY, []).filter((order) => order.email === email);
}

export function placeOrder(email, items) {
    const all = read(KEY, []);
    const total = items.reduce((sum, item) => sum + Number(item.price), 0);
    const order = {
        id: `BC-${Date.now().toString().slice(-6)}`,
        email,
        items,
        total,
        createdAt: new Date().toISOString(),
    };
    write(KEY, [order, ...all]);
    return order;
}
