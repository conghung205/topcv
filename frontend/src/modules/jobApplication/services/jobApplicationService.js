import axiosClient from "@/lib/axiosClient";

export const jobApplicationService = {
    applyJob: async (jobId, payload) => {
        const response = await axiosClient.post(
            `/jobs/${jobId}/apply`,
            payload,
        );
        return response.data;
    },
};

export default jobApplicationService;
