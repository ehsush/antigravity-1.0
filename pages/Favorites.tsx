import React from 'react';
import { useGlobal } from '../context/GlobalContext';
import { FavoriteItem } from '../hooks/useFavorites';
import { HexagramCore, DivinationRecord } from '../types';

interface FavoritesProps {
    onSelectRecord: (record: DivinationRecord) => void;
    onSelectHexagram: (id: number) => void;
    onBack: () => void;
}

const Favorites: React.FC<FavoritesProps> = ({ onSelectRecord, onSelectHexagram, onBack }) => {
    const { favorites, removeFavorite } = useGlobal();

    const renderContent = (item: FavoriteItem) => {
        if (item.type === 'hexagram') {
            const h = item.content as HexagramCore;
            return (
                <div>
                    <div className="text-secondary font-bold text-lg">卦象：{h.name}</div>
                    <p className="text-white/60 text-sm">{h.nature}</p>
                </div>
            );
        } else {
            const r = item.content as DivinationRecord;
            return (
                <div>
                    <div className="text-primary font-bold text-lg">问卜：{r.question}</div>
                    <p className="text-white/60 text-sm">{r.primaryHexagram.name} {r.relatingHexagram ? `之 ${r.relatingHexagram.name}` : ''}</p>
                </div>
            );
        }
    };

    return (
        <div className="p-6 pt-12 animate-fade-in pb-24">
            <header className="flex items-center justify-between mb-8">
                <button onClick={onBack} className="text-white/50 hover:text-white transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-white text-2xl font-medium font-display">我的收藏</h1>
                <div className="w-6"></div>
            </header>

            <div className="space-y-4">
                {favorites.length === 0 && (
                    <div className="text-white/30 text-center py-20">暂无收藏</div>
                )}
                {favorites.map(fav => (
                    <div key={fav.id} className="bg-surface-dark/50 p-4 rounded-xl border border-white/5 hover:border-white/20 transition-all cursor-pointer relative group"
                        onClick={() => {
                            if (fav.type === 'divination') onSelectRecord(fav.content as DivinationRecord);
                            else onSelectHexagram((fav.content as HexagramCore).id);
                        }}
                    >
                        {renderContent(fav)}
                        <button
                            className="absolute top-4 right-4 text-white/20 hover:text-red-400 bg-surface-dark rounded-full p-1 opacity-0 group-hover:opacity-100 transition-all"
                            onClick={(e) => { e.stopPropagation(); removeFavorite(fav.id); }}
                        >
                            <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Favorites;
