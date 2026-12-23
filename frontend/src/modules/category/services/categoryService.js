import axiosClient from "@/lib/axiosClient";

export const categoryService = {
    getCategories: async () => {
        const response = await axiosClient.get("/categories");
        return response.data.data;
    },
};

export default categoryService;
