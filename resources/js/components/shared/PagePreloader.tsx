import React from 'react';

interface PagePreloaderProps {
    title?: string;
    subtitle?: string;
    fullScreen?: boolean;
    className?: string;
}

export const PagePreloader: React.FC<PagePreloaderProps> = ({
    title = 'Loading...',
    subtitle,
    fullScreen = false,
    className = '',
}) => {
    const content = (
        <div className="flex flex-col items-center justify-center text-center p-6 space-y-3 select-none">
            {/* Standard Clean Circular Loading Spinner */}
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center">
                <div
                    className="w-full h-full rounded-full border-[3px] border-slate-200 dark:border-white/10 border-t-red-600 dark:border-t-rose-500 animate-spin"
                    style={{ animationDuration: '0.8s' }}
                />
            </div>

            {/* Simple Clean Loading Text */}
            <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 tracking-wide font-sans">
                {title || 'Loading...'}
            </p>
        </div>
    );

    if (fullScreen) {
        return (
            <div className={`fixed inset-0 z-50 bg-white/90 dark:bg-[#07080c]/90 backdrop-blur-xs flex items-center justify-center ${className}`}>
                {content}
            </div>
        );
    }

    return (
        <div className={`min-h-[50vh] flex items-center justify-center py-16 ${className}`}>
            {content}
        </div>
    );
};
