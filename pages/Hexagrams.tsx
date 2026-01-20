
import React, { useState, useEffect, useRef } from 'react';
import { getHexagramById, searchHexagrams } from '../services/libraryService';
import { HexagramCore, HexagramDetail, LibraryTarget, DivinationContext } from '../types';
import HexagramIcon from '../components/HexagramIcon';

interface HexagramsProps {
    initialTarget?: LibraryTarget | null;
    onAddToContext?: (ctx: DivinationContext) => void;
    onBack?: () => void;
    defaultSearch?: string;
}

const Hexagrams: React.FC<HexagramsProps> = ({ initialTarget, onAddToContext, onBack, defaultSearch = "" }) => {
  // View State: 'grid' (64 Hexagrams) | 'detail' (Reader)
  const [view, setView] = useState<'grid' | 'detail'>('grid');
  const [search, setSearch] = useState(defaultSearch);
  const [currentHexagramId, setCurrentHexagramId] = useState<number | null>(null);
  const [highlightLine, setHighlightLine] = useState<number | undefined>(undefined);
  
  // Deep Link Handling
  useEffect(() => {
      // Only switch to detail view if a specific hexagram ID is requested.
      // If initialTarget exists but has no hexagramId (e.g. empty object), stay in grid.
      if (initialTarget?.hexagramId) {
          setCurrentHexagramId(initialTarget.hexagramId);
          setHighlightLine(initialTarget.highlightLine);
          setView('detail');
      }
  }, [initialTarget]);

  const handleHexagramClick = (id: number) => {
      setCurrentHexagramId(id);
      setHighlightLine(undefined);
      setView('detail');
      setSearch("");
  };

  const handleBack = () => {
      if (view === 'detail') {
          // If we have a search active, go back to grid to see results, otherwise maybe go back entirely?
          // Usually Reader -> Grid
          setView('grid');
      } else {
          // Grid -> Parent (Library Dashboard)
          onBack?.();
      }
  };

  const handleAddToContext = (hex: HexagramCore, lineIndex?: number) => {
      if (onAddToContext) {
          onAddToContext({
              hexagram: hex,
              lineIndex,
              source: 'library'
          });
      }
  };

  return (
    <div className="min-h-screen bg-background-dark pb-24 animate-fade-in">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-[#171a1c]/95 backdrop-blur-md border-b border-white/5">
            <div className="px-6 py-4 flex items-center justify-between gap-4">
                <button onClick={handleBack} className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-white/5 text-white/70 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                
                {/* Search Bar */}
                {view === 'grid' && (
                     <div className="flex-1 relative group transition-all duration-300">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-white/40 text-sm">search</span>
                        </div>
                        <input 
                            className="block w-full pl-9 pr-3 py-2 bg-surface-dark border border-white/10 rounded-full text-gray-200 placeholder-white/20 focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm transition-all" 
                            placeholder="搜索卦名/卦辞..." 
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                )}
                {/* Detail View Title/Actions */}
                {view === 'detail' && (
                    <div className="flex-1 flex justify-end">
                        {currentHexagramId && (
                            <button onClick={() => {
                                const h = getHexagramById(currentHexagramId);
                                handleAddToContext(h);
                            }} className="p-2 text-primary/70 hover:text-primary transition-colors text-sm font-bold flex items-center gap-1">
                                <span className="material-symbols-outlined">add_circle</span>
                                <span className="hidden sm:inline">解卦引用</span>
                            </button>
                        )}
                    </div>
                )}
            </div>
        </header>

        {view === 'grid' && (
            <HexagramGrid 
                search={search} 
                onHexagramClick={handleHexagramClick} 
            />
        )}

        {view === 'detail' && currentHexagramId && (
            <HexagramReader 
                hexagramId={currentHexagramId} 
                highlightLine={highlightLine}
                onAddToContext={handleAddToContext}
            />
        )}
    </div>
  );
};

// --- Sub-components (Moved from old Library.tsx) ---

const HexagramGrid: React.FC<{search: string, onHexagramClick: (id: number) => void}> = ({ search, onHexagramClick }) => {
    const hexagrams = searchHexagrams(search);
    const [layout, setLayout] = useState<'grid' | 'list'>('grid');

    return (
        <div className="animate-slide-up p-4">
            <div className="flex justify-between items-center mb-4 px-2">
                 <span className="text-white/40 text-xs font-bold uppercase tracking-widest">{hexagrams.length} 个结果</span>
                 <div className="flex bg-surface-dark rounded-lg p-1 border border-white/5">
                     <button onClick={() => setLayout('grid')} className={`p-1.5 rounded-md transition-colors ${layout === 'grid' ? 'bg-white/10 text-white' : 'text-white/30'}`}>
                         <span className="material-symbols-outlined text-lg block">grid_view</span>
                     </button>
                     <button onClick={() => setLayout('list')} className={`p-1.5 rounded-md transition-colors ${layout === 'list' ? 'bg-white/10 text-white' : 'text-white/30'}`}>
                         <span className="material-symbols-outlined text-lg block">view_list</span>
                     </button>
                 </div>
            </div>

            {layout === 'grid' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {hexagrams.map(h => (
                        <div key={h.id} onClick={() => onHexagramClick(h.id)} className="group bg-surface-dark rounded-xl p-4 border border-white/5 hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden active:scale-[0.98]">
                            <div className="absolute top-2 right-3 opacity-20 font-mono text-sm group-hover:text-primary transition-colors">#{h.id}</div>
                            <div className="flex justify-between items-start mb-3 mt-1">
                                <div className="opacity-80 group-hover:opacity-100 transition-opacity scale-90 origin-top-left">
                                    <HexagramIcon binary={h.binary} size="sm" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-white text-lg font-bold mb-0.5 font-display group-hover:text-primary transition-colors">{h.name}</h3>
                                <p className="text-white/40 text-xs truncate">{h.nature}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col gap-3">
                    {hexagrams.map(h => (
                        <div key={h.id} onClick={() => onHexagramClick(h.id)} className="flex items-center gap-4 bg-surface-dark p-4 rounded-xl border border-white/5 hover:border-primary/30 cursor-pointer active:scale-[0.99] group">
                             <div className="w-10 h-10 flex items-center justify-center bg-black/20 rounded-lg">
                                <div className="scale-75"><HexagramIcon binary={h.binary} size="sm" /></div>
                             </div>
                             <div className="flex-1">
                                 <div className="flex items-baseline gap-2">
                                    <h3 className="text-white text-lg font-bold font-display">{h.name}</h3>
                                    <span className="text-white/30 text-xs font-mono">#{h.id}</span>
                                 </div>
                                 <p className="text-white/50 text-xs truncate">{h.judgment}</p>
                             </div>
                             <span className="material-symbols-outlined text-white/10 group-hover:text-primary/50">arrow_forward_ios</span>
                        </div>
                    ))}
                </div>
            )}
            
            {hexagrams.length === 0 && (
                <div className="py-20 text-center text-white/30">
                    <span className="material-symbols-outlined text-4xl mb-2">content_paste_search</span>
                    <p>未找到相关卦象</p>
                </div>
            )}
        </div>
    );
};

const HexagramReader: React.FC<{
    hexagramId: number; 
    highlightLine?: number; 
    onAddToContext: (h: HexagramCore, lineIdx?: number) => void
}> = ({ hexagramId, highlightLine, onAddToContext }) => {
    const data: HexagramDetail = getHexagramById(hexagramId);
    const lineRefs = useRef<{[key: number]: HTMLElement | null}>({});

    useEffect(() => {
        if (highlightLine !== undefined && lineRefs.current[highlightLine]) {
            setTimeout(() => {
                lineRefs.current[highlightLine]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    }, [highlightLine, hexagramId]);

    const copyText = (text: string) => {
        navigator.clipboard.writeText(text);
        // Toast placeholder
    };

    return (
        <div className="animate-slide-up pb-12">
            {/* Detail Header */}
            <div className="flex flex-col items-center justify-center pt-8 pb-8 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-radial from-primary/5 to-transparent opacity-50 pointer-events-none"></div>
                <div className="flex flex-col gap-1.5 w-24 mb-6 shadow-2xl scale-125 z-10">
                     <HexagramIcon binary={data.binary} size="lg" />
                </div>
                <h1 className="text-primary text-5xl font-bold tracking-tight mb-2 text-center font-display z-10">{data.name}</h1>
                <p className="text-white text-lg font-medium tracking-wide text-center font-sans opacity-80 z-10">{data.nature}</p>
                <div className="flex items-center gap-4 mt-6 z-10 text-xs font-mono text-white/30 uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full">
                    <span>Upper: {data.upperTrigram}</span>
                    <span className="w-px h-3 bg-white/10"></span>
                    <span>Lower: {data.lowerTrigram}</span>
                </div>
            </div>

            <div className="px-4 space-y-6 max-w-xl mx-auto">
                {/* 卦辞 */}
                <article className="bg-surface-dark rounded-xl p-6 border border-white/5 shadow-lg relative group">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-primary text-sm font-bold tracking-widest flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                            卦辞
                        </h3>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => onAddToContext(data)} className="text-white/30 hover:text-primary" title="引用解卦">
                                <span className="material-symbols-outlined text-lg">add_circle</span>
                            </button>
                            <button onClick={() => copyText(data.fullJudgment)} className="text-white/30 hover:text-primary">
                                <span className="material-symbols-outlined text-lg">content_copy</span>
                            </button>
                        </div>
                    </div>
                    <p className="text-[#D6DBDF] text-xl leading-loose font-display font-medium select-text">
                        {data.fullJudgment}
                    </p>
                </article>

                {/* 象传 */}
                <article className="bg-surface-dark rounded-xl p-6 border border-white/5 shadow-lg relative group">
                     <div className="flex items-center justify-between mb-4">
                        <h3 className="text-primary text-sm font-bold tracking-widest flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                            大象
                        </h3>
                     </div>
                    <p className="text-white/80 text-lg leading-relaxed font-display font-medium select-text italic">
                        {data.image}
                    </p>
                </article>

                {/* 爻辞 */}
                <div className="space-y-4">
                    <div className="flex items-center gap-4 py-2">
                        <div className="h-px bg-white/10 flex-1"></div>
                        <span className="text-white/40 text-xs font-bold tracking-[0.2em]">六爻详解</span>
                        <div className="h-px bg-white/10 flex-1"></div>
                    </div>

                    {data.lines.map((line, idx) => (
                        <div 
                            key={line.position}
                            ref={el => lineRefs.current[line.position] = el}
                            className={`relative bg-surface-dark rounded-xl p-5 border transition-all duration-300 group ${highlightLine === line.position ? 'border-primary/50 shadow-[0_0_20px_rgba(212,175,53,0.1)]' : 'border-white/5 hover:border-white/10'}`}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <span className={`text-sm font-bold tracking-widest ${highlightLine === line.position ? 'text-primary' : 'text-white/50'}`}>{line.name}</span>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => onAddToContext(data, idx)} className="text-white/30 hover:text-primary" title="引用此爻">
                                        <span className="material-symbols-outlined text-lg">add_circle</span>
                                    </button>
                                </div>
                            </div>
                            <p className="text-white/90 text-lg leading-relaxed font-display select-text mb-2">
                                {line.text}
                            </p>
                             {line.xiang && (
                                <p className="text-white/40 text-sm font-display italic border-l-2 border-white/10 pl-3">
                                    象曰：{line.xiang}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Hexagrams;
