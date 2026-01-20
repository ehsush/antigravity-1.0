import React from 'react';

const Settings: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="p-6 pt-12 animate-fade-in text-white">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface-dark flex items-center justify-center hover:bg-surface-lighter transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-2xl font-display font-bold">系统设置</h1>
            </header>

            <div className="space-y-4">
                <div className="bg-surface-dark p-4 rounded-xl border border-white/5 flex items-center justify-between">
                    <span>版本信息</span>
                    <span className="text-white/40 text-sm">v1.0.0</span>
                </div>
                <button className="w-full bg-surface-dark p-4 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/5 text-left" onClick={() => localStorage.clear()}>
                    <span className="text-red-400">清除所有数据</span>
                    <span className="material-symbols-outlined text-white/20">delete_forever</span>
                </button>
            </div>
        </div>
    );
};
export default Settings;
