
import { HexagramCore, HexagramDetail } from '../types';

// 文王六十四卦完整索引 (King Wen Sequence 1-64)
// binary: Bottom -> Top (0=Yin, 1=Yang)
export const HEXAGRAM_INDEX: HexagramCore[] = [
    { id: 1, name: "乾", binary: "111111", nature: "刚健中正", judgment: "元亨利贞。", upperTrigram: "天", lowerTrigram: "天" },
    { id: 2, name: "坤", binary: "000000", nature: "厚德载物", judgment: "元亨，利牝马之贞。", upperTrigram: "地", lowerTrigram: "地" },
    { id: 3, name: "屯", binary: "100010", nature: "万物始生", judgment: "元亨，利贞。", upperTrigram: "水", lowerTrigram: "雷" },
    { id: 4, name: "蒙", binary: "010001", nature: "启蒙智慧", judgment: "亨。匪我求童蒙，童蒙求我。", upperTrigram: "山", lowerTrigram: "水" },
    { id: 5, name: "需", binary: "111010", nature: "饮食宴乐", judgment: "有孚，光亨，贞吉。", upperTrigram: "水", lowerTrigram: "天" },
    { id: 6, name: "讼", binary: "010111", nature: "慎争戒讼", judgment: "有孚，窒惕，中吉。", upperTrigram: "天", lowerTrigram: "水" },
    { id: 7, name: "师", binary: "010000", nature: "行军用师", judgment: "贞，丈人吉，无咎。", upperTrigram: "地", lowerTrigram: "水" },
    { id: 8, name: "比", binary: "000010", nature: "亲密比辅", judgment: "吉。原筮，元永贞。", upperTrigram: "水", lowerTrigram: "地" },
    { id: 9, name: "小畜", binary: "111011", nature: "蓄养待进", judgment: "亨。密云不雨。", upperTrigram: "风", lowerTrigram: "天" },
    { id: 10, name: "履", binary: "110111", nature: "礼仪规范", judgment: "履虎尾，不咥人，亨。", upperTrigram: "天", lowerTrigram: "泽" },
    { id: 11, name: "泰", binary: "111000", nature: "通达安泰", judgment: "小往大来，吉，亨。", upperTrigram: "地", lowerTrigram: "天" },
    { id: 12, name: "否", binary: "000111", nature: "闭塞不通", judgment: "否之匪人，不利君子贞。", upperTrigram: "天", lowerTrigram: "地" },
    { id: 13, name: "同人", binary: "101111", nature: "上下和同", judgment: "同人于野，亨。", upperTrigram: "天", lowerTrigram: "火" },
    { id: 14, name: "大有", binary: "111101", nature: "盛大丰有", judgment: "元亨。", upperTrigram: "火", lowerTrigram: "天" },
    { id: 15, name: "谦", binary: "001000", nature: "谦虚受益", judgment: "亨，君子有终。", upperTrigram: "地", lowerTrigram: "山" },
    { id: 16, name: "豫", binary: "000100", nature: "和乐豫悦", judgment: "利建侯行师。", upperTrigram: "雷", lowerTrigram: "地" },
    { id: 17, name: "随", binary: "100110", nature: "随顺时势", judgment: "元亨利贞，无咎。", upperTrigram: "泽", lowerTrigram: "雷" },
    { id: 18, name: "蛊", binary: "011001", nature: "振疲起衰", judgment: "元亨，利涉大川。", upperTrigram: "山", lowerTrigram: "风" },
    { id: 19, name: "临", binary: "110000", nature: "督导亲临", judgment: "元亨利贞。", upperTrigram: "地", lowerTrigram: "泽" },
    { id: 20, name: "观", binary: "000011", nature: "观摩省察", judgment: "盥而不荐，有孚颙若。", upperTrigram: "风", lowerTrigram: "地" },
    { id: 21, name: "噬嗑", binary: "100101", nature: "刑法整治", judgment: "亨。利用狱。", upperTrigram: "火", lowerTrigram: "雷" },
    { id: 22, name: "贲", binary: "101001", nature: "文饰美化", judgment: "亨。小利有攸往。", upperTrigram: "山", lowerTrigram: "火" },
    { id: 23, name: "剥", binary: "000001", nature: "剥落侵蚀", judgment: "不利有攸往。", upperTrigram: "山", lowerTrigram: "地" },
    { id: 24, name: "复", binary: "100000", nature: "万物复兴", judgment: "亨。出入无疾。", upperTrigram: "地", lowerTrigram: "雷" },
    { id: 25, name: "无妄", binary: "100111", nature: "真实无妄", judgment: "元亨利贞。", upperTrigram: "天", lowerTrigram: "雷" },
    { id: 26, name: "大畜", binary: "111001", nature: "大有积蓄", judgment: "利贞。不家食吉。", upperTrigram: "山", lowerTrigram: "天" },
    { id: 27, name: "颐", binary: "100001", nature: "颐养之道", judgment: "贞吉。观颐，自求口实。", upperTrigram: "山", lowerTrigram: "雷" },
    { id: 28, name: "大过", binary: "011110", nature: "非常之举", judgment: "栋桡，利有攸往，亨。", upperTrigram: "泽", lowerTrigram: "风" },
    { id: 29, name: "坎", binary: "010010", nature: "险阻重重", judgment: "习坎，有孚，维心亨。", upperTrigram: "水", lowerTrigram: "水" },
    { id: 30, name: "离", binary: "101101", nature: "附丽光明", judgment: "利贞，亨。", upperTrigram: "火", lowerTrigram: "火" },
    { id: 31, name: "咸", binary: "001110", nature: "感应沟通", judgment: "亨，利贞，取女吉。", upperTrigram: "泽", lowerTrigram: "山" },
    { id: 32, name: "恒", binary: "011100", nature: "恒久之道", judgment: "亨，无咎，利贞。", upperTrigram: "雷", lowerTrigram: "风" },
    { id: 33, name: "遁", binary: "001111", nature: "退避保身", judgment: "亨，小利贞。", upperTrigram: "天", lowerTrigram: "山" },
    { id: 34, name: "大壮", binary: "111100", nature: "壮大强盛", judgment: "利贞。", upperTrigram: "雷", lowerTrigram: "天" },
    { id: 35, name: "晋", binary: "000101", nature: "晋升进取", judgment: "康侯用锡马蕃庶。", upperTrigram: "火", lowerTrigram: "地" },
    { id: 36, name: "明夷", binary: "101000", nature: "晦暗蒙难", judgment: "利艰贞。", upperTrigram: "地", lowerTrigram: "火" },
    { id: 37, name: "家人", binary: "101011", nature: "诚威治业", judgment: "利女贞。", upperTrigram: "风", lowerTrigram: "火" },
    { id: 38, name: "睽", binary: "110101", nature: "乖离异同", judgment: "小事吉。", upperTrigram: "火", lowerTrigram: "泽" },
    { id: 39, name: "蹇", binary: "001010", nature: "险阻艰难", judgment: "利西南，不利东北。", upperTrigram: "水", lowerTrigram: "山" },
    { id: 40, name: "解", binary: "010100", nature: "解除困难", judgment: "利西南。", upperTrigram: "雷", lowerTrigram: "水" },
    { id: 41, name: "损", binary: "110001", nature: "损下益上", judgment: "有孚，元吉，无咎。", upperTrigram: "山", lowerTrigram: "泽" },
    { id: 42, name: "益", binary: "100011", nature: "损上益下", judgment: "利有攸往，利涉大川。", upperTrigram: "风", lowerTrigram: "雷" },
    { id: 43, name: "夬", binary: "111110", nature: "决断清除", judgment: "扬于王庭，孚号，有厉。", upperTrigram: "泽", lowerTrigram: "天" },
    { id: 44, name: "姤", binary: "011111", nature: "相遇邂逅", judgment: "女壮，勿用取女。", upperTrigram: "天", lowerTrigram: "风" },
    { id: 45, name: "萃", binary: "000110", nature: "聚集精英", judgment: "亨。王假有庙。", upperTrigram: "泽", lowerTrigram: "地" },
    { id: 46, name: "升", binary: "011000", nature: "顺势上升", judgment: "元亨，用见大人。", upperTrigram: "地", lowerTrigram: "风" },
    { id: 47, name: "困", binary: "010110", nature: "困境磨练", judgment: "亨，贞，大人吉。", upperTrigram: "泽", lowerTrigram: "水" },
    { id: 48, name: "井", binary: "011010", nature: "养贤惠民", judgment: "改邑不改井。", upperTrigram: "水", lowerTrigram: "风" },
    { id: 49, name: "革", binary: "101110", nature: "顺天应人", judgment: "已日乃孚，元亨。", upperTrigram: "泽", lowerTrigram: "火" },
    { id: 50, name: "鼎", binary: "011101", nature: "稳重图变", judgment: "元吉，亨。", upperTrigram: "火", lowerTrigram: "风" },
    { id: 51, name: "震", binary: "100100", nature: "临危不乱", judgment: "亨。震来虩虩。", upperTrigram: "雷", lowerTrigram: "雷" },
    { id: 52, name: "艮", binary: "001001", nature: "动静适时", judgment: "艮其背，不获其身。", upperTrigram: "山", lowerTrigram: "山" },
    { id: 53, name: "渐", binary: "001011", nature: "循序渐进", judgment: "女归吉，利贞。", upperTrigram: "风", lowerTrigram: "山" },
    { id: 54, name: "归妹", binary: "110100", nature: "违反常理", judgment: "征凶，无攸利。", upperTrigram: "雷", lowerTrigram: "泽" },
    { id: 55, name: "丰", binary: "101100", nature: "盛大丰满", judgment: "亨，王假之。", upperTrigram: "雷", lowerTrigram: "火" },
    { id: 56, name: "旅", binary: "001101", nature: "依义顺时", judgment: "小亨，旅贞吉。", upperTrigram: "火", lowerTrigram: "山" },
    { id: 57, name: "巽", binary: "011011", nature: "谦逊受益", judgment: "小亨，利有攸往。", upperTrigram: "风", lowerTrigram: "风" },
    { id: 58, name: "兑", binary: "110110", nature: "喜悦沟通", judgment: "亨，利贞。", upperTrigram: "泽", lowerTrigram: "泽" },
    { id: 59, name: "涣", binary: "010011", nature: "拯救涣散", judgment: "亨。王假有庙。", upperTrigram: "风", lowerTrigram: "水" },
    { id: 60, name: "节", binary: "110010", nature: "节制调节", judgment: "亨。苦节不可贞。", upperTrigram: "水", lowerTrigram: "泽" },
    { id: 61, name: "中孚", binary: "110011", nature: "诚信感通", judgment: "豚鱼吉，利涉大川。", upperTrigram: "风", lowerTrigram: "泽" },
    { id: 62, name: "小过", binary: "001100", nature: "行动有度", judgment: "亨，利贞。", upperTrigram: "雷", lowerTrigram: "山" },
    { id: 63, name: "既济", binary: "101010", nature: "盛极将衰", judgment: "亨，小利贞。", upperTrigram: "水", lowerTrigram: "火" },
    { id: 64, name: "未济", binary: "010101", nature: "生生不息", judgment: "亨，小狐汔济。", upperTrigram: "火", lowerTrigram: "水" }
];

