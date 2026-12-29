// Small localStorage helpers. The demo has no backend, so accounts, sessions,
// the cart and orders live in the browser on this device.
const PREFIX = "basuniny:";

export function read(key, fallback) {
    try {
        const raw = window.localStorage.getItem(PREFIX + key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function write(key, value) {
    try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
        // storage can be full or blocked; the demo keeps working for this session
    }
}

export function remove(key) {
    try {
        window.localStorage.removeItem(PREFIX + key);
    } catch {
        // ignore
    }
}
