import { jobService } from "@/modules/job/services/jobService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useJobs = (params = {}) => {
    return useQuery({
        queryKey: ["jobs", params],
        queryFn: () => jobService.getJobs(params),
    });
};

export const useJobDetail = (slug) => {
    return useQuery({
        queryKey: ["job", slug],
        queryFn: () => jobService.getJobById(slug),
        enabled: Boolean(slug),
    });
};

export const useCreateJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (jobData) => {
            const created = await jobService.createJob(jobData);
            return created;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["jobs"] });
        },
    });
};
