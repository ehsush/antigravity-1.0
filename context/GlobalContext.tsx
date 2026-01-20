import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useHistory } from '../hooks/useHistory';
import { useFavorites, FavoriteItem } from '../hooks/useFavorites';
import { Toast } from '../components/Toast';
import { DivinationRecord } from '../types';

interface GlobalContextType {
    history: DivinationRecord[];
    addToHistory: (record: DivinationRecord) => void;
    clearHistory: () => void;
    removeHistoryItem: (id: string) => void;
    updateHistoryItem: (id: string, updates: Partial<DivinationRecord>) => void;

    favorites: FavoriteItem[];
    addFavorite: (item: Omit<FavoriteItem, 'id' | 'createdAt'>) => void;
    removeFavorite: (id: string) => void;
    isFavorite: (contentId: string | number) => boolean;

    showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
    const historyMgr = useHistory();
    const favoritesMgr = useFavorites();
    const [toast, setToast] = useState<{ msg: string, type: 'success' | 'error' | 'info' } | null>(null);

    const showToast = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
        setToast({ msg, type });
    };

    return (
        <GlobalContext.Provider value={{ ...historyMgr, ...favoritesMgr, showToast }}>
            {children}
            {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
        </GlobalContext.Provider>
    );
};

export const useGlobal = () => {
    const ctx = useContext(GlobalContext);
    if (!ctx) throw new Error("useGlobal must be used within GlobalProvider");
    return ctx;
};
