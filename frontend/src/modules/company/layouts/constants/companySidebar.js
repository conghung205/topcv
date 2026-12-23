import { BriefcaseBusiness, LayoutGrid } from "lucide-react";

export const SIDEBAR_ITEMS = [
    { text: "Tổng quan", path: "/employer/dashboard", icon: LayoutGrid },
    { text: "Tin tuyển dụng", path: "/employer/jobs", icon: BriefcaseBusiness },
    {
        text: "Hồ sơ ứng tuyển",
        path: "/employer/applications",
        icon: BriefcaseBusiness,
    },
    {
        text: "Hồ sơ công ty",
        path: "/employer/profile",
        icon: BriefcaseBusiness,
    },
];
