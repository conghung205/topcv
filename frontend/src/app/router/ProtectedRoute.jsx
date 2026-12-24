import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ roles, loginPath }) {
    const user = useAuthStore((state) => state.user);

    if (!user) {
        return <Navigate to={loginPath} replace />;
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
