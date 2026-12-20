import FieldError from "@/modules/auth/components/FieldError";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";

export default function AccountFields({ register, errors }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Email
                        <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3.5 top-2.5 size-4 text-gray-400" />
                        <input
                            type="email"
                            required
                            name="email"
                            {...register("email")}
                            aria-invalid={Boolean(errors.email)}
                            placeholder="example@gmail.com"
                            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                        />
                    </div>
                    <FieldError message={errors.email?.message} />
                </div>

                {/* password */}
                <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Mật khẩu <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-2.5 size-4 text-gray-400" />
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            name="password"
                            {...register("password")}
                            aria-invalid={Boolean(errors.password)}
                            placeholder="Tối thiểu 6 ký tự"
                            className="w-full pl-10 pr-10 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-2.5 text-gray-400 hover:text-gray-600"
                        >
                            {showPassword ? (
                                <EyeOff className="size-4" />
                            ) : (
                                <Eye className="size-4" />
                            )}
                        </button>
                    </div>
                    <FieldError message={errors.password?.message} />
                </div>
                {/* confirm password */}
                <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Nhập lại mật khẩu{" "}
                        <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-2.5 size-4 text-gray-400" />
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            required
                            name="confirm_password"
                            {...register("confirm_password")}
                            aria-invalid={Boolean(errors.confirm_password)}
                            placeholder="Xác nhận mật khẩu"
                            className="w-full pl-10 pr-10 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                        />
                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            className="absolute right-3.5 top-2.5 text-gray-400 hover:text-gray-600"
                        >
                            {showConfirmPassword ? (
                                <EyeOff className="size-4" />
                            ) : (
                                <Eye className="size-4" />
                            )}
                        </button>
                    </div>
                    <FieldError message={errors.confirm_password?.message} />
                </div>
            </div>
        </>
    );
}
