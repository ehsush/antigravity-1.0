import { useState, useEffect } from 'react';
import { DivinationRecord, HexagramCore } from '../types';

export interface FavoriteItem {
    id: string;
    type: 'hexagram' | 'divination';
    content: DivinationRecord | HexagramCore;
    createdAt: number;
    title: string; // Helper for display
}

const FAV_KEY = 'iching_favorites_v1';

export const useFavorites = () => {
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(FAV_KEY);
        if (stored) {
            try {
                setFavorites(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse favorites", e);
            }
        }
    }, []);

    const saveToStorage = (items: FavoriteItem[]) => {
        localStorage.setItem(FAV_KEY, JSON.stringify(items));
    };

    const addFavorite = (item: Omit<FavoriteItem, 'id' | 'createdAt'>) => {
        const newItem: FavoriteItem = {
            ...item,
            id: crypto.randomUUID(), // Ensure distinct ID for the fav entry
            createdAt: Date.now()
        };

        // Check duplicates? Maybe complex for objects. Let's allow duplicates or check by content ID if possible.
        // For simplicity, just add.
        setFavorites(prev => {
            const updated = [newItem, ...prev];
            saveToStorage(updated);
            return updated;
        });
    };

    const removeFavorite = (id: string) => {
        setFavorites(prev => {
            const updated = prev.filter(f => f.id !== id);
            saveToStorage(updated);
            return updated;
        });
    };

    const isFavorite = (contentId: string | number) => {
        // Rough check based on content ID
        return favorites.some(f => {
            if (f.type === 'hexagram') return (f.content as HexagramCore).id === contentId;
            if (f.type === 'divination') return (f.content as DivinationRecord).id === contentId;
            return false;
        });
    };

    return { favorites, addFavorite, removeFavorite, isFavorite };
};
