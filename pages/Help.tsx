import React from 'react';

const Help: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="p-6 pt-12 animate-fade-in text-white">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface-dark flex items-center justify-center hover:bg-surface-lighter transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-2xl font-display font-bold">关于与帮助</h1>
            </header>

            <div className="prose prose-invert">
                <h3>关于易理文库</h3>
                <p>易理文库致力于通过现代科技手段，辅助周易学习与实践。</p>

                <h3>如何起卦？</h3>
                <p>点击首页或底部的“排盘”按钮，诚心默念问题，点击硬币进行六次投掷即可。</p>
            </div>
        </div>
    );
};
export default Help;
