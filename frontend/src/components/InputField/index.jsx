import { useId } from "react";
import { Input } from "@/components/ui/input";
import LabelField from "@/components/LabelField";

export default function InputField({ label, required = false, id, ...props }) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <div className="space-y-1">
            <LabelField inputId={inputId} label={label} required={required} />

            <Input id={inputId} {...props} />
        </div>
    );
}
