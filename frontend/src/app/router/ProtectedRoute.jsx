import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ roles }) {
    const user = useAuthStore((state) => state.user);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/403" replace />;
    }

    return <Outlet />;
}
