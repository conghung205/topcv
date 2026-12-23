import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { transformWorktype } from "@/modules/job/constants/createJob";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ListJobTable({
    jobs,
    isPending,
    isError,
    refetch,
    status,
    meta,
    page,
    setPage,
}) {
    const navigate = useNavigate();
    return (
        <>
            <Table className="min-w-[760px]">
                <TableHeader className="bg-muted/60">
                    <TableRow>
                        <TableHead>Vị trí tuyển dụng</TableHead>
                        <TableHead>Danh mục</TableHead>
                        <TableHead>Hình thức làm việc</TableHead>
                        <TableHead>Hạn nộp</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead className="text-center">Thao tác</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {isPending || isError || jobs.length === 0 ? (
                        <TableRow>
                            <TableCell
                                colSpan={6}
                                className="h-28 text-center text-muted-foreground"
                            >
                                {isPending ? (
                                    "Đang tải tin tuyển dụng…"
                                ) : isError ? (
                                    <div className="space-y-2">
                                        <p>Không tải được tin tuyển dụng.</p>
                                        <Button
                                            variant="outline"
                                            onClick={() => refetch()}
                                        >
                                            Thử lại
                                        </Button>
                                    </div>
                                ) : status !== "all" ? (
                                    "Không có tin phù hợp trên trang này."
                                ) : (
                                    "Chưa có tin tuyển dụng."
                                )}
                            </TableCell>
                        </TableRow>
                    ) : (
                        jobs.map((job) => (
                            <TableRow key={job.id}>
                                <TableCell className="font-medium">
                                    {job.title}
                                </TableCell>
                                <TableCell>{job.category_name}</TableCell>
                                <TableCell>
                                    {transformWorktype[job.work_type] || "—"}
                                </TableCell>
                                <TableCell>
                                    {job.due_date
                                        ? job.due_date
                                              .slice(0, 10)
                                              .split("-")
                                              .reverse()
                                              .join("/")
                                        : "—"}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 whitespace-nowrap">
                                        <Switch
                                            checked={job.active}
                                            aria-label={`Hiển thị tin ${job.title}`}
                                        />

                                        <span
                                            className={`text-sm font-medium ${
                                                job.active
                                                    ? "text-emerald-700"
                                                    : "text-muted-foreground"
                                            }`}
                                        >
                                            {job.active ? "Đang bật" : "Đã tắt"}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex justify-end gap-1">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon-sm"
                                            disabled={!job.active}
                                            aria-label="Xem tin công khai"
                                            title="Xem tin công khai"
                                            onClick={() =>
                                                navigate(`/jobs/${job.id}`)
                                            }
                                        >
                                            <Eye className="size-4" />
                                        </Button>

                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon-sm"
                                            aria-label="Chỉnh sửa"
                                            title="Chỉnh sửa"
                                        >
                                            <Pencil className="size-4" />
                                        </Button>

                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon-sm"
                                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                            aria-label="Xóa tin"
                                            title="Xóa tin"
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            {meta && meta.total > 0 && (
                <div className="flex items-center justify-between gap-4 border-t px-4 py-3">
                    <span className="text-sm text-muted-foreground">
                        {meta.total} tin
                    </span>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            disabled={page <= 1}
                            onClick={() => setPage(page - 1)}
                        >
                            Trước
                        </Button>
                        <span className="text-sm">
                            {page} / {meta.totalPages}
                        </span>
                        <Button
                            variant="outline"
                            disabled={page >= meta.totalPages}
                            onClick={() => setPage(page + 1)}
                        >
                            Sau
                        </Button>
                    </div>
                </div>
            )}
        </>
    );
}
