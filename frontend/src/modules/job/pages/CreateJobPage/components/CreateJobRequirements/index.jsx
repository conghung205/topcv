import InputField from "@/components/InputField";
import LabelField from "@/components/LabelField";
import { SelectField } from "@/components/SelectField";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QUALIFICATION_ITEMS } from "@/modules/job/constants/createJob";
import MoneyInput from "@/modules/job/pages/CreateJobPage/components/MoneyInput";
import { ArrowRight } from "lucide-react";
import { Controller } from "react-hook-form";

export default function CreateJobRequirements({
    experienceUnit,
    setExperienceUnit,
    register,
    control,
    errors,
}) {
    return (
        <>
            <div className="grid py-3 grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <LabelField label="Kinh nghiệm" />
                    <div className="flex items-center gap-2">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register("experience_from")}
                        />
                        <ArrowRight />
                        <Input
                            type="number"
                            placeholder="6"
                            {...register("experience_to")}
                        />

                        <div>
                            <Tabs
                                value={experienceUnit}
                                onValueChange={setExperienceUnit}
                            >
                                <TabsList>
                                    <TabsTrigger value="month">
                                        Tháng
                                    </TabsTrigger>
                                    <TabsTrigger value="year">Năm</TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>
                    </div>

                    {(errors.experience_from || errors.experience_to) && (
                        <p className="mt-1 text-xs text-destructive">
                            {errors.experience_from?.message ??
                                errors.experience_to?.message}
                        </p>
                    )}
                </div>

                <div>
                    <Controller
                        name="qualification"
                        control={control}
                        render={({ field, fieldState }) => (
                            <SelectField
                                label="Trình độ"
                                placeholder="Chọn trình độ"
                                items={QUALIFICATION_ITEMS}
                                value={field.value || null}
                                onValueChange={(value) =>
                                    field.onChange(value ?? "")
                                }
                                onBlur={field.onBlur}
                                triggerRef={field.ref}
                                error={fieldState.error?.message}
                            />
                        )}
                    />
                </div>
            </div>

            <div className="pb-3">
                <InputField
                    label="Thời gian làm việc"
                    placeholder="Thứ 2 - Thứ 6 (8:30 - 17:30)"
                    {...register("working_time")}
                />
            </div>

            <div className="grid pb-3 grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <LabelField label="Lương tối thiểu" />
                    <Controller
                        name="min_salary"
                        control={control}
                        render={({ field }) => (
                            <MoneyInput
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                inputRef={field.ref}
                                placeholder="8.000.000"
                            />
                        )}
                    />
                    {errors.min_salary && (
                        <p className="mt-1 text-xs text-destructive">
                            {errors.min_salary.message}
                        </p>
                    )}
                </div>
                <div>
                    <LabelField label="Lương tối đa" />
                    <Controller
                        name="max_salary"
                        control={control}
                        render={({ field }) => (
                            <MoneyInput
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                inputRef={field.ref}
                                placeholder="12.000.000"
                            />
                        )}
                    />
                    {errors.max_salary && (
                        <p className="mt-1 text-xs text-destructive">
                            {errors.max_salary.message}
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}
