import LabelField from "@/components/LabelField";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCategories } from "@/modules/category/hooks/useCategories";
import CreateJobInfo from "@/modules/job/pages/CreateJobPage/components/CreateJobInfo";
import CreateJobRequirements from "@/modules/job/pages/CreateJobPage/components/CreateJobRequirements";
import { createJobSchema } from "@/modules/job/schemas/createJobSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useOutletContext } from "react-router-dom";

export default function JobForm({
    initialValues,
    onSubmit,
    isPending,
    submitLabel = "",
    submitPending = "",
}) {
    const [openDate, setOpenDate] = useState(false);
    const [experienceUnit, setExperienceUnit] = useState("month");

    const { companyInfo } = useOutletContext();
    const companyAddress = companyInfo?.company?.addresses ?? [];

    const { data: categorieData } = useCategories();
    const categories = categorieData?.items ?? [];

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(createJobSchema),
        defaultValues: initialValues,
        mode: "onTouched",
    });

    function submitForm({ experience_from, experience_to, ...fields }) {
        const multiplier = experienceUnit === "year" ? 12 : 1;

        onSubmit({
            ...fields,
            min_experience_months:
                experience_from == null
                    ? undefined
                    : experience_from * multiplier,
            max_experience_months:
                experience_to == null ? undefined : experience_to * multiplier,
        });
    }

    const handleCancel = () => {
        setExperienceUnit("month");
        reset();
    };

    return (
        <>
            <form
                onSubmit={handleSubmit(submitForm)}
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
                    <Button onClick={handleCancel} variant="outline">
                        Hủy
                    </Button>
                    <Button type="submit" disabled={isPending}>
                        {isPending ? submitPending : submitLabel}
                    </Button>
                </div>
            </form>
        </>
    );
}
