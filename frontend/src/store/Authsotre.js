import { create } from "zustand";
import { currentUser, logoutUser } from "../lib/auth";

export const useAuthstore = create((set) => ({
    user: currentUser(),
    isAuth: Boolean(currentUser()),

    setUser: (user) => set(() => ({ user, isAuth: Boolean(user) })),
    logout: () => {
        logoutUser();
        set(() => ({ user: null, isAuth: false }));
    },
}));
