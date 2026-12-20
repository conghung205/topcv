import axiosClient from "@/lib/axiosClient";

export const provinceService = {
    getProvinces: async () => {
        const response = await axiosClient.get("/province");
        return response.data.data.items;
    },

    getWards: async (provinceId) => {
        const response = await axiosClient.get(`/province/${provinceId}/ward`);
        return response.data.data;
    },
};
