import React from 'react';

const Button = ({ children, onClick, type = "button", className = "", disabled = false, variant = "primary" }) => {
    const baseClasses = "py-3 px-6 rounded-lg font-medium tracking-wide shadow-md transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900";

    // Variants could be expanded, but for now we rely on our glass-button css class for the main look
    // effectively merging tailwind utility + custom css
    const variantClasses = variant === 'primary'
        ? "glass-button focus:ring-brand-primary"
        : "bg-white/10 hover:bg-white/20 text-white border border-white/10 focus:ring-white/50 backdrop-blur-sm";

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
        >
            {children}
        </button>
    );
};

export default Button;
