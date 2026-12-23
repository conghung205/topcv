import { jobService } from "@/modules/job/services/jobService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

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
            return created.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["jobs"] });
        },
        onError: () => {
            toast.error("Không thể đăng tin tuyển dụng. Vui lòng thử lại");
        },
    });
};

export const useCompanyJobs = (params) => {
    return useQuery({
        queryKey: ["jobs", "company", params],
        queryFn: () => jobService.getCompanyJobs(params),
    });
};
