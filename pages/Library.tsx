
import React, { useState, useEffect } from 'react';
import { LibraryTarget, DivinationContext, HexagramCore } from '../types';
import Hexagrams from './Hexagrams';
import HexagramIcon from '../components/HexagramIcon';
import { getHexagramById } from '../services/libraryService';

interface LibraryProps {
    initialTarget?: LibraryTarget | null;
    onAddToContext?: (ctx: DivinationContext) => void;
}

const Library: React.FC<LibraryProps> = ({ initialTarget, onAddToContext }) => {
    // Mode: 'dashboard' is the new Library home, 'hexagrams' shows the grid/list.
    const [mode, setMode] = useState<'dashboard' | 'hexagrams'>('dashboard');
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        if (initialTarget) {
            setMode('hexagrams');
        } else {
            setMode('dashboard');
        }
    }, [initialTarget]);

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            setMode('hexagrams');
        }
    };

    if (mode === 'hexagrams') {
        return (
            <Hexagrams 
                initialTarget={initialTarget} 
                onAddToContext={onAddToContext}
                onBack={() => setMode('dashboard')}
                defaultSearch={searchQuery}
            />
        );
    }

    return (
        <div className="min-h-screen bg-background-dark pb-24 animate-fade-in text-white font-sans">
            {/* Header */}
            <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: 28 }}>auto_stories</span>
                    <h1 className="font-display text-xl font-bold tracking-wide text-white">易理文库</h1>
                </div>
                <button className="rounded-full p-2 text-white/40 hover:text-white hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined">settings</span>
                </button>
            </header>

            {/* Search */}
            <div className="px-5 pt-6 pb-2">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-primary/70 group-focus-within:text-primary transition-colors">search</span>
                    </div>
                    <input 
                        className="block w-full pl-12 pr-4 py-4 bg-surface-dark border border-white/10 rounded-3xl text-gray-200 placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all shadow-lg shadow-black/20 font-sans text-base" 
                        placeholder="搜索卦名、卦辞或术语" 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearch}
                    />
                </div>
            </div>

            {/* Browse Modules */}
            <div className="px-5 py-6">
                <div className="flex items-center justify-between mb-4 px-1">
                    <h2 className="font-display text-lg font-bold text-white tracking-wide">浏览文库</h2>
                    <span className="text-xs font-sans text-primary/80 uppercase tracking-widest font-semibold">模块</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <DashboardCard 
                        title="周易原典" 
                        subtitle="经文" 
                        icon="menu_book" 
                        bgIcon="menu_book"
                        onClick={() => setMode('hexagrams')}
                    />
                    <DashboardCard 
                        title="十翼精研" 
                        subtitle="传记" 
                        icon="flight" 
                        bgIcon="flight"
                    />
                    <DashboardCard 
                        title="卦辞速查" 
                        subtitle="彖辞检索" 
                        icon="gavel" 
                        onClick={() => setMode('hexagrams')} // Simplified: links to main list for now
                    />
                    <DashboardCard 
                        title="爻辞速查" 
                        subtitle="爻辞检索" 
                        icon="format_list_numbered" 
                         onClick={() => setMode('hexagrams')}
                    />
                    <DashboardCard 
                        title="术语词典" 
                        subtitle="释义" 
                        icon="translate" 
                    />
                    <DashboardCard 
                        title="主题阅读" 
                        subtitle="专题阅读" 
                        icon="category" 
                    />
                </div>
            </div>

            {/* Recommended Hexagrams */}
            <div className="pl-5 pb-8">
                <div className="flex items-center justify-between pr-5 mb-4">
                    <h2 className="font-display text-lg font-bold text-white tracking-wide">推荐卦象</h2>
                    <button onClick={() => setMode('hexagrams')} className="text-xs text-primary font-sans hover:text-white transition-colors">查看全部</button>
                </div>
                <div className="flex gap-4 overflow-x-auto hide-scroll pb-2 pr-5">
                    <HexagramCard id={1} />
                    <HexagramCard id={2} />
                    <HexagramCard id={11} />
                    <HexagramCard id={63} />
                </div>
            </div>

            {/* Recent Reading */}
            <div className="px-5 pb-6">
                <h2 className="font-display text-lg font-bold text-white tracking-wide mb-4">最近阅读</h2>
                <div onClick={() => { setSearchQuery("未济"); setMode('hexagrams'); }} className="bg-surface-dark rounded-3xl p-5 border border-white/5 flex items-start gap-4 hover:bg-surface-lighter transition-colors cursor-pointer shadow-lg shadow-black/20 group">
                    <div className="w-16 h-16 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center shrink-0">
                        <div className="transform scale-75 opacity-80 group-hover:opacity-100 transition-opacity">
                            <HexagramIcon binary="010101" size="sm" />
                        </div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-white font-display font-bold text-lg leading-tight group-hover:text-primary transition-colors">未济</h3>
                                <p className="text-white/40 text-sm">火水未济</p>
                            </div>
                            <span className="text-xs text-white/30 bg-white/5 px-2 py-1 rounded-full">2小时前</span>
                        </div>
                        <div className="mt-3 text-sm text-white/40 line-clamp-2 leading-relaxed font-sans">
                            亨，小狐讫济，濡其尾，无攸利。
                        </div>
                    </div>
                </div>
                
                <div className="mt-3 bg-surface-dark rounded-3xl p-4 border border-white/5 flex items-center gap-4 hover:bg-surface-lighter transition-colors cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center shrink-0">
                        <div className="transform scale-50 opacity-60">
                             <HexagramIcon binary="011101" size="sm" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-white font-display font-bold text-base group-hover:text-primary transition-colors">鼎</h3>
                        <p className="text-white/40 text-xs">火风鼎</p>
                    </div>
                    <span className="material-symbols-outlined text-white/20 text-sm group-hover:text-primary">arrow_forward_ios</span>
                </div>
            </div>
            
             <style>{`
                .hide-scroll::-webkit-scrollbar {
                    display: none;
                }
                .hide-scroll {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

// --- Sub Components ---

const DashboardCard: React.FC<{title: string, subtitle: string, icon: string, bgIcon?: string, onClick?: () => void}> = ({ title, subtitle, icon, bgIcon, onClick }) => (
    <button onClick={onClick} className="relative overflow-hidden group bg-surface-dark p-4 rounded-3xl border border-white/5 hover:border-primary/30 transition-all hover:bg-surface-lighter text-left h-32 flex flex-col justify-between shadow-sm">
        {bgIcon && (
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-4xl text-primary">{bgIcon}</span>
            </div>
        )}
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 border border-primary/10">
            <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div>
            <span className="block font-display font-bold text-white text-lg group-hover:text-primary transition-colors">{title}</span>
            <span className="block text-xs text-white/40 font-sans mt-0.5">{subtitle}</span>
        </div>
    </button>
);

const HexagramCard: React.FC<{id: number}> = ({ id }) => {
    const data = getHexagramById(id);
    return (
        <div className="flex-shrink-0 w-36 h-48 bg-surface-dark rounded-3xl border border-white/5 relative p-4 flex flex-col items-center justify-center group cursor-pointer hover:border-primary/50 transition-all shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 rounded-3xl"></div>
            <div className="mb-4 opacity-80 group-hover:scale-110 transition-transform duration-500 filter drop-shadow-[0_0_8px_rgba(192,160,104,0.3)]">
                <HexagramIcon binary={data.binary} size="sm" />
            </div>
            <div className="relative z-10 text-center">
                <h3 className="font-display font-bold text-white text-lg group-hover:text-primary transition-colors">{data.name}</h3>
                <p className="text-xs text-white/40 font-sans uppercase tracking-wider scale-90">{data.upperTrigram}上{data.lowerTrigram}下</p>
                <p className="text-sm text-primary/80 font-display mt-1 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">#{data.id}</p>
            </div>
        </div>
    );
}

export default Library;
