import { Spinner } from "@/components/ui/spinner";
import JobForm from "@/modules/job/components/JobForm";
import { useCompanyJob, useUpdateJob } from "@/modules/job/hooks/useJobs";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditJobPage() {
    const navigate = useNavigate();

    const { id } = useParams();
    const { data: companyJob, isPending: isPendingJob } = useCompanyJob(id);
    const job = companyJob?.items;

    const { mutate: updateJob, isPending } = useUpdateJob();

    if (isPendingJob)
        return (
            <div className="flex flex-col gap-1 items-center mt-20 mx-auto">
                <Spinner />
                <p>Loading...</p>
            </div>
        );
    if (!job) return <p>Có lỗi xảy ra. Vui lòng thử lại</p>;

    const initialValues = {
        title: job.title ?? "",
        category_id: String(job.category_id ?? ""),
        company_address_ids: (job.jobAddresses ?? []).map(
            (address) => address.company_address_id,
        ),
        description: job.description ?? "",
        requirement: job.requirement ?? "",
        benefit: job.benefit ?? "",
        qualification: job.qualification ?? "",
        work_type: job.work_type ?? "",
        working_time: job.working_time ?? "",
        experience_from: job.min_experience_months ?? "",
        experience_to: job.max_experience_months ?? "",
        min_salary: job.min_salary ?? "",
        max_salary: job.max_salary ?? "",
        due_date: job.due_date?.slice(0, 10) ?? "",
        quantity: job.quantity ?? "",
    };

    const handleUpdate = (payload) => {
        const changes = {
            ...payload,
            min_salary: payload.min_salary ?? null,
            max_salary: payload.max_salary ?? null,
            min_experience_months: payload.min_experience_months ?? null,
            max_experience_months: payload.max_experience_months ?? null,
            due_date: payload.due_date ?? null,
        };

        updateJob(
            { id: job.id, payload: changes },
            {
                onSuccess: () => {
                    navigate("/employer/jobs");
                },
            },
        );
    };

    return (
        <>
            <div>
                <span
                    onClick={() => navigate("/employer/jobs")}
                    className="flex group items-center cursor-pointer text-text hover:text-black hover:underline text-sm gap-2"
                >
                    <ArrowLeft
                        size={16}
                        className="group-hover:-translate-x-1 transition-all duration-100"
                    />
                    Tin tuyển dụng
                </span>
                <h1 className="text-xl text-title font-semibold mt-3">
                    Cập nhật tin tuyển dụng
                </h1>
            </div>

            {/* form */}
            <JobForm
                initialValues={initialValues}
                onSubmit={handleUpdate}
                isPending={isPending}
                submitPending="Đang lưu..."
                submitLabel="Lưu thay đổi"

            />
        </>
    );
}
