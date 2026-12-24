import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export default function DialogConfirm({
    open,
    onOpenChange,
    onSubmit,
    isPending,
    title,
    description,
    submitText,
    pendingText,
}) {
    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                        <DialogDescription>{description}</DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="py-3">
                        <DialogClose
                            render={<Button variant="outline">Hủy</Button>}
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={onSubmit}
                            disabled={isPending}
                        >
                            {isPending ? pendingText : submitText}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
