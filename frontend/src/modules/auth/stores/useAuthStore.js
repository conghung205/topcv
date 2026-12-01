import { create } from "zustand";

export const useAuthStore = create((set) => ({
    user: null,
    sessionVersion: 0,

    setAuth: (user) =>
        set((state) => ({
            user,
            sessionVersion: state.sessionVersion + 1,
        })),

    clearAuth: () =>
        set((state) => ({
            user: null,
            sessionVersion: state.sessionVersion + 1,
        })),
}));
