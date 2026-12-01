import { Navigate, useLocation } from "react-router-dom";
import { useResendVerification } from "@/modules/auth/hooks/useAuth";

export default function CheckEmailPage() {
    const location = useLocation();
    const email = location.state?.email;

    const {
        mutate: resendVerification,
        isPending,
        isSuccess,
        isError,
    } = useResendVerification();

    if (!email) {
        return <Navigate to="/register" replace />;
    }

    return (
        <div className="w-full text-gray-950 flex flex-col items-center gap-5 pt-7 h-screen bg-primary/20 text-center">
            <div>
                <h1 className="text-2xl font-semibold pb-2">
                    Đăng ký thành công
                </h1>
                <p>Vui lòng kiểm tra email để xác minh tài khoản.</p>
                <p>Email: {email}</p>
            </div>

            <button
                disabled={isPending}
                onClick={() => resendVerification({ email })}
                className="bg-primary hover:bg-primary/90 text-white cursor-pointer px-4 py-1 rounded-2xl"
            >
                {isPending ? "Đang gửi..." : "Gửi lại email xác minh"}
            </button>

            {isSuccess && (
                <p className="text-sm">
                    Đã gửi lại yêu cầu xác minh email. Vui lòng kiểm tra:{" "}
                    {email}
                </p>
            )}

            {isError && <p>Gửi email thất bại. Vui lòng thử lại.</p>}
        </div>
    );
}
