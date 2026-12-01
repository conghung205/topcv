import { useState, useEffect } from "react";
import CompanyHeader from "../../components/Company/CompanyHeader";
import HeroSection from "../../components/Company/HeroSection";
import StatsSection from "../../components/Company/StatsSection";
import FeaturesSection from "../../components/Company/FeaturesSection";
import PricingSection from "../../components/Company/PricingSection";
import TestimonialsSection from "../../components/Company/TestimonialsSection";
import CompanyFooter from "../../components/Company/CompanyFooter";
import DashboardTab from "./DashboardTab";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";

export default function CompanyDashboardPage({ defaultTab = "landing" }) {
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = user?.role === "RECRUITER";

    const location = useLocation();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(defaultTab);

    useEffect(() => {
        if (activeTab !== "landing" || !location.hash) return;

        const sectionId = location.hash.slice(1);
        const frameId = window.requestAnimationFrame(() => {
            document.getElementById(sectionId)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });

        return () => window.cancelAnimationFrame(frameId);
    }, [activeTab, location.hash]);

    const handleOpenPostJob = () => {
        if (isAuthenticated) {
            navigate("/employer/post-job");
        } else {
            navigate("/employer/register");
        }
    };

    return (
        <div className="employer-page min-h-screen bg-white text-gray-900 font-[Inter,sans-serif] flex flex-col justify-between">
            {/* Employer Dedicated Navigation */}
            <CompanyHeader activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content Area */}
            <main className="flex-1">
                {activeTab === "dashboard" && isAuthenticated ? (
                    <DashboardTab onOpenPostJob={handleOpenPostJob} />
                ) : (
                    <>
                        {/* Section 1: Hero Banner with Toppy AI & CV Matching */}
                        <HeroSection />

                        {/* Section 2: Key Metrics & Social Proof */}
                        <StatsSection />

                        {/* Section 3: AI Ecosystem & Features */}
                        <FeaturesSection />

                        {/* Section 4: Transparent Pricing Table */}
                        <PricingSection />

                        {/* Section 5: Customer Reviews & Top Partners */}
                        <TestimonialsSection />
                    </>
                )}
            </main>

            {/* Footer */}
            <CompanyFooter />
        </div>
    );
}
