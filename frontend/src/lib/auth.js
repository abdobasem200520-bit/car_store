import { read, write, remove } from "./storage";

const USERS = "users";
const SESSION = "session";

function toHex(buffer) {
    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hash(password, salt) {
    const data = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return toHex(digest);
}

export function users() {
    return read(USERS, []);
}

export function currentUser() {
    const email = read(SESSION, null);
    if (!email) return null;
    return users().find((user) => user.email === email) || null;
}

export async function registerUser({ name, email, password }) {
    const list = users();
    const cleanEmail = email.trim().toLowerCase();
    if (list.some((user) => user.email === cleanEmail)) {
        throw new Error("An account with this email already exists.");
    }
    if (password.length < 6) {
        throw new Error("Use at least 6 characters for the password.");
    }
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)).buffer);
    const passwordHash = await hash(password, salt);
    const user = {
        name: name.trim(),
        email: cleanEmail,
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
    };
    write(USERS, [...list, user]);
    write(SESSION, cleanEmail);
    return user;
}

export async function loginUser({ email, password }) {
    const cleanEmail = email.trim().toLowerCase();
    const user = users().find((item) => item.email === cleanEmail);
    if (!user) throw new Error("No account with this email on this device.");
    const passwordHash = await hash(password, user.salt);
    if (passwordHash !== user.passwordHash) throw new Error("Wrong password.");
    write(SESSION, cleanEmail);
    return user;
}

export function logoutUser() {
    remove(SESSION);
}
