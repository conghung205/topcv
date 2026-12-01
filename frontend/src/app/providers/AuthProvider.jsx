import authService from "@/modules/auth/services/authService";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { useEffect, useState } from "react";

export default function AuthProvider({ children }) {
    const [isLoading, setIsLoading] = useState(true);
    const setAuth = useAuthStore((state) => state.setAuth);

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem("access_token");

            if (!token) {
                setIsLoading(false);
                return;
            }

            try {
                const user = await authService.getAuthMe();
                setAuth(user);
            } catch (error) {
                console.log(error);
            } finally {
                setIsLoading(false);
            }
        };

        initAuth();
    }, [setAuth]);

    if (isLoading) return <div>Loading...</div>;

    return children;
}
