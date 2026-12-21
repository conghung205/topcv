import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import FieldError from "@/modules/auth/components/FieldError";
import { Building2, Phone, User } from "lucide-react";
import { Controller } from "react-hook-form";

export default function CompanyInfoField({
    register,
    control,
    setValue,
    provinces = [],
    wards = [],
    isLoadingWards,
    provinceId,
    errors,
}) {
    return (
        <>
            <h2 className="text-base font-bold text-gray-900 border-l-4 border-primary pl-3">
                Thông tin nhà tuyển dụng
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* name */}
                <div className="md:col-span-2 flex items-center">
                    <div className="w-1/2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Họ và tên
                            <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <User className="absolute left-3.5 top-2.5 size-4 text-gray-400" />
                            <input
                                type="text"
                                required
                                name="recruiter_name"
                                {...register("recruiter_name")}
                                aria-invalid={Boolean(errors.recruiter_name)}
                                placeholder="Nguyen van a"
                                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                            />
                        </div>
                        <FieldError message={errors.recruiter_name?.message} />
                    </div>
                    <div className="ml-20">
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Giới tính
                        </label>
                        <div className="flex items-center gap-6 pt-2">
                            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                                <input
                                    type="radio"
                                    name="recruiter_gender"
                                    value="male"
                                    {...register("recruiter_gender")}
                                    className="text-emerald-600"
                                />
                                Nam
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium">
                                <input
                                    type="radio"
                                    name="recruiter_gender"
                                    value="female"
                                    {...register("recruiter_gender")}
                                    className="text-emerald-600"
                                />
                                Nữ
                            </label>
                        </div>
                    </div>
                </div>

                {/* sdt */}
                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Số điện thoại
                        <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-3.5 top-2.5 size-4 text-gray-400" />
                        <input
                            type="tel"
                            required
                            name="recruiter_phone"
                            {...register("recruiter_phone")}
                            aria-invalid={Boolean(errors.recruiter_phone)}
                            placeholder="0987654321"
                            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                        />
                    </div>
                    <FieldError message={errors.recruiter_phone?.message} />
                </div>
                {/* company name */}
                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Công ty
                        <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <Building2 className="absolute left-3.5 top-2.5 size-4 text-gray-400" />
                        <input
                            type="text"
                            required
                            name="company_name"
                            {...register("company_name")}
                            aria-invalid={Boolean(errors.company_name)}
                            placeholder="Tên công ty"
                            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
                        />
                    </div>
                    <FieldError message={errors.company_name?.message} />
                </div>

                {/* MST */}
                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Mã số thuế (MST) <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        required
                        name="tax_code"
                        {...register("tax_code")}
                        aria-invalid={Boolean(errors.tax_code)}
                        placeholder="0108888888"
                        className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                    <FieldError message={errors.tax_code?.message} />
                </div>

                {/* address */}
                <div className="md:col-span-2 flex items-center justify-between gap-10">
                    <div className="w-1/2 min-w-0">
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Tỉnh/ thành phố{" "}
                            <span className="text-red-500">*</span>
                        </label>
                        <Controller
                            name="province_id"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    items={provinces.map((province) => ({
                                        value: String(province.id),
                                        label: province.name,
                                    }))}
                                    value={field.value}
                                    onValueChange={(value) => {
                                        field.onChange(value);
                                        setValue("ward_id", "");
                                    }}
                                >
                                    <SelectTrigger className="w-full min-w-0 h-11 rounded-xl border-gray-200 bg-gray-50 text-sm">
                                        <SelectValue placeholder="Chọn tỉnh thành" />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {provinces.map((province) => (
                                            <SelectItem
                                                key={province.id}
                                                value={String(province.id)}
                                            >
                                                {province.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        />
                        <FieldError message={errors.province_id?.message} />
                    </div>
                    <div className="w-1/2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Phường/ xã <span className="text-red-500">*</span>
                        </label>
                        <Controller
                            name="ward_id"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    items={wards.map((ward) => ({
                                        value: String(ward.id),
                                        label: ward.name,
                                    }))}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                    disabled={!provinceId || isLoadingWards}
                                >
                                    <SelectTrigger
                                        aria-invalid={Boolean(errors.ward_id)}
                                        className="w-full h-11 rounded-xl border-gray-200 bg-gray-50 text-sm"
                                    >
                                        <SelectValue
                                            placeholder={
                                                isLoadingWards
                                                    ? "Đang tải..."
                                                    : "Chọn phường/xã"
                                            }
                                        />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {wards.map((ward) => (
                                            <SelectItem
                                                key={ward.id}
                                                value={String(ward.id)}
                                            >
                                                {ward.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        />

                        <FieldError message={errors.ward_id?.message} />
                    </div>
                </div>
            </div>
        </>
    );
}
