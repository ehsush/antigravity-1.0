import React, { useEffect } from 'react';

interface ToastProps {
    message: string;
    type?: 'success' | 'error' | 'info';
    onClose: () => void;
    duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const colors = {
        success: 'bg-emerald-600/90 text-white border-emerald-500/50',
        error: 'bg-red-600/90 text-white border-red-500/50',
        info: 'bg-slate-800/90 text-white border-slate-600/50'
    };

    // Using Tailwind classes assuming they exist in the project (index.css)
    // If not, standard style.

    return (
        <div className={`fixed bottom-24 left-1/2 -translate-x-1/2 transform transition-all 
                        ${colors[type]} backdrop-blur-md border px-6 py-3 rounded-2xl shadow-2xl 
                        z-[100] flex items-center justify-center min-w-[200px] pointer-events-none`}>
            <span className="font-medium tracking-wide">{message}</span>
        </div>
    );
};
