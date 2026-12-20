export default function FieldError({ message }) {
    return message ? (
        <p className="mt-1.5 text-xs font-medium text-red-600">{message}</p>
    ) : null;
}
