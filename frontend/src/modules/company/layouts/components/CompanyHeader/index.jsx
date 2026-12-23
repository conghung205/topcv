import { ChevronDown, UserRound } from "lucide-react";

export default function CompanyHeader({ companyInfo }) {
    const company = companyInfo?.company;
    const recruiter = companyInfo?.recruiter;
    return (
        <header className="flex h-12 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
            {company && (
                <span className="font-medium text-slate-900">
                    {company.name}
                </span>
            )}

            {recruiter && (
                <div className="flex gap-1 items-center">
                    <UserRound />
                    <span>{recruiter.name}</span>
                    <ChevronDown />
                </div>
            )}
        </header>
    );
}
