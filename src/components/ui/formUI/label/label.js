
export default function Label({ htmlFor, children, className = '' }) {
    return (
        <label htmlFor={htmlFor} className={`block mb-2 font-medium text-white ${className}`}>
            {children}
        </label>
    );
}