
export default function Checkbox({ checked, onChange, id, label, name, error }) {
    return (
        <div>
            <label className="flex items-start gap-3 cursor-pointer">
                <input
                    id={id}
                    name={name}
                    type="checkbox"
                    checked={checked}
                    onChange={onChange}
                    className="mt-1 w-5 h-5 cursor-pointer"
                    style={{ accentColor: '#FF6B35' }}
                />
                <span className="text-sm text-white">{label}</span>
            </label>
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </div>
    );
}