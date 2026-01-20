
import { LineResult, LineValue, HexagramCore } from '../types';
import { HEXAGRAM_INDEX } from '../data/hexagrams';

export const tossCoins = (): LineResult => {
  // 3 coins. 3=Yang(Head), 2=Yin(Tail).
  const coins: [number, number, number] = [
    Math.random() > 0.5 ? 3 : 2,
    Math.random() > 0.5 ? 3 : 2,
    Math.random() > 0.5 ? 3 : 2,
  ];

  const sum = coins.reduce((a, b) => a + b, 0) as LineValue;
  
  let isYang = false;
  let isChanging = false;
  let changedToYang = false;

  if (sum === 7 || sum === 9) isYang = true;
  if (sum === 6 || sum === 9) isChanging = true;
  
  if (sum === 6) changedToYang = true;
  if (sum === 9) changedToYang = false;
  if (sum === 7) changedToYang = true;
  if (sum === 8) changedToYang = false;

  return { coins, sum, isYang, isChanging, changedToYang };
};

export const getHexagramByBinary = (binary: string): HexagramCore => {
  const found = HEXAGRAM_INDEX.find(h => h.binary === binary);
  if (found) return found;
  return { id: 0, name: "未知", binary, judgment: "", nature: "" };
};

export const calculateHexagrams = (lines: LineResult[]) => {
  // Primary
  const primaryBinary = lines.map(l => l.isYang ? '1' : '0').join('');
  
  // Relating
  const relatingBinary = lines.map(l => l.changedToYang ? '1' : '0').join('');
  
  const hasMovingLines = lines.some(l => l.isChanging);

  return {
    primary: getHexagramByBinary(primaryBinary),
    relating: hasMovingLines ? getHexagramByBinary(relatingBinary) : undefined,
    hasMovingLines
  };
};

export const getMovingLinesDescription = (lines: LineResult[]) => {
    return lines.map((l, idx) => {
        if (!l.isChanging) return null;
        const positionNames = ["初", "二", "三", "四", "五", "上"];
        const nature = l.sum === 6 ? "老阴" : "老阳";
        return `${positionNames[idx]}爻动 (${nature})`;
    }).filter(Boolean).join("，");
}
