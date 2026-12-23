import { SIDEBAR_ITEMS } from "@/modules/company/layouts/constants/companySidebar";
import { NavLink } from "react-router-dom";

export default function CompanySidebar() {
    return (
        <aside className="border-slate-200 bg-white sticky top-0 h-screen border-r">
            <div className="border-b h-12 flex items-center border-slate-200 bg-white px-3 text-lg font-semibold text-slate-900">
                <span>TopCV</span>
            </div>

            <nav className="flex mt-2 gap-1 pb-3 flex-col">
                {SIDEBAR_ITEMS.map(({ text, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        className={({ isActive }) =>
                            `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                                isActive
                                    ? "bg-emerald-50 font-medium text-emerald-700"
                                    : "text-slate-600 hover:bg-slate-100"
                            }`
                        }
                    >
                        <Icon className="size-4" aria-hidden="true" />
                        {text}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
