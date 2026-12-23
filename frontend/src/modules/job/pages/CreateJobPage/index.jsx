import LabelField from "@/components/LabelField";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCategories } from "@/modules/category/hooks/useCategories";
import { useCreateJob } from "@/modules/job/hooks/useJobs";
import CreateJobInfo from "@/modules/job/pages/CreateJobPage/components/CreateJobInfo";
import CreateJobRequirements from "@/modules/job/pages/CreateJobPage/components/CreateJobRequirements";
import { createJobSchema } from "@/modules/job/schemas/createJobSchema";
import { formatLocalDate } from "@/utils/formatters";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useOutletContext } from "react-router-dom";
import { toast } from "sonner";

export default function CreateJobPage() {
    const [openDate, setOpenDate] = useState(false);
    const [experienceUnit, setExperienceUnit] = useState("month");
    const navigate = useNavigate();

    const { companyInfo } = useOutletContext();
    const companyAddress = companyInfo?.company?.addresses ?? [];

    const { data: categorieData } = useCategories();
    const categories = categorieData?.items ?? [];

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
    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(createJobSchema),
        defaultValues,
        mode: "onTouched",
    });

    const onSubmit = ({ experience_from, experience_to, ...jobFiels }) => {
        const multiplier = experienceUnit === "year" ? 12 : 1;

        createJob(
            {
                ...jobFiels,
                min_experience_months:
                    experience_from === undefined
                        ? undefined
                        : experience_from * multiplier,
                max_experience_months:
                    experience_to === undefined
                        ? undefined
                        : experience_to * multiplier,
            },
            {
                onSuccess: () => {
                    toast.success("Đã đăng tin tuyển dụng thành công");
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
                    Đăng tin tuyển dụng
                </h1>
            </div>

            {/* form */}
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white mt-5 p-4 rounded-sm border border-border"
            >
                <div className="pb-4">
                    <h2 className="text-title font-semibold py-2 mb-2 text-sm border-b border-border">
                        1. Thông tin chung
                    </h2>
                    <CreateJobInfo
                        categories={categories}
                        companyAddress={companyAddress}
                        control={control}
                        openDate={openDate}
                        setOpenDate={setOpenDate}
                        register={register}
                        error={errors}
                    />
                </div>

                {/* Requirements and Benefits */}
                <div className="pb-4">
                    <h2 className="text-title font-semibold py-2 mb-2 text-sm border-b border-border">
                        2. Yêu cầu và đãi ngộ
                    </h2>
                    <CreateJobRequirements
                        experienceUnit={experienceUnit}
                        setExperienceUnit={setExperienceUnit}
                        register={register}
                        control={control}
                        errors={errors}
                    />
                </div>

                {/* description */}
                <div>
                    <h2 className="text-title font-semibold py-2 mb-2 text-sm border-b border-border">
                        3. Nội dung tin
                    </h2>

                    <div className="py-3">
                        <LabelField label="Mô tả công việc" />
                        <Textarea
                            className="min-h-28"
                            {...register("description")}
                            placeholder="Phát triển API bằng NestJS, phối hợp với đội frontend và bảo trì hệ thống hiện có."
                        />
                    </div>
                    <div className="pb-3">
                        <LabelField label="Yêu cầu ứng viên" />
                        <Textarea
                            className="min-h-28"
                            {...register("requirement")}
                            placeholder="Thành thạo TypeScript, từng làm việc với PostgreSQL và biết sử dụng Git."
                        />
                    </div>
                    <div className="pb-3">
                        <LabelField label="Quyền lợi" />
                        <Textarea
                            className="min-h-28"
                            {...register("benefit")}
                            placeholder="Thưởng theo hiệu quả công việc, hỗ trợ ăn trưa và làm việc từ xa 2 ngày mỗi tuần."
                        />
                    </div>
                </div>

                {/* footer */}
                <div className="my-4 flex items-center justify-end gap-4">
                    <Button onClick={() => reset()} variant="outline">
                        Hủy
                    </Button>
                    <Button type="submit" disabled={isPending}>
                        {isPending ? "Đang đăng…" : "Đăng tin"}
                    </Button>
                </div>
            </form>
        </>
    );
}
