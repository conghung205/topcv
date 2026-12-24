import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
    useCompanyJobs,
    useDeleteJob,
    useUpdateJob,
} from "@/modules/job/hooks/useJobs";
import { FILTERS, PAGE_SIZE } from "@/modules/job/constants/jobTable";
import ListJobTable from "@/modules/job/pages/CompanyJobsPage/components/ListJobTable";
import { useNavigate } from "react-router-dom";

import DialogConfirm from "@/components/DialogConfirm";

export default function CompanyJobsPage() {
    const [keyword, setKeyword] = useState("");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [page, setPage] = useState(1);
    const [jobToDelete, setJobToDelete] = useState(null);
    const navigate = useNavigate();

    const { data, isPending, isError, refetch } = useCompanyJobs({
        page,
        limit: PAGE_SIZE,
        search: search || undefined,
        status: status === "all" ? undefined : status,
    });

    const jobs = data?.items ?? [];
    const meta = data?.meta;

    // handle Delete Job
    const { mutate: deleteJob, isPending: isDeleting } = useDeleteJob();
    function handleConfirmDelete() {
        if (!jobToDelete || isDeleting) return;

        deleteJob(jobToDelete.id, {
            onSuccess: () => {
                setJobToDelete(null);
                setPage(1);
            },
        });
    }

    // handleActiveChange
    const { mutate: updateJob } = useUpdateJob();
    const handleActiveChange = (id, active) => {
        updateJob({ id, payload: { active } });
    };

    useEffect(() => {
        const nextSearch = keyword.trim();
        if (nextSearch === search) return;

        const timer = setTimeout(() => {
            setSearch(nextSearch);
            setPage(1);
        }, 300);

        return () => clearTimeout(timer);
    }, [keyword, search]);

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <h1 className="text-xl text-title font-semibold">
                    Tin tuyển dụng
                </h1>
                <div onClick={() => navigate("/employer/post-job")}>
                    <Button className={"hover:cursor-pointer"}>
                        <Plus />
                        Đăng tin
                    </Button>
                </div>
            </div>

            <div className="rounded-sm border bg-white">
                <div className="flex flex-wrap items-center gap-10 border-b p-4">
                    <div className="w-full max-w-100 relative">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Tìm theo tiêu đề"
                            className="w-full bg-background pl-9"
                            value={keyword}
                            onChange={(event) => setKeyword(event.target.value)}
                        />
                    </div>

                    <div className="flex gap-1 rounded-lg bg-muted border border-border">
                        {FILTERS.map(({ value, label }) => (
                            <Button
                                key={value}
                                type="button"
                                size="sm"
                                variant={status === value ? "default" : "ghost"}
                                aria-pressed={status === value}
                                onClick={() => {
                                    setStatus(value);
                                    setPage(1);
                                }}
                            >
                                {label}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* table */}
                <ListJobTable
                    jobs={jobs}
                    isPending={isPending}
                    isError={isError}
                    status={status}
                    refetch={refetch}
                    meta={meta}
                    page={page}
                    setPage={setPage}
                    onDeleteClick={setJobToDelete}
                    onActiveChange={handleActiveChange}
                />
                {jobToDelete && (
                    <DialogConfirm
                        open={jobToDelete !== null}
                        onOpenChange={(open) => {
                            if (!open) setJobToDelete(null);
                        }}
                        isPending={isDeleting}
                        onSubmit={handleConfirmDelete}
                        title={`Xóa tin "${jobToDelete.title}"?`}
                        description={"Bạn có chắc muốn xóa tin tuyển dụng này?"}
                        pendingText={"Đang xóa..."}
                        submitText={"Xóa tin"}
                    />
                )}
            </div>
        </section>
    );
}
