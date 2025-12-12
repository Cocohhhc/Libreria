

export default function IconInput({ icon, id, name, value, onChange, placeholder, type = 'text', error }) {
    return (
        <div>
            <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF6B35]">{icon}</div>
                <input
                    id={id}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full pl-12 pr-4 py-3 rounded-lg outline-none transition-all bg-[#2a2a2a] text-white ${error ? 'border-2 border-red-500' : 'border-2 border-transparent'}`}
                />
            </div>
            {error && <p className="mt-2 text-sm text-red-500 flex items-center gap-2">{error}</p>}
        </div>
    );
}