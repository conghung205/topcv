import axiosClient from "@/lib/axiosClient";

export const jobService = {
    createJob: async (jobData) => {
        const response = await axiosClient.post("/jobs", jobData);
        return response.data;
    },
    
    updateJob: async (id, jobData) => {
        const response = await axiosClient.patch(`/jobs/${id}`, jobData);
        return response.data;
    },

    deleteJob: async (id) => {
        const response = await axiosClient.delete(`/jobs/${id}`);
        return response.data;
    },

    getJobs: async (params = {}) => {
        const response = await axiosClient.get("/jobs", { params });
        return response.data;
    },

    getJobById: async (slug) => {
        const response = await axiosClient.get(`/jobs/${slug}`);
        return response.data;
    },

    getCompanyJobs: async (params = {}) => {
        const response = await axiosClient.get("/jobs/me", { params });
        return response.data.data;
    },

    getCompanyJob: async (id) => {
        const response = await axiosClient.get(`/jobs/me/${id}`);
        return response.data.data;
    },
};
