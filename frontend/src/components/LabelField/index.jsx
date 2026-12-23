export default function LabelField({ label, inputId = "", required = false }) {
    return (
        <label
            htmlFor={inputId}
            className="block text-xs mb-1 font-semibold text-gray-700"
        >
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
        </label>
    );
}
