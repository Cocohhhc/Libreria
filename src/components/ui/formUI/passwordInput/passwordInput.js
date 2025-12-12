import { Eye, EyeOff, Lock } from 'lucide-react';
import { useState } from 'react';

export default function PasswordInput({ id, name, value, onChange, placeholder = 'Password', error }) {
    const [show, setShow] = useState(false);


    return (
        <div>
            <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF6B35]" size={20} />
                <input
                    id={id}
                    name={name}
                    type={show ? 'text' : 'password'}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full pl-12 pr-12 py-3 rounded-lg outline-none transition-all bg-[#2a2a2a] text-white ${error ? 'border-2 border-red-500' : 'border-2 border-transparent'}`}
                />
                <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white"
                >
                    {show ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
            </div>
            {error && Array.isArray(error) ? (
                <div className="mt-2 space-y-1">
                    {error.map((err, i) => (
                        <p key={i} className="text-sm text-red-500">{err}</p>
                    ))}
                </div>
            ) : error ? (
                <p className="mt-2 text-sm text-red-500">{error}</p>
            ) : null}
        </div>
    );
}