import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export default function TooltipWrapper({ content, children }) {
    return (
        <Tooltip>
            <TooltipTrigger render={children} />
            <TooltipContent>{content}</TooltipContent>
        </Tooltip>
    );
}
