import React from 'react';

const PageWrapper = ({ children, className = "" }) => {
    return (
        <div className={`min-h-screen w-full animate-fade-in ${className}`}>
            <div className="w-full h-full animate-scale-in">
                {children}
            </div>
        </div>
    );
};

export default PageWrapper;
