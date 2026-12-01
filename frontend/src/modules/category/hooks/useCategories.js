import categoryService from "@/modules/category/services/categoryService";
import { useQuery } from "@tanstack/react-query";

export const useCategories = () => {
    return useQuery({
        queryKey: ["categories"],
        queryFn: () => categoryService.getCategories(),
    });
};
