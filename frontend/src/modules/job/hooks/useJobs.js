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
            toast.success("Đã đăng tin tuyển dụng thành công");
        },
        onError: () => {
            toast.error("Không thể đăng tin tuyển dụng. Vui lòng thử lại");
        },
    });
};

export const useUpdateJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, payload }) => {
            const updated = await jobService.updateJob(id, payload);
            return updated.data;
        },
        onSuccess: (updatedJob, { id }) => {
            queryClient.setQueryData(["job", "company", id], updatedJob);
            queryClient.invalidateQueries({ queryKey: ["jobs"] });
            toast.success("Cập nhật tin tuyển dụng thành công");
        },
        onError: () => {
            toast.error("Không thể cập nhật tin tuyển dụng. Vui lòng thử lại");
        },
    });
};

export const useDeleteJob = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id) => {
            await jobService.deleteJob(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["jobs"] });
            toast.success("Đã xóa tin tuyển dụng");
        },
        onError: () => {
            toast.error("Có lỗi xảy ra. Vui lòng thử lại");
        },
    });
};

export const useCompanyJobs = (params) => {
    return useQuery({
        queryKey: ["jobs", "company", params],
        queryFn: () => jobService.getCompanyJobs(params),
    });
};

export const useCompanyJob = (id) => {
    return useQuery({
        queryKey: ["job", "company", id],
        queryFn: () => jobService.getCompanyJob(id),
    });
};
