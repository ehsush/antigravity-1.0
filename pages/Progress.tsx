import React, { useMemo } from 'react';
import { useGlobal } from '../context/GlobalContext';

interface ProgressProps {
    onBack: () => void;
}

const Progress: React.FC<ProgressProps> = ({ onBack }) => {
    const { history } = useGlobal();

    const stats = useMemo(() => {
        const total = history.length;
        const today = new Date().toDateString();
        const todayCount = history.filter(h => new Date(h.date).toDateString() === today).length;

        // Simple hexagram frequency
        const hexMap: Record<string, number> = {};
        history.forEach(h => {
            const name = h.primaryHexagram.name;
            hexMap[name] = (hexMap[name] || 0) + 1;
        });

        const topHexagram = Object.entries(hexMap).sort((a, b) => b[1] - a[1])[0];

        return { total, todayCount, topHexagram };
    }, [history]);

    return (
        <div className="h-screen flex flex-col relative animate-fade-in bg-background-dark text-white p-6">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface-dark flex items-center justify-center hover:bg-surface-lighter transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-2xl font-display font-bold">我的修习</h1>
            </header>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <StatCard label="累计起卦" value={stats.total} unit="次" icon="history_edu" />
                <StatCard label="今日起卦" value={stats.todayCount} unit="次" icon="today" />
            </div>

            <div className="bg-surface-dark rounded-2xl p-6 border border-white/5 mb-6">
                <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-primary">military_tech</span>
                    <h2 className="font-bold text-lg">最常出现</h2>
                </div>
                {stats.topHexagram ? (
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-4xl font-display font-bold text-white mb-1">{stats.topHexagram[0]}</p>
                            <p className="text-white/40 text-xs">出现 {stats.topHexagram[1]} 次</p>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl ring-1 ring-primary/30">
                            {stats.topHexagram[0]}
                        </div>
                    </div>
                ) : (
                    <p className="text-white/30 text-sm">暂无数据</p>
                )}
            </div>

            {/* History List Section */}
            <div className="mb-24">
                <div className="flex items-center gap-3 mb-4 px-1">
                    <span className="material-symbols-outlined text-primary">history</span>
                    <h2 className="font-bold text-lg">近期记录</h2>
                </div>
                <div className="space-y-3">
                    {history.length === 0 && (
                        <div className="text-white/30 text-center py-8 bg-surface-dark rounded-xl border border-white/5 border-dashed">暂无记录</div>
                    )}
                    {history.slice(0, 10).map(record => (
                        <div key={record.id} className="bg-surface-dark/50 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                            <div>
                                <div className="text-white font-medium text-sm mb-1">{record.question}</div>
                                <div className="text-primary text-xs">{record.primaryHexagram.name} {record.relatingHexagram && `之 ${record.relatingHexagram.name}`}</div>
                            </div>
                            <span className="text-white/20 text-xs">{new Date(record.date).toLocaleDateString()}</span>
                        </div>
                    ))}
                    {history.length > 10 && (
                        <div className="text-center pt-2">
                            <span className="text-white/40 text-xs">仅显示最近10条</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-6 border border-primary/20 relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="font-bold text-lg text-primary mb-2">坚持修习</h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                        "天行健，君子以自强不息。" <br />
                        每日一卦，不仅是问卜，更是内省。
                    </p>
                </div>
                <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl text-primary/10 pointer-events-none">auto_graph</span>
            </div>
        </div>
    );
};

const StatCard = ({ label, value, unit, icon }: any) => (
    <div className="bg-surface-dark p-5 rounded-2xl border border-white/5 flex flex-col justify-between aspect-square">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-white/60">{icon}</span>
        </div>
        <div>
            <p className="text-white/40 text-xs mb-1">{label}</p>
            <p className="text-3xl font-display font-bold">
                {value}<span className="text-xs font-sans font-normal text-white/40 ml-1">{unit}</span>
            </p>
        </div>
    </div>
);

export default Progress;
