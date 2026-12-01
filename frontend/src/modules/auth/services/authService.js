import axiosClient from "@/lib/axiosClient";

export const authService = {
    loginCandidate: async ({ email, password }) => {
        try {
            const response = await axiosClient.post("/auth/login/candidate", {
                email,
                password,
            });
            return response.data.data;
        } catch (error) {
            const msg =
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.";
            throw new Error(msg, { cause: error });
        }
    },
    loginCompany: async ({ email, password }) => {
        try {
            const response = await axiosClient.post("/auth/login/company", {
                email,
                password,
            });
            return response.data.data;
        } catch (error) {
            const msg =
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.";
            throw new Error(msg, { cause: error });
        }
    },

    registerCandidate: async (data) => {
        try {
            const response = await axiosClient.post(
                "/auth/register/candidate",
                data,
            );
            return response.data.data;
        } catch (error) {
            const msg =
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Đăng ký thất bại.";
            throw new Error(msg, { cause: error });
        }
    },

    registerCompany: async (data) => {
        try {
            const response = await axiosClient.post(
                "/auth/register/company",
                data,
            );
            return response.data.data;
        } catch (error) {
            const msg =
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Đăng ký thất bại.";
            throw new Error(msg, { cause: error });
        }
    },

    verifyEmail: async (data) => {
        try {
            const response = await axiosClient.post("/auth/verify-email", data);
            return response.data.data;
        } catch (error) {
            const msg =
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Xác thực thất bại.";
            throw new Error(msg, { cause: error });
        }
    },

    resendVerification: async (data) => {
        const response = await axiosClient.post(
            "/auth/resend-verification",
            data,
        );
        return response.data;
    },

    logout: async (data) => {
        const response = await axiosClient.post("/auth/logout", data);
        return response.data;
    },

    getAuthMe: async () => {
        const response = await axiosClient.get("/auth/me");
        return response.data.data;
    },
};

export default authService;
