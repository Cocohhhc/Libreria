export default function Input({ id, name, value, onChange, placeholder, type = 'text', className = '', error, ...rest }) {
    return (
        <div>
            <input id={id} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder}
                className={`w-full px-4 py-3 rounded-lg outline-none transition-all bg-[#2a2a2a] text-white ${error
                    ? 'border-2 border-red-500' : 'border-2 border-transparent'} ${className}`} {...rest} />
            {error && <p className="mt-2 text-sm text-red-500 flex items-center gap-2">{error}</p>}
        </div>
    )
};