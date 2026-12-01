import Footer from "@/layouts/components/Footer";
import Header from "@/layouts/components/Header";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <div className="bg-bg-main min-h-screen flex flex-col justify-between">
            <Header />
            <div className="pt-[72px] flex-1">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
}
