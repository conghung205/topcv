import axiosClient from "@/lib/axiosClient";

export const companyService = {
    registerCompany: async (data) => {
        const response = await axiosClient.post("/companies/register", data);
        return response.data;
    },

    getCompanies: async (params = {}) => {
        const response = await axiosClient.get("/companies", { params });
        return response.data;
    },

    getCompanyMe: async () => {
        const response = await axiosClient.get("/companies/me");
        return response.data.data;
    },
};

export default companyService;
