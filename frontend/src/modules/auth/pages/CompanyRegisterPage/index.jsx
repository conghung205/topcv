import { Link, useNavigate } from "react-router-dom";
import logo from "@assets/images/logo.png";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Loader2, Headset } from "lucide-react";
import { companyRegisterSchema } from "../../schemas/authSchemas";
import { useRegisterCompany } from "@/modules/auth/hooks/useAuth";
import AccountFields from "@/modules/auth/components/AccountFields";
import FieldError from "@/modules/auth/components/FieldError";
import CompanyInfoField from "@/modules/auth/pages/CompanyRegisterPage/components/CompanyInfoField";
import AuthBanner from "../../components/AuthBanner";
import { useProvinces, useWards } from "@/modules/province/hooks/useProvinces";

export default function CompanyRegisterPage() {
    const { mutate: registerCompany, isPending } = useRegisterCompany();
    const navigate = useNavigate();

    const defaultValues = {
        email: "",
        password: "",
        confirm_password: "",
        company_name: "",
        recruiter_name: "",
        recruiter_phone: "",
        recruiter_gender: "male",
        tax_code: "",
        province_id: "1",
        ward_id: "",
        consent_terms: false,
    };

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm({
        resolver: zodResolver(companyRegisterSchema),
        defaultValues,
        mode: "onTouched",
    });

    const provinceId = watch("province_id");

    const { data: provinces = [] } = useProvinces();
    const { data: wards = [], isLoading: isLoadingWards } =
        useWards(provinceId);

    const onSubmit = (formData) => {
        registerCompany(
            {
                email: formData.email,
                password: formData.password,
                company_name: formData.company_name,
                tax_code: formData.tax_code,
                recruiter_name: formData.recruiter_name,
                recruiter_phone: formData.recruiter_phone,
                recruiter_gender: formData.recruiter_gender,
                ward_id: formData.ward_id,
            },
            {
                onSuccess: (data) => {
                    navigate("/check-email", {
                        state: { email: data.email },
                    });
                },
            },
        );
    };

    return (
        <div className="min-h-screen bg-white font-[Inter,sans-serif] flex flex-col lg:flex-row">
            {/* Right Campaign Marketing Banner */}
            <div className="hidden lg:block lg:w-[40%] sticky top-0 h-screen">
                <AuthBanner />
            </div>

            {/* Left Form Container */}
            <div className="w-full lg:w-[60%] min-h-screen p-6 overflow-y-auto">
                <div className="max-w-full ml-5 mx-auto">
                    {/* Top Header & Logo */}
                    <div className="flex items-center justify-between mb-6">
                        <Link
                            to="/employer"
                            className="flex items-center gap-1"
                        >
                            <img
                                src={logo}
                                alt="TopCV"
                                className="h-8 w-auto"
                            />
                        </Link>
                        <div className="flex text-sm gap-1 items-center">
                            <Headset size={14} />
                            Hotline: 1900 6868
                        </div>
                    </div>

                    {/* Headline */}
                    <div className="mb-6">
                        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2">
                            Đăng ký tài khoản Nhà tuyển dụng
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                            Khởi tạo tài khoản doanh nghiệp để bắt đầu đăng tin
                            tuyển dụng, tiếp cận hơn 5.000.000+ ứng viên và tối
                            ưu hóa quy trình sàng lọc nhân tài.
                        </p>
                    </div>

                    {/* Registration Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-8 text-sm"
                        noValidate
                    >
                        {/* Section 1*/}
                        <div className="space-y-4">
                            <h2 className="text-base font-bold text-gray-900 border-l-4 border-primary pl-3">
                                Thông tin tài khoản
                            </h2>

                            {/* Inputs for Account */}
                            <AccountFields
                                register={register}
                                errors={errors}
                            />
                        </div>
                        {/* Section 2 */}
                        <div className="space-y-4 pt-4 border-t border-gray-100">
                            <CompanyInfoField
                                register={register}
                                control={control}
                                errors={errors}
                                setValue={setValue}
                                provinces={provinces}
                                wards={wards}
                                provinceId={provinceId}
                                isLoadingWards={isLoadingWards}
                            />

                            {/* Chính sách quyền riêng tư */}
                            <div className="mt-5">
                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        {...register("consent_terms")}
                                        className="size-4 text-emerald-600 rounded mt-0.5"
                                    />
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        Tôi xác nhận thông tin trên là chính xác
                                        và hoàn toàn đồng ý với{" "}
                                        <a
                                            href="#privacy"
                                            onClick={(e) => e.preventDefault()}
                                            className="text-emerald-700 font-bold hover:underline"
                                        >
                                            Điều khoản dịch vụ{" "}
                                        </a>
                                        và{" "}
                                        <a
                                            href="#terms"
                                            onClick={(e) => e.preventDefault()}
                                            className="text-emerald-700 font-bold hover:underline"
                                        >
                                            Chính sách bảo mật{" "}
                                        </a>
                                        dành cho Nhà tuyển dụng của nền tảng.
                                    </p>
                                </div>
                                <FieldError
                                    message={errors.consent_terms?.message}
                                />
                            </div>
                            <div className="text-xs text-gray-500">
                                Đã có có tài khoản Nhà tuyển dụng?{" "}
                                <Link
                                    to="/employer/login"
                                    className="font-bold text-emerald-700 hover:underline"
                                >
                                    Đăng nhập
                                </Link>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-base shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                            >
                                {isPending ? (
                                    <>
                                        <Loader2 className="size-5 animate-spin" />
                                        Đang tạo tài khoản doanh nghiệp...
                                    </>
                                ) : (
                                    "Hoàn tất đăng ký tài khoản"
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
