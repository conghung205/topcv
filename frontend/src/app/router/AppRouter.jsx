import DynamicSlugRoute from "@/app/router/DynamicSlugRoute";
import ProtectedRoute from "@/app/router/ProtectedRoute";
import ScrollToTop from "@/app/router/ScrollToTop";
import AuthLayout from "@/layouts/AuthLayout/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import CandidateLoginPage from "@/modules/auth/pages/CandidateLoginPage";
import CandidateRegisterPage from "@/modules/auth/pages/CandidateRegisterPage";
import CheckEmailPage from "@/modules/auth/pages/CheckEmailPage";
import CompanyLoginPage from "@/modules/auth/pages/CompanyLoginPage";
import CompanyRegisterPage from "@/modules/auth/pages/CompanyRegisterPage";
import VerifyEmailPage from "@/modules/auth/pages/VerifyEmailPage";
import CompanyDashboardLayout from "@/modules/company/layouts/CompanyDashboardLayout";
import CompanyDashboardPage from "@/modules/company/pages/CompanyDashboardPage";
import CompanyProfilePage from "@/modules/company/pages/CompanyProfilePage";
import HomePage from "@/modules/home/pages/HomePage";
import BestJobsPage from "@/modules/job/pages/BestJobsPage";
import CompanyJobsPage from "@/modules/job/pages/CompanyJobsPage";
import CreateJobPage from "@/modules/job/pages/CreateJobPage";
import EditJobPage from "@/modules/job/pages/EditJobPage";
import JobDetailPage from "@/modules/job/pages/JobDetailPage";
import SearchJobsPage from "@/modules/job/pages/SearchJobsPage";
import CVBuilderPage from "@/pages/CVBuilderPage";
import { Route, Routes } from "react-router-dom";

export default function AppRouter() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                {/* verify email */}
                <Route path="/check-email" element={<CheckEmailPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />

                {/* Candidate & Public Portal Layout (With Synchronized Header) */}
                <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/vieclam" element={<HomePage />} />
                    <Route path="/viec-lam" element={<HomePage />} />
                    <Route path="/tim-viec-lam" element={<SearchJobsPage />} />
                    <Route
                        path="/tim-viec-lam/:slug"
                        element={<SearchJobsPage />}
                    />
                    <Route path="/viec-lam/:slug" element={<JobDetailPage />} />
                    <Route path="/jobs/:slug" element={<JobDetailPage />} />
                    {/* CV Builder & Template Pages */}
                    <Route path="/tao-cv" element={<CVBuilderPage />} />
                    <Route path="/tao-cv/*" element={<CVBuilderPage />} />
                    <Route path="/cv-builder" element={<CVBuilderPage />} />
                    <Route path="/cv-builder/*" element={<CVBuilderPage />} />
                    <Route path="/mau-cv" element={<CVBuilderPage />} />
                    <Route path="/mau-cv/*" element={<CVBuilderPage />} />

                    {/* Candidates Extra Routes */}
                    <Route path="/viec-lam-da-luu" element={<HomePage />} />
                    <Route
                        path="/viec-lam-da-ung-tuyen"
                        element={<HomePage />}
                    />
                    <Route path="/blog" element={<HomePage />} />
                    <Route path="/blog/*" element={<HomePage />} />
                    <Route
                        path="/viec-lam-tot-nhat"
                        element={<BestJobsPage />}
                    />
                    <Route
                        path="/vieclam-tot-nhat"
                        element={<BestJobsPage />}
                    />

                    {/* Dynamic Route Handler for /tim-viec-lam-slug, /mau-cv-slug, etc. */}
                    <Route path="/:slug" element={<DynamicSlugRoute />} />
                </Route>

                {/* Auth */}
                <Route element={<AuthLayout />}>
                    <Route
                        path="/candidate/login"
                        element={<CandidateLoginPage />}
                    />
                    <Route
                        path="/candidate/register"
                        element={<CandidateRegisterPage />}
                    />
                </Route>
                <Route
                    path="/employer/register"
                    element={<CompanyRegisterPage />}
                />
                <Route path="/employer/login" element={<CompanyLoginPage />} />

                {/* Employer Aliases */}
                <Route
                    path="/companies/register"
                    element={<CompanyRegisterPage />}
                />
                <Route path="/companies/login" element={<CompanyLoginPage />} />

                {/* ============= employer ============ */}
                <Route
                    element={
                        <ProtectedRoute
                            roles={["RECRUITER"]}
                            loginPath={"/companies/login"}
                        />
                    }
                >
                    <Route
                        path="/employer"
                        element={<CompanyDashboardLayout />}
                    >
                        <Route
                            path="dashboard"
                            element={<CompanyDashboardPage />}
                        />
                        <Route
                            path="profile"
                            element={<CompanyProfilePage />}
                        />
                        <Route path="jobs" element={<CompanyJobsPage />} />
                        <Route path="post-job" element={<CreateJobPage />} />
                        <Route path="jobs/:id/edit" element={<EditJobPage />} />
                    </Route>
                </Route>
            </Routes>
        </>
    );
}
