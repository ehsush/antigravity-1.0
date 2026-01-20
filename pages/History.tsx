import React from 'react';
import { useGlobal } from '../context/GlobalContext';
import { DivinationRecord } from '../types';

interface HistoryProps {
    onSelect: (record: DivinationRecord) => void;
    onBack: () => void;
}

const History: React.FC<HistoryProps> = ({ onSelect, onBack }) => {
    const { history, removeHistoryItem, clearHistory } = useGlobal();

    return (
        <div className="p-6 pt-12 animate-fade-in pb-24">
            <header className="flex items-center justify-between mb-8">
                <button onClick={onBack} className="text-white/50 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-white text-2xl font-medium font-display">历史记录</h1>
                <button onClick={clearHistory} className="text-red-400 text-sm hover:text-red-300 transition-colors">
                    清空
                </button>
            </header>

            <div className="space-y-4">
                {history.length === 0 && (
                    <div className="text-white/30 text-center py-20">暂无记录</div>
                )}
                {history.map(record => (
                    <div key={record.id} className="bg-surface-dark/50 p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all cursor-pointer relative group"
                        onClick={() => onSelect(record)}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className="text-primary font-bold text-lg">{record.primaryHexagram.name} <span className="text-white/40 text-sm font-normal">之</span> {record.relatingHexagram?.name || record.primaryHexagram.name}</div>
                            <span className="text-white/30 text-xs">{new Date(record.date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-white/80 line-clamp-2 text-sm">{record.question}</p>

                        <button
                            className="absolute top-4 right-4 text-white/20 hover:text-red-400 bg-surface-dark rounded-full p-1 opacity-0 group-hover:opacity-100 transition-all"
                            onClick={(e) => { e.stopPropagation(); removeHistoryItem(record.id); }}
                        >
                            <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default History;
