import axios from "axios";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";

const API_URL = import.meta.env.VITE_API_URL;

const axiosClient = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

let refreshPromise = null;
let refreshVersion = null;

// Request interceptor
axiosClient.interceptors.request.use((config) => {
    const sessionVersion = useAuthStore.getState().sessionVersion;

    if (config._sessionVersion === undefined) {
        config._sessionVersion = sessionVersion;
    }

    if (config._sessionVersion !== sessionVersion) {
        throw new Error("Session changed");
    }

    const token = localStorage.getItem("access_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Refresh token
const refreshAccessToken = async (version) => {
    const refreshToken = localStorage.getItem("refresh_token");

    if (!refreshToken) {
        throw new Error("Refresh token not found");
    }

    const response = await axios.post(
        `${API_URL}/auth/refresh-token`,
        {
            refresh_token: refreshToken,
        },
        {
            timeout: 10000,
        },
    );

    if (version !== useAuthStore.getState().sessionVersion) {
        throw new Error("Session changed");
    }

    const data = response.data.data;

    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
};

// Response interceptor
axiosClient.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            (originalRequest.url?.startsWith("/auth/") &&
                originalRequest.url !== "/auth/me") ||
            !originalRequest.headers.Authorization
        ) {
            return Promise.reject(error);
        }

        const version = originalRequest._sessionVersion;

        // Check session
        if (version !== useAuthStore.getState().sessionVersion) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            const currentToken = localStorage.getItem("access_token");

            // Access token has already been refreshed
            if (
                currentToken &&
                originalRequest.headers.Authorization !==
                    `Bearer ${currentToken}`
            ) {
                return axiosClient(originalRequest);
            }

            // Create or reuse refresh promise
            if (!refreshPromise || refreshVersion !== version) {
                refreshVersion = version;

                const promise = refreshAccessToken(version).finally(() => {
                    if (refreshPromise === promise) {
                        refreshPromise = null;
                        refreshVersion = null;
                    }
                });

                refreshPromise = promise;
            }

            await refreshPromise;

            return axiosClient(originalRequest);
        } catch (refreshError) {
            // Clear the current session
            if (version === useAuthStore.getState().sessionVersion) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("refresh_token");

                useAuthStore.getState().clearAuth();
            }

            return Promise.reject(refreshError);
        }
    },
);

export default axiosClient;
