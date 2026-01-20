
import { HEXAGRAM_INDEX, getFullHexagramData } from '../data/hexagrams';
import { HexagramCore, HexagramDetail } from '../types';

export const getAllHexagrams = (): HexagramCore[] => {
    return HEXAGRAM_INDEX;
};

export const getHexagramById = (id: number): HexagramDetail => {
    try {
        return getFullHexagramData(id);
    } catch (e) {
        console.error(e);
        // Fallback to first hexagram if error
        return getFullHexagramData(1);
    }
};

export const searchHexagrams = (query: string): HexagramCore[] => {
    if (!query) return HEXAGRAM_INDEX;
    
    const q = query.trim().toLowerCase();
    
    // Search by ID number
    if (/^\d+$/.test(q)) {
        const id = parseInt(q);
        return HEXAGRAM_INDEX.filter(h => h.id === id);
    }

    return HEXAGRAM_INDEX.filter(h => 
        h.name.includes(q) || 
        h.nature.includes(q) || 
        h.judgment.includes(q) ||
        (h.upperTrigram && h.upperTrigram.includes(q)) ||
        (h.lowerTrigram && h.lowerTrigram.includes(q))
    );
};
