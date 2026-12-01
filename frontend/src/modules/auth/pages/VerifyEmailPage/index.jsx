import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useVerifyEmail } from "@/modules/auth/hooks/useAuth";

export default function VerifyEmailPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const submitted = useRef(false);

    const { mutate: verifyEmail, isError, isSuccess } = useVerifyEmail();
    useEffect(() => {
        if (!token || submitted.current) return;

        submitted.current = true;

        verifyEmail(
            { token },
            {
                onSuccess: (data) => {
                    setTimeout(() => {
                        navigate(
                            data.role === "RECRUITER"
                                ? "/employer/dashboard"
                                : "/",
                            { replace: true },
                        );
                    }, 2000);
                },
            },
        );
    }, [token, verifyEmail, navigate]);

    if (!token) {
        return (
            <div className="w-full h-full bg-primary/10 text-center">
                <p>Đường dẫn xác minh không hợp lệ.</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="w-full text-gray-950 h-screen pt-7 flex flex-col items-center justify-center bg-primary/20 text-center">
                <div className="w-1/2 my-0 mx-auto">
                    <div className="pb-5">
                        <h1 className="text-2xl pb-1.5 font-semibold">
                            Xác minh thất bại
                        </h1>
                        <p className="text-sm text-gray-800">
                            Liên kết xác minh không hợp lệ, đã hết hạn hoặc đã
                            được sử dụng. Vui lòng yêu cầu gửi lại email xác
                            minh để tiếp tục.
                        </p>
                    </div>
                    <button className="bg-primary hover:bg-primary/90 text-white cursor-pointer px-4 py-1 rounded-2xl">
                        <Link to="/login">Quay lại đăng nhập</Link>
                    </button>
                </div>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="w-full h-screen pt-7 flex flex-col items-center justify-center bg-primary/20 text-center">
                <h1 className="text-xl text-gray-950 font-semibold pb-2">
                    Xác minh thành công! Đang chuyển trang...
                </h1>
            </div>
        );
    }

    return (
        <div className="w-full text-gray-950 h-full bg-primary/10 text-center">
            <h1>Đang xác minh...</h1>
        </div>
    );
}
