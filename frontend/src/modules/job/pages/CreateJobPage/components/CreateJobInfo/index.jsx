import InputField from "@/components/InputField";
import LabelField from "@/components/LabelField";
import { SelectField } from "@/components/SelectField";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { WORK_TYPE } from "@/modules/job/constants/createJob";
import { formatLocalDate } from "@/utils/formatters";
import { ChevronDown } from "lucide-react";
import { Controller } from "react-hook-form";

export default function CreateJobInfo({
    categories,
    companyAddress,
    openDate,
    setOpenDate,
    register,
    control,
    error,
}) {
    return (
        <>
            <div className="py-3">
                <InputField
                    className={error?.title ? "border border-red-500" : ""}
                    label="Tiêu đề tin"
                    placeholder="Ví dụ: Lập trình viên ReactJS (Middle/Senior)"
                    required
                    {...register("title")}
                />
                {error && (
                    <p className="text-xs text-destructive">
                        {error?.title?.message}
                    </p>
                )}
            </div>
            <div className="grid pb-3 grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                    name="category_id"
                    control={control}
                    render={({ field, fieldState }) => (
                        <SelectField
                            label="Danh mục"
                            placeholder="Chọn danh mục"
                            required
                            items={categories.map((category) => ({
                                value: String(category.id),
                                label: category.name,
                            }))}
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
                <Controller
                    name="work_type"
                    control={control}
                    render={({ field, fieldState }) => (
                        <SelectField
                            label="Hình thức làm việc"
                            placeholder="Chọn hình thức làm việc"
                            required
                            items={WORK_TYPE}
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

            {/* số lượng tuyển, hạn  nộp  */}
            <div className="pb-3 grid grid-cols-1 md:grid-cols-2 items-center gap-4">
                <div>
                    <LabelField label="Số lượng tuyển" required />
                    <Controller
                        name="quantity"
                        control={control}
                        render={({ field }) => (
                            <Input
                                className="w-full"
                                type="text"
                                inputMode="numeric"
                                placeholder="1"
                                value={
                                    field.value == null || field.value === ""
                                        ? ""
                                        : field.value
                                }
                                onChange={(event) => {
                                    const digits = event.target.value.replace(
                                        /\D/g,
                                        "",
                                    );
                                    field.onChange(
                                        digits === "" ? "" : Number(digits),
                                    );
                                }}
                                onBlur={field.onBlur}
                                ref={field.ref}
                            />
                        )}
                    />
                    {error && (
                        <p className="text-xs text-destructive">
                            {error?.quantity?.message}
                        </p>
                    )}
                </div>
                {/* date */}
                <div>
                    <LabelField label="Hạn nộp" required />
                    <Controller
                        name="due_date"
                        control={control}
                        render={({ field }) => {
                            const selectedDate = field.value
                                ? new Date(`${field.value}T00:00:00`)
                                : undefined;

                            return (
                                <Popover
                                    open={openDate}
                                    onOpenChange={setOpenDate}
                                >
                                    <PopoverTrigger
                                        render={
                                            <Button
                                                type="button"
                                                variant="outline"
                                                id="due_date"
                                                className="w-full justify-between bg-white font-normal"
                                            >
                                                {field.value || "Chọn ngày"}
                                                <ChevronDown className="size-4 opacity-50" />
                                            </Button>
                                        }
                                    />

                                    <PopoverContent
                                        className="w-auto overflow-hidden p-0"
                                        align="start"
                                    >
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            defaultMonth={selectedDate}
                                            captionLayout="dropdown"
                                            onSelect={(date) => {
                                                field.onChange(
                                                    date
                                                        ? formatLocalDate(date)
                                                        : "",
                                                );
                                                setOpenDate(false);
                                            }}
                                        />
                                    </PopoverContent>
                                </Popover>
                            );
                        }}
                    />
                </div>
            </div>
            <div className="pb-3">
                <LabelField label="Địa chỉ làm việc" required />
                <div className="bg-bg-main rounded-sm border border-border p-4">
                    <Controller
                        name="company_address_ids"
                        control={control}
                        render={({ field, fieldState }) => (
                            <FieldGroup>
                                {companyAddress.map((address) => {
                                    const id = `work-address-${address.id}`;
                                    const isSelected = field.value.includes(
                                        address.id,
                                    );

                                    return (
                                        <Field
                                            key={address.id}
                                            orientation="horizontal"
                                        >
                                            <Checkbox
                                                id={id}
                                                checked={isSelected}
                                                onCheckedChange={(checked) => {
                                                    field.onChange(
                                                        checked
                                                            ? [
                                                                  ...new Set([
                                                                      ...field.value,
                                                                      address.id,
                                                                  ]),
                                                              ]
                                                            : field.value.filter(
                                                                  (id) =>
                                                                      id !==
                                                                      address.id,
                                                              ),
                                                    );
                                                }}
                                            />
                                            <FieldContent>
                                                <FieldLabel
                                                    htmlFor={id}
                                                    className={"text-xs"}
                                                >
                                                    {`${address.ward_name} - ${address.province_name}`}
                                                </FieldLabel>

                                                {address.address_detail && (
                                                    <FieldDescription
                                                        className={
                                                            "text-xs w-2/3"
                                                        }
                                                    >
                                                        {address.address_detail}
                                                    </FieldDescription>
                                                )}
                                            </FieldContent>
                                        </Field>
                                    );
                                })}

                                {fieldState.error && (
                                    <p className="text-xs text-destructive">
                                        {fieldState.error.message}
                                    </p>
                                )}
                            </FieldGroup>
                        )}
                    />
                </div>
            </div>
        </>
    );
}
