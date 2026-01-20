
import React, { useState } from 'react';
import { TabKey, LibraryTarget, HexagramCore } from '../types';
import { getAllHexagrams, searchHexagrams } from '../services/libraryService';

interface HomeProps {
    onNavigate: (tab: TabKey) => void;
    onNavigateToLibrary?: (target: LibraryTarget) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onNavigateToLibrary }) => {
    // Initialize with a random hexagram directly to ensure it's available on first render
    const [dailyHexagram] = useState<HexagramCore>(() => {
        const all = getAllHexagrams();
        return all[Math.floor(Math.random() * all.length)];
    });

    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<HexagramCore[]>([]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const q = e.target.value;
        setSearchQuery(q);
        if (q.trim()) {
            setSearchResults(searchHexagrams(q));
        } else {
            setSearchResults([]);
        }
    };

    return (
        <div className="pb-8 animate-fade-in relative min-h-screen">
            <header className="flex flex-col gap-4 px-6 pt-12 pb-2">
                <div className="flex items-end justify-between">
                    <div className="flex flex-col gap-1">
                        <span className="text-white/40 text-xs font-sans font-bold tracking-[0.2em] uppercase">今日</span>
                        <h1 className="text-white text-3xl font-medium italic tracking-tight font-display">每日一卦</h1>
                    </div>
                    <button className="text-primary/80 hover:text-primary transition-colors p-2 rounded-full hover:bg-white/5">
                        <span className="material-symbols-outlined text-[28px]">notifications</span>
                    </button>
                </div>

                {/* Search Bar */}
                <div className="relative group z-30">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-white/30 group-focus-within:text-primary transition-colors">search</span>
                    </div>
                    <input
                        type="text"
                        className="w-full bg-surface-dark border border-white/10 text-white text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-primary/50 focus:bg-[#1f2224] transition-all placeholder-white/20"
                        placeholder="搜索卦名、卦辞 (如: 乾, 潜龙勿用)..."
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>
            </header>

            {/* Search Results Overlay */}
            {searchQuery && (
                <div className="mx-6 mb-8 bg-surface-dark/95 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden relative z-20 min-h-[200px] animate-fade-in">
                    {searchResults.length > 0 ? (
                        <div className="divide-y divide-white/5 max-h-[60vh] overflow-y-auto">
                            {searchResults.map(h => (
                                <div
                                    key={h.id}
                                    onClick={() => onNavigateToLibrary?.({ hexagramId: h.id })}
                                    className="p-4 hover:bg-white/5 cursor-pointer transition-colors flex items-center justify-between group"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="font-display font-bold text-primary text-lg">{h.name}</span>
                                        <span className="text-white/40 text-xs px-1.5 py-0.5 border border-white/10 rounded">{h.nature}</span>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-white/60 text-xs font-mono">#{h.id}</span>
                                        <span className="text-white/30 text-[10px] uppercase">{h.binary}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-8 text-center text-white/30 text-sm">
                            未找到相关内容
                        </div>
                    )}
                </div>
            )}

            {/* Main Content (Hidden when searching to reduce clutter, or kept? Let's keep distinct) */}
            {!searchQuery && (
                <>
                    <section className="px-4 mb-8">
                        <div className="relative w-full rounded-2xl overflow-hidden shadow-card group min-h-[300px] flex flex-col justify-center cursor-pointer" onClick={() => onNavigateToLibrary?.({ hexagramId: dailyHexagram.id })}>
                            <div className="absolute inset-0 bg-surface-dark"></div>
                            {/* Background texture */}
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618588507085-c79565432917?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay transition-transform duration-700 group-hover:scale-105"></div>
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#171a1c]/20 to-[#171a1c]/90"></div>

                            <div className="relative p-8 flex flex-col items-center text-center z-10">
                                <div className="mb-2 text-primary/80 text-xs font-sans font-bold tracking-widest uppercase border border-primary/20 px-3 py-1 rounded-full bg-[#171a1c]/50 backdrop-blur-sm">
                                    每日易言
                                </div>

                                {/* Decorative lines */}
                                <div className="flex flex-col gap-[6px] my-6 opacity-90">
                                    <div className="flex gap-2 w-16 h-1.5"><div className="w-1/2 bg-primary/40 rounded-sm"></div><div className="w-1/2 bg-primary/40 rounded-sm"></div></div>
                                    <div className="w-16 h-1.5 bg-primary rounded-sm shadow-glow"></div>
                                    <div className="flex gap-2 w-16 h-1.5"><div className="w-1/2 bg-primary/40 rounded-sm"></div><div className="w-1/2 bg-primary/40 rounded-sm"></div></div>
                                </div>

                                <h2 className="text-4xl font-normal text-white mb-2 text-glow font-display">{dailyHexagram.name}卦</h2>
                                <p className="text-lg text-primary/90 font-medium italic mb-6">第{dailyHexagram.id}卦</p>
                                <p className="text-white/90 text-2xl leading-relaxed font-display max-w-xs mx-auto mb-8 line-clamp-3">
                                    “{dailyHexagram.judgment}”
                                </p>

                                <div className="flex items-center justify-center gap-2 w-full max-w-[200px] text-white/60 group-hover:text-primary transition-colors font-sans text-xs">
                                    <span>点击查看详解</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="px-4 mb-8">
                        <div className="grid grid-cols-2 gap-4">
                            <MenuCard
                                icon="balance"
                                title="开始排卦"
                                subtitle="诚心起卦"
                                bgIcon="balance"
                                onClick={() => onNavigate(TabKey.Divination)}
                                highlight
                            />
                            <MenuCard
                                icon="auto_stories"
                                title="周易原典"
                                subtitle="经典阅览"
                                bgIcon="history_edu"
                                onClick={() => onNavigate(TabKey.BookReader as any)}
                            />
                            <MenuCard
                                icon="grid_view"
                                title="卦辞速查"
                                subtitle="全卦详解"
                                onClick={() => onNavigateToLibrary?.({})} // TODO: Could pass a filtered view param if supported
                            />
                            <MenuCard
                                icon="temple_buddhist"
                                title="十翼精研"
                                subtitle="易传解析"
                                onClick={() => onNavigateToLibrary?.({})} // Consistent nav for now
                            />
                        </div>
                    </section>

                    <section className="px-4 pb-24">
                        <h2 className="text-white/90 text-lg font-bold mb-4 px-2 font-display">我的进度</h2>
                        <button
                            onClick={() => onNavigate(TabKey.Progress)}
                            className="w-full bg-surface-dark border border-white/5 rounded-2xl p-5 flex items-center justify-between group hover:border-primary/30 transition-all active:scale-95"
                        >
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary ring-1 ring-primary/30 group-hover:bg-primary group-hover:text-background-dark transition-colors">
                                    <span className="material-symbols-outlined text-2xl">timeline</span>
                                </div>
                                <div className="text-left">
                                    <p className="text-white font-bold text-lg group-hover:text-primary transition-colors">查看修习统计</p>
                                    <p className="text-white/50 text-sm font-sans">点击查看详细数据</p>
                                </div>
                            </div>
                            <span className="material-symbols-outlined text-white/20 group-hover:text-primary">arrow_forward_ios</span>
                        </button>
                    </section>
                </>
            )}
        </div>
    );
};

const MenuCard = ({ icon, title, subtitle, bgIcon, onClick, highlight }: any) => (
    <button
        onClick={onClick}
        className="relative group bg-surface-dark rounded-2xl p-5 flex flex-col justify-between items-start aspect-[1.1/1] overflow-hidden border border-white/5 hover:border-primary/30 transition-all active:scale-95"
    >
        {highlight && <div className="absolute inset-0 bg-gradient-radial from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>}
        <div className={`bg-[#171a1c] p-3 rounded-xl border border-white/5 shadow-lg z-10 transition-colors ${highlight ? 'text-primary' : 'text-white/80 group-hover:text-primary'}`}>
            <span className="material-symbols-outlined text-3xl">{icon}</span>
        </div>
        <div className="z-10 text-left">
            <h3 className="text-xl font-bold text-white leading-tight font-display">{title}</h3>
            <p className="text-white/50 text-xs mt-1 font-sans">{subtitle}</p>
        </div>
        {bgIcon && <span className={`material-symbols-outlined absolute -bottom-4 -right-4 text-9xl text-white/[0.02] pointer-events-none ${bgIcon === 'balance' ? 'rotate-12' : '-rotate-12'}`}>{bgIcon}</span>}
    </button>
);

export default Home;
