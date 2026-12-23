import { Input } from "@/components/ui/input";
import { salaryAmountFormatter } from "@/utils/formatters";

export default function MoneyInput({
    value,
    onChange,
    onBlur,
    inputRef,
    placeholder = "",
}) {
    return (
        <div className="relative">
            <Input
                className="w-full pr-10"
                type="text"
                inputMode="numeric"
                placeholder={placeholder}
                value={
                    value == null || value === ""
                        ? ""
                        : salaryAmountFormatter.format(Number(value))
                }
                onChange={(event) => {
                    const digits = event.target.value.replace(/\D/g, "");
                    onChange(digits === "" ? "" : Number(digits));
                }}
                onBlur={onBlur}
                ref={inputRef}
            />
            <div className="text-xs absolute select-none font-medium right-2 top-0 translate-y-1/2">
                VND
            </div>
        </div>
    );
}
