import { useState, useEffect } from 'react';
import { DivinationRecord } from '../types';

const HISTORY_KEY = 'iching_history_v1';

export const useHistory = () => {
    const [history, setHistory] = useState<DivinationRecord[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(HISTORY_KEY);
        if (stored) {
            try {
                setHistory(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        }
    }, []);

    const addToHistory = (record: DivinationRecord) => {
        setHistory(prev => {
            const updated = [record, ...prev];
            localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
            return updated;
        });
    };

    const removeHistoryItem = (id: string) => {
        setHistory(prev => {
            const updated = prev.filter(item => item.id !== id);
            localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
            return updated;
        });
    };

    const clearHistory = () => {
        setHistory([]);
        localStorage.removeItem(HISTORY_KEY);
    };

    const updateHistoryItem = (id: string, updates: Partial<DivinationRecord>) => {
        setHistory(prev => {
            const updated = prev.map(item => item.id === id ? { ...item, ...updates } : item);
            localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
            return updated;
        });
    };

    return { history, addToHistory, removeHistoryItem, clearHistory, updateHistoryItem };
};