// 完整文本数据的占位/生成逻辑
// 注：在真实项目中，这里应是从JSON或数据库加载的完整文本
// 为了代码体积，这里只提供少数示例，其余自动填充
export const getFullHexagramData = (id: number): HexagramDetail => {
    const core = HEXAGRAM_INDEX.find(h => h.id === id);
    if (!core) throw new Error("Invalid Hexagram ID");

    // 0. Check Custom Data (User Import)
    try {
        const customData = localStorage.getItem('iching_custom_data');
        if (customData) {
            const parsed = JSON.parse(customData);
            if (parsed[id]) {
                return { ...core, ...parsed[id] };
            }
        }
    } catch (e) {
        console.warn("Failed to load custom hexagram data", e);
    }

    // 示例数据：乾卦
    if (id === 1) {
        return {
            ...core,
            fullJudgment: "乾：元，亨，利，贞。",
            image: "天行健，君子以自强不息。",
            lines: [
                { position: 1, name: "初九", text: "潜龙，勿用。", xiang: "潜龙勿用，阳在下也。", nature: "刚" },
                { position: 2, name: "九二", text: "见龙在田，利见大人。", xiang: "见龙在田，德施普也。", nature: "刚" },
                { position: 3, name: "九三", text: "君子终日乾乾，夕惕若厉，无咎。", xiang: "终日乾乾，反复道也。", nature: "刚" },
                { position: 4, name: "九四", text: "或跃在渊，无咎。", xiang: "或跃在渊，进无咎也。", nature: "刚" },
                { position: 5, name: "九五", text: "飞龙在天，利见大人。", xiang: "飞龙在天，大人造也。", nature: "刚" },
                { position: 6, name: "上九", text: "亢龙，有悔。", xiang: "亢龙有悔，盈不可久也。", nature: "刚" }
            ],
            predictions: {
                luck: "大吉大利，万事如意，但阳气已达顶点，盛极必衰。",
                family: "繁昌兴隆，须小心口舌之争。",
                business: "十分顺利，有发展向上的大好机会。",
                love: "阳盛阴衰，但刚柔可相济，形成美满结果。"
            }
        };
    }

    // 示例数据：坤卦
    if (id === 2) {
        return {
            ...core,
            fullJudgment: "坤：元，亨，利牝马之贞。君子有攸往，先迷后得主，利西南得朋，东北丧朋。安贞，吉。",
            image: "地势坤，君子以厚德载物。",
            lines: [
                { position: 1, name: "初六", text: "履霜，坚冰至。", xiang: "履霜坚冰，阴始凝也。", nature: "柔" },
                { position: 2, name: "六二", text: "直，方，大，不习无不利。", xiang: "六二之动，直以方也。", nature: "柔" },
                { position: 3, name: "六三", text: "含章可贞。或从王事，无成有终。", xiang: "含章可贞，以时发也。", nature: "柔" },
                { position: 4, name: "六四", text: "括囊，无咎无誉。", xiang: "括囊无咎，慎不害也。", nature: "柔" },
                { position: 5, name: "六五", text: "黄裳，元吉。", xiang: "黄裳元吉，文在中也。", nature: "柔" },
                { position: 6, name: "上六", text: "龙战于野，其血玄黄。", xiang: "龙战于野，其道穷也。", nature: "柔" }
            ],
            predictions: {
                luck: "诸事不宜急进，以静制动为佳。",
                family: "家庭和睦，母仪天下之象。",
                business: "宜跟随大企业或有经验者之后。",
                love: "柔顺者吉，过于强势则凶。"
            }
        };
    }

    // 默认填充逻辑 (Placeholder for development)
    const lines = core.binary.split('').map((bit, idx) => ({
        position: idx + 1,
        name: `${["初", "二", "三", "四", "五", "上"][idx]}${bit === '1' ? '九' : '六'}`,
        text: `（此处为${core.name}卦第${idx + 1}爻爻辞占位符，请查阅《周易》原文）`,
        xiang: `（象曰：此处为小象传占位符）`,
        nature: bit === '1' ? '刚' : '柔' as '刚' | '柔'
    }));

    return {
        ...core,
        fullJudgment: `${core.name}：${core.judgment}`,
        image: `（象曰：此处为${core.name}卦大象传占位符）`,
        lines,
        predictions: {
            luck: "平。",
            family: "平。",
            business: "平。",
            love: "平。"
        }
    };
};
