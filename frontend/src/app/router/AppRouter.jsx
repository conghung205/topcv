import DynamicSlugRoute from "@/app/router/DynamicSlugRoute";
import ScrollToTop from "@/app/router/ScrollToTop";
import AuthLayout from "@/layouts/AuthLayout/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import CandidateLoginPage from "@/modules/auth/pages/CandidateLoginPage";
import CandidateRegisterPage from "@/modules/auth/pages/CandidateRegisterPage";
import CheckEmailPage from "@/modules/auth/pages/CheckEmailPage";
import CompanyLoginPage from "@/modules/auth/pages/CompanyLoginPage";
import CompanyRegisterPage from "@/modules/auth/pages/CompanyRegisterPage";
import VerifyEmailPage from "@/modules/auth/pages/VerifyEmailPage";
import HomePage from "@/modules/home/pages/HomePage";
import BestJobsPage from "@/modules/job/pages/BestJobsPage";
import JobDetailPage from "@/modules/job/pages/JobDetailPage";
import SearchJobsPage from "@/modules/job/pages/SearchJobsPage";
import AdminCompaniesPage from "@/pages/AdminCompaniesPage";
import CVBuilderPage from "@/pages/CVBuilderPage";
import CompanyDashboardPage from "@/pages/CompanyDashboardPage";
import CreateJobPage from "@/pages/CreateJobPage";
import ResourceLandingPage from "@/pages/ResourceLandingPage";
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

                    <Route
                        path="/bo-cau-hoi-phong-van"
                        element={<ResourceLandingPage topic="interview" />}
                    />
                    <Route
                        path="/blog/bi-kip-tim-viec"
                        element={<ResourceLandingPage topic="jobSearch" />}
                    />

                    {/* Candidates Extra Routes */}
                    <Route path="/viec-lam-da-luu" element={<HomePage />} />
                    <Route
                        path="/viec-lam-da-ung-tuyen"
                        element={<HomePage />}
                    />
                    <Route path="/blog" element={<HomePage />} />
                    <Route path="/blog/*" element={<HomePage />} />

                    <Route
                        path="/admin/companies"
                        element={<AdminCompaniesPage />}
                    />
                    <Route path="/companies" element={<AdminCompaniesPage />} />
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

                {/* Candidate Dedicated Auth Pages (Separate Layout) */}
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<CandidateLoginPage />} />
                    <Route
                        path="/register"
                        element={<CandidateRegisterPage />}
                    />
                    <Route
                        path="/candidate/login"
                        element={<CandidateLoginPage />}
                    />
                    <Route
                        path="/candidate/register"
                        element={<CandidateRegisterPage />}
                    />
                </Route>

                {/* Employer Portal Routes */}
                <Route path="/employer" element={<CompanyDashboardPage />} />
                <Route
                    path="/employer/register"
                    element={<CompanyRegisterPage />}
                />
                <Route path="/employer/login" element={<CompanyLoginPage />} />
                <Route path="/employer/post-job" element={<CreateJobPage />} />
                <Route
                    path="/employer/dashboard"
                    element={<CompanyDashboardPage defaultTab="dashboard" />}
                />

                {/* Employer Aliases */}
                <Route
                    path="/companies/register"
                    element={<CompanyRegisterPage />}
                />
                <Route path="/companies/login" element={<CompanyLoginPage />} />
                <Route path="/tuyendung" element={<CompanyDashboardPage />} />
            </Routes>
        </>
    );
}
