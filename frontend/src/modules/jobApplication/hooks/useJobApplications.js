import jobApplicationService from "@/modules/jobApplication/services/jobApplicationService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useApplyJob = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ jobId, payload }) =>
            jobApplicationService.applyJob(jobId, payload),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["job", variables?.jobId],
            });
            queryClient.invalidateQueries({ queryKey: ["jobs"] });
        },
    });
};
