import TablePagination from "@/components/Pagination";
import TooltipWrapper from "@/components/TooltipWrapper";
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
    onDeleteClick,
    onActiveChange,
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
                        <TableHead className="text-right">Thao tác</TableHead>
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
                                    <span className="block max-w-64 truncate">
                                        {job.title}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="block max-w-64 truncate">
                                        {job.category_name}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="block max-w-64 truncate">
                                        {transformWorktype[job.work_type] ||
                                            "—"}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="block max-w-64 truncate">
                                        {job.due_date
                                            ? job.due_date
                                                  .slice(0, 10)
                                                  .split("-")
                                                  .reverse()
                                                  .join("/")
                                            : "—"}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 whitespace-nowrap">
                                        <TooltipWrapper
                                            content={job.active ? "Tắt" : "Bật"}
                                        >
                                            <Switch
                                                size="sm"
                                                className="cursor-pointer"
                                                checked={job.active}
                                                onCheckedChange={(active) =>
                                                    onActiveChange(
                                                        job.id,
                                                        active,
                                                    )
                                                }
                                                aria-label={`Hiển thị tin ${job.title}`}
                                            />
                                        </TooltipWrapper>
                                        <span
                                            className={`text-xs font-medium ${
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
                                        <TooltipWrapper content="Xem tin công khai">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon-sm"
                                                className="cursor-pointer hover:bg-bg-text-hover"
                                                disabled={!job.active}
                                                onClick={() =>
                                                    navigate(`/jobs/${job.id}`)
                                                }
                                            >
                                                <Eye className="size-4" />
                                            </Button>
                                        </TooltipWrapper>

                                        <TooltipWrapper content="Chỉnh sửa">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon-sm"
                                                className="cursor-pointer hover:bg-bg-text-hover"
                                                onClick={() =>
                                                    navigate(`${job.id}/edit`)
                                                }
                                            >
                                                <Pencil className="size-4" />
                                            </Button>
                                        </TooltipWrapper>

                                        <TooltipWrapper content="Xóa tin">
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon-sm"
                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                                                onClick={() =>
                                                    onDeleteClick(job)
                                                }
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </TooltipWrapper>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            {meta && meta.total > 0 && (
                <TablePagination
                    page={page}
                    totalPages={meta.totalPages}
                    onPageChange={setPage}
                    totalItem={meta.total}
                    totalItemLabel="tin"
                />
            )}
        </>
    );
}
