import LabelField from "@/components/LabelField";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useId } from "react";

export function SelectField({
    label,
    required = false,
    placeholder = "Chọn một mục",
    items,
    value,
    onValueChange,
    onBlur,
    triggerRef,
    error,
}) {
    const inputId = useId();

    return (
        <div className="space-y-1">
            <LabelField inputId={inputId} label={label} required={required} />

            <Select items={items} value={value} onValueChange={onValueChange}>
                <SelectTrigger
                    id={inputId}
                    ref={triggerRef}
                    onBlur={onBlur}
                    aria-invalid={Boolean(error)}
                    className="w-full"
                >
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>

                <SelectContent>
                    <SelectGroup>
                        {items.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>

            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}
