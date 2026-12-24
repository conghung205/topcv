import { Button } from "@/components/ui/button";
import { getPages } from "@/utils/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TablePagination({
    page,
    totalPages,
    onPageChange,
    totalItem,
    totalItemLabel = "",
}) {
    return (
        <>
            <div className="flex items-center justify-between gap-4 border-t px-4 py-3">
                <span className="text-sm text-muted-foreground">
                    {totalItem} {totalItemLabel}
                </span>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="xs"
                        disabled={page <= 1}
                        onClick={() => onPageChange(page - 1)}
                    >
                        <ChevronLeft />
                    </Button>
                    {getPages(page, totalPages ?? 0).map((item) =>
                        typeof item === "number" ? (
                            <Button
                                size="xs"
                                key={item}
                                variant={item === page ? "default" : "ghost"}
                                onClick={() => onPageChange(item)}
                            >
                                {item}
                            </Button>
                        ) : (
                            <span key={item}>…</span>
                        ),
                    )}
                    <Button
                        variant="outline"
                        size="xs"
                        disabled={page >= totalPages}
                        onClick={() => onPageChange(page + 1)}
                    >
                        <ChevronRight />
                    </Button>
                </div>
            </div>
        </>
    );
}
