import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import authService from "../services/authService";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { toast } from "sonner";
const saveSession = (data) => {
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);

    useAuthStore.getState().setAuth({
        id: data.user_id,
        email: data.email,
        role: data.role,
    });
};

export const useLoginCandidate = () => {
    return useMutation({
        mutationFn: authService.loginCandidate,
        onSuccess: (response) => saveSession(response),
        onError: () => {
            toast.error("Email hoặc mật khẩu không chính xác.");
        },
    });
};

export const useLoginCompany = () => {
    return useMutation({
        mutationFn: authService.loginCompany,
        onSuccess: (response) => saveSession(response),
        onError: (error) => {
            toast.error(error.message || "Đăng nhập thất bại.");
        },
    });
};

export const useRegisterCandidate = () => {
    return useMutation({
        mutationFn: (data) => authService.registerCandidate(data),
    });
};
export const useRegisterCompany = () => {
    return useMutation({
        mutationFn: (data) => authService.registerCompany(data),
        onError: (error) => {
            toast.error(error.message || "Đăng ký công ty thất bại.");
        },
    });
};

export const useVerifyEmail = () => {
    return useMutation({
        mutationFn: (data) => authService.verifyEmail(data),
        onSuccess: (response) => saveSession(response),
    });
};

export const useResendVerification = () => {
    return useMutation({
        mutationFn: authService.resendVerification,
    });
};

export const useLogout = () => {
    const queryClient = useQueryClient();
    const clearAuth = useAuthStore((state) => state.clearAuth);

    return useMutation({
        mutationFn: async (data) => {
            await authService.logout(data);
        },
        onSettled: () => {
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");

            clearAuth();
            queryClient.clear();
        },
    });
};

export const useGetAuthMe = () => {
    return useQuery({
        queryKey: ["authMe"],
        queryFn: () => authService.getAuthMe(),
    });
};
