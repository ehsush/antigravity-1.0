import React, { useState } from 'react';
import { HEXAGRAM_INDEX } from '../data/hexagrams';

const BookReader: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [currentHexId, setCurrentHexId] = useState(1);
    const hexagram = HEXAGRAM_INDEX.find(h => h.id === currentHexId);

    const handleNext = () => {
        if (currentHexId < 64) setCurrentHexId(p => p + 1);
    };

    const handlePrev = () => {
        if (currentHexId > 1) setCurrentHexId(p => p - 1);
    };

    if (!hexagram) return null;

    return (
        <div className="h-screen flex flex-col bg-[#e8e4d9] text-[#2c2c2c] animate-fade-in font-serif">
            <header className="flex items-center justify-between p-4 border-b border-[#d4d0c5]">
                <button onClick={onBack} className="w-10 h-10 flex items-center justify-center hover:bg-[#d4d0c5] rounded-full transition-colors text-[#5c5c5c]">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div className="flex flex-col items-center">
                    <h1 className="text-xl font-bold tracking-widest">周易原典</h1>
                    <span className="text-xs text-[#8c8c8c] uppercase tracking-widest">Book of Changes</span>
                </div>
                <button className="w-10 h-10 flex items-center justify-center hover:bg-[#d4d0c5] rounded-full transition-colors text-[#5c5c5c]">
                    <span className="material-symbols-outlined">menu_book</span>
                </button>
            </header>

            <div className="flex-1 overflow-y-auto p-8 max-w-2xl mx-auto w-full leading-loose">
                <div className="mb-12 text-center border-b-2 border-red-800/20 pb-8">
                    <h2 className="text-4xl font-bold mb-2 text-red-900">{hexagram.name}</h2>
                    <p className="text-sm text-[#5c5c5c] font-sans tracking-widest uppercase">第 {hexagram.id} 卦</p>
                </div>

                <div className="space-y-8 text-lg">
                    <section>
                        <h3 className="font-bold text-red-800 mb-2 border-l-4 border-red-800 pl-3">卦辞</h3>
                        <p className="indent-8 text-xl font-medium">{hexagram.judgment}</p>
                    </section>

                    <section>
                        <h3 className="font-bold text-red-800 mb-2 border-l-4 border-red-800 pl-3">象曰</h3>
                        <p className="indent-8 text-[#4a4a4a]">（此处应为《象传》原文，目前版本暂用占位符）</p>
                        <p className="mt-2 text-sm text-gray-500 italic">天行健，君子以自强不息。</p>
                    </section>
                </div>
            </div>

            <footer className="p-4 border-t border-[#d4d0c5] bg-[#e8e4d9] flex items-center justify-between">
                <button
                    onClick={handlePrev}
                    disabled={currentHexId === 1}
                    className="px-4 py-2 rounded-lg hover:bg-[#d4d0c5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors flex items-center gap-2"
                >
                    <span className="material-symbols-outlined">chevron_left</span>
                    <span>上一卦</span>
                </button>

                <span className="text-sm font-bold opacity-50">{currentHexId} / 64</span>

                <button
                    onClick={handleNext}
                    disabled={currentHexId === 64}
                    className="px-4 py-2 rounded-lg hover:bg-[#d4d0c5] disabled:opacity-30 disabled:hover:bg-transparent transition-colors flex items-center gap-2"
                >
                    <span>下一卦</span>
                    <span className="material-symbols-outlined">chevron_right</span>
                </button>
            </footer>
        </div>
    );
};

export default BookReader;
