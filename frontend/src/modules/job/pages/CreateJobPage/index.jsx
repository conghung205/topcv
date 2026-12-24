import JobForm from "@/modules/job/components/JobForm";
import { useCreateJob } from "@/modules/job/hooks/useJobs";
import { formatLocalDate } from "@/utils/formatters";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CreateJobPage() {
    const navigate = useNavigate();

    const { mutate: createJob, isPending } = useCreateJob();

    const defaultValues = {
        title: "",
        category_id: "",
        company_address_ids: [],
        description: "",
        requirement: "",
        benefit: "",
        qualification: "",
        work_type: "",
        working_time: "",
        experience_from: "",
        experience_to: "",
        min_salary: "",
        max_salary: "",
        due_date: formatLocalDate(new Date()),
        quantity: "",
    };

    const handleSubmit = (payload) => {
        createJob(payload, {
            onSuccess: () => {
                navigate("/employer/jobs");
            },
        });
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
                    Đăng tin tuyển dụng
                </h1>
            </div>

            {/* form */}
            <JobForm
                initialValues={defaultValues}
                onSubmit={handleSubmit}
                isPending={isPending}
                submitPending="Đang đăng"
                submitLabel="Đăng tin"
            />
        </>
    );
}
