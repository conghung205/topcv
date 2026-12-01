import companyService from "@/modules/company/services/companyService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCompanies = (params = {}) => {
    return useQuery({
        queryKey: ["companies", params],
        queryFn: () => companyService.getCompanies(params),
    });
};

export const useRegisterCompany = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data) => companyService.registerCompany(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["companies"] });
        },
    });
};

export const useCompanyMe = (enabled = true) => {
    return useQuery({
        queryKey: ["company", "me"],
        queryFn: companyService.getCompanyMe,
        enabled,
    });
};
