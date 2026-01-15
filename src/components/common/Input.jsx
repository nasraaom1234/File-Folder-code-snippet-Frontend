import React from 'react';

const Input = ({ label, type = "text", name, placeholder, value, onChange, error, icon }) => {
    return (
        <div className="flex flex-col gap-2 mb-4 w-full">
            {label && <label className="text-sm font-medium text-gray-300 ml-1">{label}</label>}
            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        {icon}
                    </div>
                )}
                <input
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className={`w-full py-3 rounded-lg px-4 ${icon ? 'pl-10' : ''} glass-input text-black text-sm placeholder-gray-600 focus:ring-2 focus:ring-blue-500/50 outline-none transition-all`}
                />
            </div>
            {error && <p className="text-red-400 text-xs ml-1 mt-1 animate-fade-in">{error}</p>}
        </div>
    );
};

export default Input;
