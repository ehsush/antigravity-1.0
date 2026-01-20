import { describe, it, expect } from 'vitest';
import { tossCoins, calculateHexagrams, getHexagramByBinary } from '../utils/iching';

describe('I Ching Utils', () => {
    it('tossCoins should return valid line result', () => {
        const result = tossCoins();
        expect(result.coins).toHaveLength(3);
        expect(result.sum).toBeGreaterThanOrEqual(6);
        expect(result.sum).toBeLessThanOrEqual(9);
        expect(typeof result.isYang).toBe('boolean');
        expect(typeof result.isChanging).toBe('boolean');
    });

    it('calculateHexagrams should identify Qian (All Yang)', () => {
        // Mock 6 Yang lines (9)
        const lines = Array(6).fill(null).map(() => ({
            coins: [3, 3, 3] as [number, number, number],
            sum: 9 as any,
            isYang: true,
            isChanging: true,
            changedToYang: false
        }));

        const { primary, relating } = calculateHexagrams(lines);

        expect(primary.id).toBe(1); // Qian
        expect(primary.binary).toBe('111111');

        // Relating should be Kun (000000) because all changed from Yang to Yin
        expect(relating).toBeDefined();
        if (relating) {
            expect(relating.id).toBe(2); // Kun
            expect(relating.binary).toBe('000000');
        }
    });

    it('getHexagramByBinary should return unknown for invalid binary', () => {
        const hex = getHexagramByBinary('000000'); // Kun
        expect(hex.id).toBe(2);

        const invalid = getHexagramByBinary('invalid');
        expect(invalid.id).toBe(0);
    });
});
