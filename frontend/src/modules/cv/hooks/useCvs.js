import { cvService } from "@/modules/cv/services/cvService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useMyCvs = (userId = null) => {
    return useQuery({
        queryKey: ["my-cvs", userId],
        queryFn: () => cvService.getMyCvs(userId),
    });
};

export const useCreateCv = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ data, userId }) => cvService.createCv(data, userId),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["my-cvs", variables?.userId],
            });
        },
    });
};
