

export default function Button({ children, onClick, type = 'button', className = '', ...rest }) {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`w-full py-3 rounded-lg font-semibold transition-transform duration-150 hover:scale-[1.02] bg-[#FF6B35] text-white ${className}`}
            {...rest}
        >
            {children}
        </button>
    );
}