import { useCompanyMe } from "@/modules/company/hooks/useCompanies";
import CompanyHeader from "@/modules/company/layouts/components/CompanyHeader";
import CompanySidebar from "@/modules/company/layouts/components/CompanySidebar";
import { Outlet } from "react-router-dom";

export default function CompanyDashboardLayout() {
    const { data: companyInfo } = useCompanyMe();
    return (
        <div className="min-h-screen bg-slate-50 grid grid-cols-[240px_minmax(0,1fr)]">
            <CompanySidebar />

            <div className="min-w-0">
                <CompanyHeader companyInfo={companyInfo} />
                <main className="p-4 lg:p-6">
                    <Outlet context={{ companyInfo }} />
                </main>
            </div>
        </div>
    );
}
