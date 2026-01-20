
export enum TabKey {
  Home = 'home',
  Divination = 'divination',
  Library = 'library',
  Profile = 'profile',
  History = 'history',
  Favorites = 'favorites',
  Progress = 'progress',
  Settings = 'settings',
  Help = 'help',
  BookReader = 'bookReader'
}

export type LineValue = 6 | 7 | 8 | 9;

export interface LineResult {
  coins: [number, number, number]; // 2 (Yin/Tail) or 3 (Yang/Head)
  sum: LineValue;
  isYang: boolean;
  isChanging: boolean;
  changedToYang: boolean;
}

// 核心基础数据 (用于列表和索引)
export interface HexagramCore {
  id: number;          // 文王卦序 1-64
  name: string;        // 卦名
  binary: string;      // 6位二进制 (底->顶, 0=阴, 1=阳)
  nature: string;      // 卦德/性质 (如：刚健中正)
  judgment: string;    // 卦辞摘要
  upperTrigram?: string; // 上卦名
  lowerTrigram?: string; // 下卦名
}

// 完整详情数据 (用于阅读页)
export interface HexagramDetail extends HexagramCore {
  fullJudgment: string; // 完整卦辞
  image: string;        // 大象传
  lines: {
    position: number; // 1-6
    name: string;     // 初九, 六二 等
    text: string;     // 爻辞
    xiang?: string;   // 小象传
    nature: '刚' | '柔';
  }[];
  // Static predictions (Optional, can be filled by imported data or AI fallback)
  predictions?: {
    luck?: string;
    family?: string;
    business?: string;
    love?: string;
  };
}

export interface DetailedAnalysis {
  concreteStrategy: string;
  original: string;
  vernacular: string;
  masterQuotes: {
    summary: string;
    advice: string;
  };
  traditional: {
    description: string;
    career: string;
    business: string;
    fame: string;
    love: string;
    decision: string;
  };
  zhangMingren: {
    explanation: string;
    characteristics: string;
    luck: string;
    family: string;
    sickness: string;
    lost: string;
    travel: string;
    lawsuit: string;
    business: string;
  };
  lineAnalysis: string;
  isMock?: boolean;
}

export interface LibraryDetail {
  originalText: string;
  philosophy: string;
  divinationMeaning: string;
}

// AI Context for Divination
export interface DivinationContext {
  hexagram?: HexagramCore;
  lineIndex?: number; // 0-5, optional
  source: 'library';
}

export interface DivinationRecord {
  id: string;
  date: string;
  question: string;
  lines: LineResult[];
  primaryHexagram: HexagramCore;
  relatingHexagram?: HexagramCore;
  aiInterpretation?: DetailedAnalysis;
}

// Navigation Params
export interface LibraryTarget {
  hexagramId?: number; // Optional: If missing, implies "Hexagrams Index/Grid" view
  highlightLine?: number; // 1-6
  addToContext?: boolean; // Request to add to divination context
}
